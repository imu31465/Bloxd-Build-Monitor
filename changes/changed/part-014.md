# Changed — Bundle Modifications Report (Part 014 / 135)

- **Updated at**: `2026-12-30T17:22 JST`
- **Part**: `14 / 135` (**391** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 013](part-013.md) · [Part 015 →](part-015.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/119.js` (49qi7v.a32b8f7a → damc28.c01b215b · continued)

- **File**: `bundles/bloxd.io/chunks/js/119.js` (2827 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050)

#### 1096. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13852-L13855` → after: `L13852-L13855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13852-L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13852-L13855) · [Before (L13852-L13855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13852-L13855)

```diff
-           const sK = QK[0].layer,
-             jK = (KK, wK) => null === wK ? [] : KK.filter((KK => KK.category === wK)),
-             tK = [jK(vK, pK), jK(vK, sK.category), vK].find((KK => KK.length > 0)),
-             RK = void 0 === tK ? null : tK.reduce(((KK, wK) => wK.total > KK.total ? wK : KK));
+           const mw = Sw[0].layer,
+             Dw = (ww, dw) => null === dw ? [] : ww.filter((ww => ww.category === dw)),
+             Yw = [Dw(bw, sw), Dw(bw, mw.category), bw].find((ww => ww.length > 0)),
+             tw = void 0 === Yw ? null : Yw.reduce(((ww, dw) => dw.total > ww.total ? dw : ww));
```

#### 1097. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13858-L13862` → after: `L13858-L13862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13858-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13858-L13862) · [Before (L13858-L13862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13858-L13862)

```diff
-             other: Uc(sK),
-             subject: null === RK ? null : {
-               event: RK.event,
-               category: RK.category,
-               text: (cK = RK.spots[0], PK = KK.isRange, PK ? vc(cK) : `x ${cK.x}, z ${cK.z}`),
+             other: mc(mw),
+             subject: null === tw ? null : {
+               event: tw.event,
+               category: tw.category,
+               text: (Mw = tw.spots[0], nw = ww.isRange, nw ? Dc(Mw) : `x ${Mw.x}, z ${Mw.z}`),
```

#### 1098. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13864-L13865` → after: `L13864-L13865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13864-L13865) · [Before (L13864-L13865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13864-L13865)

```diff
-                 x: RK.spots[0].x,
-                 z: RK.spots[0].z
+                 x: tw.spots[0].x,
+                 z: tw.spots[0].z
```

#### 1099. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13869` → after: `L13869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13869) · [Before (L13869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13869)

```diff
-           var cK, PK
+           var Mw, nw
```

#### 1100. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13872-L13875` → after: `L13872-L13875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13872-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13872-L13875) · [Before (L13872-L13875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13872-L13875)

```diff
-         function Pc(KK) {
-           var wK, iK, pK;
-           const aK = null === (wK = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(KK)) || void 0 === wK ? void 0 : wK[1];
-           return null !== (iK = null !== aK && void 0 !== aK ? aK : null === (pK = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(KK)) || void 0 === pK ? void 0 : pK[0]) && void 0 !== iK ? iK : nul … [truncated]
+         function Vc(ww) {
+           var dw, xw, sw;
+           const Kw = null === (dw = /\bbetween\s+[^.!?]*\d\)?(\s+and\s+)$/i.exec(ww)) || void 0 === dw ? void 0 : dw[1];
+           return null !== (xw = null !== Kw && void 0 !== Kw ? Kw : null === (sw = /\s*(?:\(|\b(?:at|near|around|by|to|from|between)\s+(?:the\s+)?(?:(?:spot|place|position|coordinates|location|area)\s+)?)$/i.exec(ww)) || void 0 === sw ? void 0 : sw[0]) && void 0 !== xw ? xw : nul … [truncated]
```

#### 1101. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13878-L13880` → after: `L13878-L13880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13878-L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13878-L13880) · [Before (L13878-L13880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13878-L13880)

```diff
-         function uc(KK, wK, iK, pK) {
-           if (0 === wK.length) return {
-             markdown: KK,
+         function Ic(ww, dw, xw, sw) {
+           if (0 === dw.length) return {
+             markdown: ww,
```

#### 1102. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13883-L13893` → after: `L13883-L13893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13883-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13883-L13893) · [Before (L13883-L13893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13883-L13893)

```diff
-           const aK = [],
-             AK = vR(KK, (KK => function(KK, wK, iK, pK, aK) {
-               const AK = tc(KK, wK, iK);
-               if (0 === AK.length) return KK;
-               let XK = KK;
-               const VK = [],
-                 rK = (KK, wK, iK) => {
-                   VK.push({
-                     start: KK,
-                     shift: iK.length - (wK - KK)
-                   }), XK = XK.slice(0, KK) + iK + XK.slice(wK)
+           const Kw = [],
+             ow = mt(ww, (ww => function(ww, dw, xw, sw, Kw) {
+               const ow = cc(ww, dw, xw);
+               if (0 === ow.length) return ww;
+               let vw = ww;
+               const Ow = [],
+                 Ww = (ww, dw, xw) => {
+                   Ow.push({
+                     start: ww,
+                     shift: xw.length - (dw - ww)
+                   }), vw = vw.slice(0, ww) + xw + vw.slice(dw)
```

#### 1103. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13895-L13896` → after: `L13895-L13896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13895-L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13895-L13896) · [Before (L13895-L13896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13895-L13896)

```diff
-               for (const sK of [...AK].reverse()) {
-                 var QK, WK, UK;
+               for (const mw of [...ow].reverse()) {
+                 var Sw, Cw, Hw;
```

#### 1104. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13898-L13903` → after: `L13898-L13903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13898-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13898-L13903) · [Before (L13898-L13903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13898-L13903)

```diff
-                   claim: KK
-                 } = sK, wK = XK.slice(sK.end), iK = null !== (QK = null === (WK = ac.exec(wK)) || void 0 === WK ? void 0 : WK[0]) && void 0 !== QK ? QK : "", AK = Ac.exec(wK.slice(iK.length)), jK = null !== (UK = null === AK || void 0 === AK ? void 0 : AK[0]) && void 0 !== UK ? U … [truncated]
-                 if ("otherLayer" === KK.kind) {
-                   var vK;
-                   if (null === KK.subject) continue;
-                   const wK = VK.reduce(((KK, wK) => {
+                   claim: ww
+                 } = mw, dw = vw.slice(mw.end), xw = null !== (Sw = null === (Cw = vc.exec(dw)) || void 0 === Cw ? void 0 : Cw[0]) && void 0 !== Sw ? Sw : "", ow = Oc.exec(dw.slice(xw.length)), Dw = null !== (Hw = null === ow || void 0 === ow ? void 0 : ow[0]) && void 0 !== Hw ? H … [truncated]
+                 if ("otherLayer" === ww.kind) {
+                   var bw;
+                   if (null === ww.subject) continue;
+                   const dw = Ow.reduce(((ww, dw) => {
```

#### 1105. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13905-L13929` → after: `L13905-L13929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13905-L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13905-L13929) · [Before (L13905-L13929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13905-L13929)

```diff
-                         start: iK,
-                         shift: pK
-                       } = wK;
-                       return iK < sK.at ? KK + pK : KK
-                     }), sK.at),
-                     iK = XK.slice(0, wK),
-                     pK = iK.slice(0, sK.start) + iK.slice(sK.end + tK);
-                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(pK) || wc.test(pK)) continue;
-                   const QK = "" === KK.subject.category ? "" : ` in ${KK.subject.category}`,
-                     WK = void 0 !== (null === AK || void 0 === AK ? void 0 : AK[3]),
-                     UK = null === AK ? "" : `${null!==(vK=AK[1])&&void 0!==vK?vK:""}${WK?" (":", "}where the most \`${KK.subject.event}\` events${QK} happen${WK&&AK[0].endsWith(")")?")":""}`,
-                     jK = null !== AK && !WK && /^\s+[a-z]/i.test(XK.slice(sK.end + tK)),
-                     RK = KK.subject.text + UK + (jK ? "," : "");
-                   aK.push({
-                     from: XK.slice(sK.start, sK.end + tK),
-                     to: RK,
- ... (9 more removed lines; see GitHub link above)
+                         start: xw,
+                         shift: sw
+                       } = dw;
+                       return xw < mw.at ? ww + sw : ww
+                     }), mw.at),
+                     xw = vw.slice(0, dw),
+                     sw = xw.slice(0, mw.start) + xw.slice(mw.end + Yw);
+                   if (/\d%\s+of\s+(?:all\s+|the\s+|their\s+)?(?:[\w-]+\s+)?(?:play ?time|time)\b/i.test(sw) || sc.test(sw)) continue;
+                   const Sw = "" === ww.subject.category ? "" : ` in ${ww.subject.category}`,
+                     Cw = void 0 !== (null === ow || void 0 === ow ? void 0 : ow[3]),
+                     Hw = null === ow ? "" : `${null!==(bw=ow[1])&&void 0!==bw?bw:""}${Cw?" (":", "}where the most \`${ww.subject.event}\` events${Sw} happen${Cw&&ow[0].endsWith(")")?")":""}`,
+                     Dw = null !== ow && !Cw && /^\s+[a-z]/i.test(vw.slice(mw.end + Yw)),
+                     tw = ww.subject.text + Hw + (Dw ? "," : "");
+                   Kw.push({
+                     from: vw.slice(mw.start, mw.end + Yw),
+                     to: tw,
+ ... (9 more added lines; see GitHub link above)
```

#### 1106. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13932` → after: `L13932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13932) · [Before (L13932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13932)

```diff
-                   }), rK(wK, sK.end + tK + iK, "")
+                   }), Ww(dw, mw.end + Yw + xw, "")
```

#### 1107. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13935-L13936` → after: `L13935-L13936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13935-L13936) · [Before (L13935-L13936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13935-L13936)

```diff
-               return XK
-             }(KK, wK, iK, pK, aK)));
+               return vw
+             }(ww, dw, xw, sw, Kw)));
```

#### 1108. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13938-L13939` → after: `L13938-L13939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13938-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13938-L13939) · [Before (L13938-L13939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13938-L13939)

```diff
-             markdown: 0 === aK.length ? KK : AK,
-             repairs: aK
+             markdown: 0 === Kw.length ? ww : ow,
+             repairs: Kw
```

#### 1109. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13942-L13947` → after: `L13942-L13947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13942-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13942-L13947) · [Before (L13942-L13947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13942-L13947)

```diff
-         const Yc = "\\d{1,3}(?:,\\d{3})+|\\d+",
-           qc = new RegExp(`\\bof (${Yc}) players(?: \\([^)]*\\))? at (.+?), (${Yc}) reached (.+?)(?: or a later one)? \\(`, "g"),
-           gc = new RegExp(`^- (.+?) \u2192 (.+?): (${Yc}) of (${Yc}) players\\b`),
-           Ic = /\bsince logging began\b|\ball[- ]time\b/i,
-           Lc = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${Yc})(?= players\\b| \\(|\\s*$)`, "g"),
-           Hc = /(\d+(?:\.\d+)?) times the median\b/g;
+         const Nc = "\\d{1,3}(?:,\\d{3})+|\\d+",
+           Pc = new RegExp(`\\bof (${Nc}) players(?: \\([^)]*\\))? at (.+?), (${Nc}) reached (.+?)(?: or a later one)? \\(`, "g"),
+           yc = new RegExp(`^- (.+?) \u2192 (.+?): (${Nc}) of (${Nc}) players\\b`),
+           Ec = /\bsince logging began\b|\ball[- ]time\b/i,
+           fc = new RegExp(`(?:^|> |: )([A-Za-z_][\\w ]*?: [^:>()]+?) (${Nc})(?= players\\b| \\(|\\s*$)`, "g"),
+           Jc = /(\d+(?:\.\d+)?) times the median\b/g;
```

#### 1110. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13949-L13950` → after: `L13949-L13950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13949-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13949-L13950) · [Before (L13949-L13950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13949-L13950)

```diff
-         function hc(KK) {
-           return Number(KK.replace(/,/g, ""))
+         function pc(ww) {
+           return Number(ww.replace(/,/g, ""))
```

#### 1111. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13953-L13954` → after: `L13953-L13954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13953-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13953-L13954) · [Before (L13953-L13954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13953-L13954)

```diff
-         function Nc(KK) {
-           return (0, gr.l)(KK).trim().toLowerCase()
+         function Tc(ww) {
+           return (0, fW.i)(ww).trim().toLowerCase()
```

#### 1112. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13957-L13962` → after: `L13957-L13962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13957-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13957-L13962) · [Before (L13957-L13962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13957-L13962)

```diff
-         function bc(KK, wK) {
-           var iK, pK, aK, AK, XK;
-           const VK = null === (iK = KK[wK.event]) || void 0 === iK ? void 0 : iK.trim(),
-             rK = -1 === wK.value ? "" : null !== (pK = null === (aK = KK[wK.value]) || void 0 === aK ? void 0 : aK.trim()) && void 0 !== pK ? pK : "",
-             QK = new RegExp(`^(${Yc})\\b`).exec(null !== (AK = null === (XK = KK[wK.players]) || void 0 === XK ? void 0 : XK.trim()) && void 0 !== AK ? AK : "");
-           return void 0 === VK || "" === VK || null === QK ? null : [hc(QK[1]), "" === rK ? VK : `${VK}: ${rK}`]
+         function Uc(ww, dw) {
+           var xw, sw, Kw, ow, vw;
+           const Ow = null === (xw = ww[dw.event]) || void 0 === xw ? void 0 : xw.trim(),
+             Ww = -1 === dw.value ? "" : null !== (sw = null === (Kw = ww[dw.value]) || void 0 === Kw ? void 0 : Kw.trim()) && void 0 !== sw ? sw : "",
+             Sw = new RegExp(`^(${Nc})\\b`).exec(null !== (ow = null === (vw = ww[dw.players]) || void 0 === vw ? void 0 : vw.trim()) && void 0 !== ow ? ow : "");
+           return void 0 === Ow || "" === Ow || null === Sw ? null : [pc(Sw[1]), "" === Ww ? Ow : `${Ow}: ${Ww}`]
```

#### 1113. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13965-L13972` → after: `L13965-L13972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13965-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13965-L13972) · [Before (L13965-L13972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13965-L13972)

```diff
-         function Cc(KK) {
-           const wK = new Map,
-             iK = new Map,
-             pK = new Set,
-             aK = (KK, wK) => {
-               var pK;
-               const aK = null !== (pK = iK.get(KK)) && void 0 !== pK ? pK : [];
-               aK.includes(wK) || iK.set(KK, [...aK, wK])
+         function ic(ww) {
+           const dw = new Map,
+             xw = new Map,
+             sw = new Set,
+             Kw = (ww, dw) => {
+               var sw;
+               const Kw = null !== (sw = xw.get(ww)) && void 0 !== sw ? sw : [];
+               Kw.includes(dw) || xw.set(ww, [...Kw, dw])
```

#### 1114. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13974-L13975` → after: `L13974-L13975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13974-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13974-L13975) · [Before (L13974-L13975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13974-L13975)

```diff
-             AK = KK => {
-               wK.set(`${Nc(KK.from)} > ${Nc(KK.to)}`, KK)
+             ow = ww => {
+               dw.set(`${Tc(ww.from)} > ${Tc(ww.to)}`, ww)
```

#### 1115. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13977-L13988` → after: `L13977-L13988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13977-L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13977-L13988) · [Before (L13977-L13988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13977-L13988)

```diff
-           let XK = null;
-           for (const VK of KK.split(/\r?\n/)) {
-             for (const wK of (0, TA.e)(VK, Hc, TA.o)) pK.add(Number(wK[1]));
-             if (VK.startsWith("|")) {
-               const KK = VK.split("|"),
-                 wK = KK.findIndex((KK => Ic.test(KK))),
-                 iK = KK.findIndex((KK => /^\s*event\s*$/i.test(KK)));
-               if (-1 !== wK && -1 !== iK) {
-                 XK = {
-                   event: iK,
-                   value: KK.findIndex((KK => /^\s*value\s*$/i.test(KK))),
-                   players: wK
+           let vw = null;
+           for (const Ow of ww.split(/\r?\n/)) {
+             for (const dw of (0, Bo.h)(Ow, Jc, Bo.v)) sw.add(Number(dw[1]));
+             if (Ow.startsWith("|")) {
+               const ww = Ow.split("|"),
+                 dw = ww.findIndex((ww => Ec.test(ww))),
+                 xw = ww.findIndex((ww => /^\s*event\s*$/i.test(ww)));
+               if (-1 !== dw && -1 !== xw) {
+                 vw = {
+                   event: xw,
+                   value: ww.findIndex((ww => /^\s*value\s*$/i.test(ww))),
+                   players: dw
```

#### 1116. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13992-L13993` → after: `L13992-L13993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13992-L13993) · [Before (L13992-L13993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13992-L13993)

```diff
-               const pK = null === XK ? null : bc(KK, XK);
-               null !== pK && aK(...pK);
+               const sw = null === vw ? null : Uc(ww, vw);
+               null !== sw && Kw(...sw);
```

#### 1117. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L13996-L14002` → after: `L13996-L14002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R13996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L13996-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L13996-L14002) · [Before (L13996-L14002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L13996-L14002)

```diff
-             XK = null;
-             const KK = gc.exec(VK);
-             null !== KK && AK({
-               from: KK[1],
-               to: KK[2],
-               fromPlayers: hc(KK[4]),
-               toPlayers: hc(KK[3])
+             vw = null;
+             const ww = yc.exec(Ow);
+             null !== ww && ow({
+               from: ww[1],
+               to: ww[2],
+               fromPlayers: pc(ww[4]),
+               toPlayers: pc(ww[3])
```

#### 1118. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14004-L14008` → after: `L14004-L14008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14004-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14004-L14008) · [Before (L14004-L14008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14004-L14008)

```diff
-             for (const wK of VK.matchAll(qc)) AK({
-               from: wK[2],
-               to: wK[4],
-               fromPlayers: hc(wK[1]),
-               toPlayers: hc(wK[3])
+             for (const dw of Ow.matchAll(Pc)) ow({
+               from: dw[2],
+               to: dw[4],
+               fromPlayers: pc(dw[1]),
+               toPlayers: pc(dw[3])
```

#### 1119. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14010-L14012` → after: `L14010-L14012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14010-L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14010-L14012) · [Before (L14010-L14012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14010-L14012)

```diff
-             for (const wK of (0, TA.s)(VK, /\s+(?=[A-Z])/g, (0, TA.p)(".;")))
-               if (Ic.test(wK))
-                 for (const KK of wK.matchAll(Lc)) aK(hc(KK[2]), KK[1].trim())
+             for (const dw of (0, Bo.F)(Ow, /\s+(?=[A-Z])/g, (0, Bo.z)(".;")))
+               if (Ec.test(dw))
+                 for (const ww of dw.matchAll(fc)) Kw(pc(ww[2]), ww[1].trim())
```

#### 1120. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14015-L14046` → after: `L14015-L14046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14015-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14015-L14046) · [Before (L14015-L14046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14015-L14046)

```diff
-             steps: [...wK.values()],
-             allTimeEvents: iK,
-             ratios: pK
-           }
-         }
- 
-         function Dc(KK) {
-           const wK = (0, gr.l)(KK).trim(),
-             iK = wK.lastIndexOf(": ");
-           if (iK <= 0) return [wK];
-           const pK = wK.slice(0, iK),
-             aK = wK.slice(iK + 2);
-           return /^-?\d+$/.test(aK) ? [wK, ...(0, mA.F)(pK, aK)] : /[a-z]{3}/i.test(aK) ? [wK, aK] : [wK]
-         }
- 
-         function Jc(KK, wK) {
- ... (16 more removed lines; see GitHub link above)
+             steps: [...dw.values()],
+             allTimeEvents: xw,
+             ratios: sw
+           }
+         }
+ 
+         function ac(ww) {
+           const dw = (0, fW.i)(ww).trim(),
+             xw = dw.lastIndexOf(": ");
+           if (xw <= 0) return [dw];
+           const sw = dw.slice(0, xw),
+             Kw = dw.slice(xw + 2);
+           return /^-?\d+$/.test(Kw) ? [dw, ...(0, Xo.I)(sw, Kw)] : /[a-z]{3}/i.test(Kw) ? [dw, Kw] : [dw]
+         }
+ 
+         function Ac(ww, dw) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1121. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14048-L14054` → after: `L14048-L14054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14048-L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14048-L14054) · [Before (L14048-L14054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14048-L14054)

```diff
-               QK = iK.allTimeEvents.get(VK);
-             if (!rK || !wK.has(VK) || void 0 === QK) return [];
-             const WK = KK.slice(...(0, mA.H)(KK, AK)),
-               UK = new Set((0, TA.e)(WK, Mc, Oc).flatMap((KK => {
-                 var pK;
-                 const aK = hc(KK[1]);
-                 return wK.has(aK) ? (null !== (pK = iK.allTimeEvents.get(aK)) && void 0 !== pK ? pK : []).map(Nc) : []
+               Sw = xw.allTimeEvents.get(Ow);
+             if (!Ww || !dw.has(Ow) || void 0 === Sw) return [];
+             const Cw = ww.slice(...(0, Xo.L)(ww, ow)),
+               Hw = new Set((0, Bo.h)(Cw, jc, hc).flatMap((ww => {
+                 var sw;
+                 const Kw = pc(ww[1]);
+                 return dw.has(Kw) ? (null !== (sw = xw.allTimeEvents.get(Kw)) && void 0 !== sw ? sw : []).map(Tc) : []
```

#### 1122. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14056-L14059` → after: `L14056-L14059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14056-L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14056-L14059) · [Before (L14056-L14059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14056-L14059)

```diff
-               vK = new Set(QK.map(Nc)),
-               sK = iK.steps.find((KK => {
-                 const wK = Jc(WK, KK.to) && !UK.has(Nc(KK.to));
-                 return vK.has(Nc(KK.from)) && (wK || (0, TA.e)(WK, new RegExp(`${KK.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, TA.l)("\\d,")).length > 0)
+               bw = new Set(Sw.map(Tc)),
+               mw = xw.steps.find((ww => {
+                 const dw = Ac(Cw, ww.to) && !Hw.has(Tc(ww.to));
+                 return bw.has(Tc(ww.from)) && (dw || (0, Bo.h)(Cw, new RegExp(`${ww.toPlayers.toLocaleString("en-US")}(?!\\d|,\\d)`), (0, Bo.n)("\\d,")).length > 0)
```

#### 1123. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14061-L14064` → after: `L14061-L14064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14061-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14061-L14064) · [Before (L14061-L14064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14061-L14064)

```diff
-             if (void 0 !== sK) return sK.fromPlayers === VK ? [] : [{
-               start: AK,
-               end: XK,
-               text: sK.fromPlayers.toLocaleString("en-US")
+             if (void 0 !== mw) return mw.fromPlayers === Ow ? [] : [{
+               start: ow,
+               end: vw,
+               text: mw.fromPlayers.toLocaleString("en-US")
```

#### 1124. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14066-L14078` → after: `L14066-L14078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14066-L14078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14066-L14078) · [Before (L14066-L14078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14066-L14078)

```diff
-             const jK = iK.steps.some((KK => [KK.from, KK.to].some((KK => function(KK, wK) {
-                 return Dc(wK).some((wK => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,mA.y)(wK)}(?![\\w]|\\.\\d)`, "i").test(KK)))
-               }(WK, KK))))),
-               tK = iK.steps.some((KK => [KK.from, KK.to].some((KK => UK.has(Nc(KK)) && Jc(WK, KK)))));
-             if (!jK || tK || /\bthan\b/i.test(WK)) return [];
-             const RK = function(KK, wK, iK) {
-               const pK = KK.lastIndexOf("(", wK),
-                 aK = KK.indexOf(")", iK);
-               if (-1 !== pK && -1 !== aK && !KK.slice(pK, aK).includes(")")) {
-                 const wK = dc.exec(KK.slice(0, aK + 1));
-                 if (null !== wK && wK.index <= pK && wK.index + wK[0].length === aK + 1) return {
-                   start: wK.index,
-                   end: aK + 1,
+             const Dw = xw.steps.some((ww => [ww.from, ww.to].some((ww => function(ww, dw) {
+                 return ac(dw).some((dw => new RegExp(`\\b(?:before|between|after|at|during|until|reaching|reach|reached|past|from|to|on)\\s+(?:the\\s+)?\`?${(0,Xo.D)(dw)}(?![\\w]|\\.\\d)`, "i").test(ww)))
+               }(Cw, ww))))),
+               Yw = xw.steps.some((ww => [ww.from, ww.to].some((ww => Hw.has(Tc(ww)) && Ac(Cw, ww)))));
+             if (!Dw || Yw || /\bthan\b/i.test(Cw)) return [];
+             const tw = function(ww, dw, xw) {
+               const sw = ww.lastIndexOf("(", dw),
+                 Kw = ww.indexOf(")", xw);
+               if (-1 !== sw && -1 !== Kw && !ww.slice(sw, Kw).includes(")")) {
+                 const dw = qc.exec(ww.slice(0, Kw + 1));
+                 if (null !== dw && dw.index <= sw && dw.index + dw[0].length === Kw + 1) return {
+                   start: dw.index,
+                   end: Kw + 1,
```

#### 1125. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14082-L14091` → after: `L14082-L14091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14082-L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14082-L14091) · [Before (L14082-L14091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14082-L14091)

```diff
-               if (!fc.test(KK.slice(iK))) return null;
-               const AK = ec.exec(KK.slice(0, wK)),
-                 XK = null === AK ? wK : AK.index,
-                 VK = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(KK.slice(0, XK)),
-                 rK = KK.slice(iK).replace(/^\s+(?:of\s+)?/i, ""),
-                 QK = KK.length - rK.length;
-               return VK ? {
-                 start: XK,
-                 end: QK + 1,
-                 text: rK.charAt(0).toUpperCase()
+               if (!uc.test(ww.slice(xw))) return null;
+               const ow = rc.exec(ww.slice(0, dw)),
+                 vw = null === ow ? dw : ow.index,
+                 Ow = /(?:^|[.!?:]\s+|^\s*(?:[-*]|\d+\.)\s+)$/.test(ww.slice(0, vw)),
+                 Ww = ww.slice(xw).replace(/^\s+(?:of\s+)?/i, ""),
+                 Sw = ww.length - Ww.length;
+               return Ow ? {
+                 start: vw,
+                 end: Sw + 1,
+                 text: Ww.charAt(0).toUpperCase()
```

#### 1126. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14093-L14094` → after: `L14093-L14094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14093-L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14093-L14094) · [Before (L14093-L14094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14093-L14094)

```diff
-                 start: XK,
-                 end: QK,
+                 start: vw,
+                 end: Sw,
```

#### 1127. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14097-L14098` → after: `L14097-L14098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14097-L14098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14097-L14098) · [Before (L14097-L14098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14097-L14098)

```diff
-             }(KK, AK, XK);
-             return null === RK ? [] : [RK]
+             }(ww, ow, vw);
+             return null === tw ? [] : [tw]
```

#### 1128. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14101-L14111` → after: `L14101-L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14101-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14101-L14111) · [Before (L14101-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14101-L14111)

```diff
-         const Fc = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
-           Zc = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
- 
-         function xc(KK, wK, iK) {
-           return 0 === wK.ratios.size ? [] : (0, TA.e)(KK, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, TA.o).flatMap((pK => {
-             var aK;
-             const AK = pK.index + pK[0].length,
-               XK = Fc.exec(KK.slice(AK)),
-               VK = iK.every((KK => {
-                 let [wK, iK] = KK;
-                 return iK <= pK.index || wK >= AK
+         const kc = /^(\s+times\s+)more(\s+[a-z]+)?(\s+than)\b/i,
+           Qc = /\b(?:plays|players|sessions|visits)\b[^.;:!?]*?(?:,\s*which\s+is|\bis|\bthat's|\bthat\s+is)\s+$/i;
+ 
+         function Rc(ww, dw, xw) {
+           return 0 === dw.ratios.size ? [] : (0, Bo.h)(ww, /(\d+(?:\.\d+)?)(?=\s+times\s+more\b)/g, Bo.v).flatMap((sw => {
+             var Kw;
+             const ow = sw.index + sw[0].length,
+               vw = kc.exec(ww.slice(ow)),
+               Ow = xw.every((ww => {
+                 let [dw, xw] = ww;
+                 return xw <= sw.index || dw >= ow
```

#### 1129. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14113-L14118` → after: `L14113-L14118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14113-L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14113-L14118) · [Before (L14113-L14118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14113-L14118)

```diff
-             if (null === XK || !VK || !wK.ratios.has(Number(pK[1]))) return [];
-             const rK = null !== (aK = XK[2]) && void 0 !== aK ? aK : "";
-             return ("" === rK || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(rK)) && ("" !== rK || Zc.test(KK.slice(Math.max(0, pK.index - 80), pK.index))) ? [{
-               start: AK,
-               end: AK + XK[0].length,
-               text: `${XK[1]}as many${rK} as`
+             if (null === vw || !Ow || !dw.ratios.has(Number(sw[1]))) return [];
+             const Ww = null !== (Kw = vw[2]) && void 0 !== Kw ? Kw : "";
+             return ("" === Ww || /^\s+(?:players|plays|sessions|people|visits|visitors|users|joins)$/i.test(Ww)) && ("" !== Ww || Qc.test(ww.slice(Math.max(0, sw.index - 80), sw.index))) ? [{
+               start: ow,
+               end: ow + vw[0].length,
+               text: `${vw[1]}as many${Ww} as`
```

#### 1130. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14122-L14148` → after: `L14122-L14148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14122-L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14122-L14148) · [Before (L14122-L14148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14122-L14148)

```diff
-         const yc = 50,
-           zc = Ir,
-           Sc = 3,
-           mc = .1,
-           Tc = .05,
-           Gc = 2,
-           Ec = 7,
-           kc = 7,
-           lc = 14,
-           nc = 7,
-           Bc = 2;
- 
-         function KP(KK) {
-           var wK, iK, pK, aK, AK, XK, VK, rK, QK, WK, UK, vK;
-           const sK = Hs(KK),
-             jK = KK.stats,
- ... (11 more removed lines; see GitHub link above)
+         const zc = 50,
+           ec = JW,
+           Gc = 3,
+           Fc = .1,
+           Zc = .05,
+           Xc = 2,
+           Bc = 7,
+           Lc = 7,
+           gc = 14,
+           wM = 7,
+           dM = 2;
+ 
+         function xM(ww) {
+           var dw, xw, sw, Kw, ow, vw, Ow, Ww, Sw, Cw, Hw, bw;
+           const mw = pm(ww),
+             Dw = ww.stats,
+ ... (11 more added lines; see GitHub link above)
```

#### 1131. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14150-L14151` → after: `L14150-L14151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14150-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14150-L14151) · [Before (L14150-L14151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14150-L14151)

```diff
-               isBranch: !KK.isChain,
-               isOrLater: KK.isOrLater,
+               isBranch: !ww.isChain,
+               isOrLater: ww.isOrLater,
```

#### 1132. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14154-L14162` → after: `L14154-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14154-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14154-L14162) · [Before (L14154-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14154-L14162)

```diff
-             qK = sK.progressions.flatMap((KK => {
-               const wK = wK => (0, gr.j)(KK.eventType, wK);
-               return KK.steps.flatMap((iK => iK.reached !== iK.to.players ? [] : [{
-                 from: wK(iK.from.value),
-                 to: wK(iK.to.value),
-                 fromPlayers: iK.from.players,
-                 toPlayers: iK.to.players,
-                 share: 100 * iK.share,
-                 group: `${KK.gameCategory}/${KK.eventType}`,
+             Nw = mw.progressions.flatMap((ww => {
+               const dw = dw => (0, fW.f)(ww.eventType, dw);
+               return ww.steps.flatMap((xw => xw.reached !== xw.to.players ? [] : [{
+                 from: dw(xw.from.value),
+                 to: dw(xw.to.value),
+                 fromPlayers: xw.from.players,
+                 toPlayers: xw.to.players,
+                 share: 100 * xw.share,
+                 group: `${ww.gameCategory}/${ww.eventType}`,
```

#### 1133. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14166-L14167` → after: `L14166-L14167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14166-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14166-L14167) · [Before (L14166-L14167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14166-L14167)

```diff
-                   gameCategory: KK.gameCategory,
-                   eventType: KK.eventType,
+                   gameCategory: ww.gameCategory,
+                   eventType: ww.eventType,
```

#### 1134. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14172-L14173` → after: `L14172-L14173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14172-L14173) · [Before (L14172-L14173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14172-L14173)

```diff
-           let gK = null;
-           if ("dropoff" === (null === uK || void 0 === uK ? void 0 : uK.kind)) gK = {
+           let Pw = null;
+           if ("dropoff" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind)) Pw = {
```

#### 1135. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14175` → after: `L14175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14175) · [Before (L14175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14175)

```diff
-             minute: uK.minute.minute
+             minute: Vw.minute.minute
```

#### 1136. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14177` → after: `L14177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14177) · [Before (L14177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14177)

```diff
-           else if ("flowStep" === (null === uK || void 0 === uK ? void 0 : uK.kind)) gK = {
+           else if ("flowStep" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind)) Pw = {
```

#### 1137. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14179-L14180` → after: `L14179-L14180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14179-L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14179-L14180) · [Before (L14179-L14180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14179-L14180)

```diff
-             from: (0, gr.l)(uK.step.from),
-             to: (0, gr.l)(uK.step.to)
+             from: (0, fW.i)(Vw.step.from),
+             to: (0, fW.i)(Vw.step.to)
```

#### 1138. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14182` → after: `L14182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14182) · [Before (L14182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14182)

```diff
-           else if ("progressStep" === (null === uK || void 0 === uK ? void 0 : uK.kind)) {
+           else if ("progressStep" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind)) {
```

#### 1139. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14184-L14186` → after: `L14184-L14186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14184-L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14184-L14186) · [Before (L14184-L14186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14184-L14186)

```diff
-               eventType: KK
-             } = uK.progression;
-             gK = {
+               eventType: ww
+             } = Vw.progression;
+             Pw = {
```

#### 1140. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14188-L14189` → after: `L14188-L14189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14188-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14188-L14189) · [Before (L14188-L14189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14188-L14189)

```diff
-               from: (0, gr.j)(KK, uK.step.from.value),
-               to: (0, gr.j)(KK, uK.step.to.value)
+               from: (0, fW.f)(ww, Vw.step.from.value),
+               to: (0, fW.f)(ww, Vw.step.to.value)
```

#### 1141. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14191` → after: `L14191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14191) · [Before (L14191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14191)

```diff
-           } else "playsFalling" === (null === uK || void 0 === uK ? void 0 : uK.kind) && (gK = {
+           } else "playsFalling" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) && (Pw = {
```

#### 1142. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14194-L14197` → after: `L14194-L14197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14194-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14194-L14197) · [Before (L14194-L14197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14194-L14197)

```diff
-           const IK = null === jK ? [] : (0, Aw.W)(jK).slice(-lc),
-             LK = null !== (XK = null === tK || void 0 === tK ? void 0 : tK.avgSessionMs) && void 0 !== XK ? XK : null,
-             HK = null !== (VK = null === tK || void 0 === tK ? void 0 : tK.sessionsPerPlayer) && void 0 !== VK ? VK : null,
-             hK = null !== (rK = null === tK || void 0 === tK ? void 0 : tK.avgDailyPlays) && void 0 !== rK ? rK : null;
+           const yw = null === Dw ? [] : (0, vd.X)(Dw).slice(-gc),
+             Ew = null !== (vw = null === Yw || void 0 === Yw ? void 0 : Yw.avgSessionMs) && void 0 !== vw ? vw : null,
+             fw = null !== (Ow = null === Yw || void 0 === Yw ? void 0 : Yw.sessionsPerPlayer) && void 0 !== Ow ? Ow : null,
+             Jw = null !== (Ww = null === Yw || void 0 === Yw ? void 0 : Yw.avgDailyPlays) && void 0 !== Ww ? Ww : null;
```

#### 1143. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14199-L14204` → after: `L14199-L14204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14199-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14199-L14204) · [Before (L14199-L14204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14199-L14204)

```diff
-             dailyPlays: hK,
-             weeklyPlayers: null === jK || jK.rankingWindow.days !== kc ? null : jK.rankingWindow.uniquePlayers,
-             sessions: null === cK || null === PK ? null : {
-               days: cK.days,
-               percents: PK.points.map((KK => KK.percent)),
-               typicalPercents: null !== (QK = null === (WK = KK.baseline) || void 0 === WK ? void 0 : WK.dropoffCurve.survivalPercents.map((KK => KK.p50))) && void 0 !== QK ? QK : []
+             dailyPlays: Jw,
+             weeklyPlayers: null === Dw || Dw.rankingWindow.days !== Lc ? null : Dw.rankingWindow.uniquePlayers,
+             sessions: null === Mw || null === nw ? null : {
+               days: Mw.days,
+               percents: nw.points.map((ww => ww.percent)),
+               typicalPercents: null !== (Sw = null === (Cw = ww.baseline) || void 0 === Cw ? void 0 : Cw.dropoffCurve.survivalPercents.map((ww => ww.p50))) && void 0 !== Sw ? Sw : []
```

#### 1144. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14206-L14208` → after: `L14206-L14208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14206-L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14206-L14208) · [Before (L14206-L14208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14206-L14208)

```diff
-             averageSessionMinutes: null === LK ? null : {
-               now: LK / 6e4,
-               typical: null === RK ? null : RK.sessionMs.p50 / 6e4
+             averageSessionMinutes: null === Ew ? null : {
+               now: Ew / 6e4,
+               typical: null === tw ? null : tw.sessionMs.p50 / 6e4
```

#### 1145. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14210-L14213` → after: `L14210-L14213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14210-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14210-L14213) · [Before (L14210-L14213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14210-L14213)

```diff
-             sessionsPerPlayer: null === HK || null === jK ? null : {
-               now: HK,
-               typical: null !== (UK = null === RK || void 0 === RK ? void 0 : RK.sessionsPerPlayer.p50) && void 0 !== UK ? UK : null,
-               days: jK.sessionsPerPlayerWindowDays
+             sessionsPerPlayer: null === fw || null === Dw ? null : {
+               now: fw,
+               typical: null !== (Hw = null === tw || void 0 === tw ? void 0 : tw.sessionsPerPlayer.p50) && void 0 !== Hw ? Hw : null,
+               days: Dw.sessionsPerPlayerWindowDays
```

#### 1146. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14215-L14217` → after: `L14215-L14217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14215-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14215-L14217) · [Before (L14215-L14217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14215-L14217)

```diff
-             playsPerDay: null === hK ? null : {
-               now: hK,
-               typical: "playsFalling" === (null === uK || void 0 === uK ? void 0 : uK.kind) ? uK.previous : null !== (vK = null === RK || void 0 === RK ? void 0 : RK.dailyPlays.p50) && void 0 !== vK ? vK : null
+             playsPerDay: null === Jw ? null : {
+               now: Jw,
+               typical: "playsFalling" === (null === Vw || void 0 === Vw ? void 0 : Vw.kind) ? Vw.previous : null !== (bw = null === tw || void 0 === tw ? void 0 : tw.dailyPlays.p50) && void 0 !== bw ? bw : null
```

#### 1147. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14220-L14221` → after: `L14220-L14221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14220-L14221) · [Before (L14220-L14221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14220-L14221)

```diff
-               plays: IK.flatMap((KK => null === KK.plays ? [] : [KK.plays])),
-               sessionMinutes: IK.flatMap((KK => null === KK.avgSessionMs ? [] : [KK.avgSessionMs / 6e4]))
+               plays: yw.flatMap((ww => null === ww.plays ? [] : [ww.plays])),
+               sessionMinutes: yw.flatMap((ww => null === ww.avgSessionMs ? [] : [ww.avgSessionMs / 6e4]))
```

#### 1148. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14223-L14229` → after: `L14223-L14229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14223-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14223-L14229) · [Before (L14223-L14229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14223-L14229)

```diff
-             flowSteps: YK,
-             progressSteps: qK,
-             problem: gK,
-             deaths: Jv(KK),
-             heatmapEvents: KK.heatmaps.map((KK => ({
-               gameCategory: KK.gameCategoryId,
-               eventTypes: [...new Set(KK.events.map((KK => KK.eventType)))]
+             flowSteps: Iw,
+             progressSteps: Nw,
+             problem: Pw,
+             deaths: hb(ww),
+             heatmapEvents: ww.heatmaps.map((ww => ({
+               gameCategory: ww.gameCategoryId,
+               eventTypes: [...new Set(ww.events.map((ww => ww.eventType)))]
```

#### 1149. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14231-L14232` → after: `L14231-L14232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14231-L14232) · [Before (L14231-L14232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14231-L14232)

```diff
-             places: kR(KK),
-             loggedValues: EA(KK)
+             places: Lt(ww),
+             loggedValues: go(ww)
```

#### 1150. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14236-L14239` → after: `L14236-L14239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14236-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14236-L14239) · [Before (L14236-L14239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14236-L14239)

```diff
-         function wP(KK) {
-           return [...KK.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((KK => {
-             const wK = Ji(KK[1]);
-             return null === wK ? [] : [wK.key]
+         function sM(ww) {
+           return [...ww.matchAll(/\[\[([^[\]\n]{1,60})\]\]/g)].flatMap((ww => {
+             const dw = ix(ww[1]);
+             return null === dw ? [] : [dw.key]
```

#### 1151. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14243-L14245` → after: `L14243-L14245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14243-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14243-L14245) · [Before (L14243-L14245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14243-L14245)

```diff
-         function iP(KK) {
-           const wK = KK => KK.flatMap((KK => [KK.text, ...wK(KK.children)]));
-           return KK.blocks.flatMap((KK => "paragraph" === KK.kind ? [KK.text] : "list" === KK.kind ? wK(KK.items) : []))
+         function KM(ww) {
+           const dw = ww => ww.flatMap((ww => [ww.text, ...dw(ww.children)]));
+           return ww.blocks.flatMap((ww => "paragraph" === ww.kind ? [ww.text] : "list" === ww.kind ? dw(ww.items) : []))
```

#### 1152. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14248-L14250` → after: `L14248-L14250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14248-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14248-L14250) · [Before (L14248-L14250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14248-L14250)

```diff
-         function pP(KK, wK) {
-           const iK = (0, mA.h)(wK.toLowerCase());
-           return (0, TA.e)(KK.toLowerCase(), new RegExp(`${iK}(?![\\w])`), (0, TA.l)("\\w")).length > 0
+         function oM(ww, dw) {
+           const xw = (0, Xo.h)(dw.toLowerCase());
+           return (0, Bo.h)(ww.toLowerCase(), new RegExp(`${xw}(?![\\w])`), (0, Bo.n)("\\w")).length > 0
```

#### 1153. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14253-L14257` → after: `L14253-L14257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14253-L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14253-L14257) · [Before (L14253-L14257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14253-L14257)

```diff
-         function aP(KK, wK, iK) {
-           var pK;
-           const aK = KK.filter((KK => pP(wK, KK.from) && pP(wK, KK.to))).sort(((KK, wK) => wK.fromPlayers - KK.fromPlayers)),
-             AK = null === iK || "flowStep" !== iK.kind && "progressStep" !== iK.kind ? void 0 : KK.find((KK => KK.from === iK.from && KK.to === iK.to));
-           return void 0 === AK || 0 !== aK.length && !aK.includes(AK) ? null !== (pK = aK[0]) && void 0 !== pK ? pK : null : AK
+         function vM(ww, dw, xw) {
+           var sw;
+           const Kw = ww.filter((ww => oM(dw, ww.from) && oM(dw, ww.to))).sort(((ww, dw) => dw.fromPlayers - ww.fromPlayers)),
+             ow = null === xw || "flowStep" !== xw.kind && "progressStep" !== xw.kind ? void 0 : ww.find((ww => ww.from === xw.from && ww.to === xw.to));
+           return void 0 === ow || 0 !== Kw.length && !Kw.includes(ow) ? null !== (sw = Kw[0]) && void 0 !== sw ? sw : null : ow
```

#### 1154. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14260-L14261` → after: `L14260-L14261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14260-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14260-L14261) · [Before (L14260-L14261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14260-L14261)

```diff
-         function AP(KK) {
-           return KK < 100 ? Math.max(10, 10 * Math.round(KK / 10)) : Number(KK.toPrecision(2))
+         function OM(ww) {
+           return ww < 100 ? Math.max(10, 10 * Math.round(ww / 10)) : Number(ww.toPrecision(2))
```

#### 1155. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14264-L14265` → after: `L14264-L14265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14264-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14264-L14265) · [Before (L14264-L14265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14264-L14265)

```diff
-         function XP(KK) {
-           return KK < 1e3 ? Math.round(KK) : Number(KK.toPrecision(2))
+         function WM(ww) {
+           return ww < 1e3 ? Math.round(ww) : Number(ww.toPrecision(2))
```

#### 1156. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14268-L14270` → after: `L14268-L14270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14268-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14268-L14270) · [Before (L14268-L14270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14268-L14270)

```diff
-         function VP(KK, wK) {
-           const iK = Math.max(Sc, null === wK ? 0 : (wK - KK) * mc);
-           return Math.min(99, Math.round(KK + iK))
+         function SM(ww, dw) {
+           const xw = Math.max(Gc, null === dw ? 0 : (dw - ww) * Fc);
+           return Math.min(99, Math.round(ww + xw))
```

#### 1157. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14273-L14274` → after: `L14273-L14274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14273-L14274) · [Before (L14273-L14274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14273-L14274)

```diff
-         function rP(KK, wK, iK) {
-           return KK + Math.max(KK * Tc, null === wK ? 0 : (wK - KK) * mc, iK)
+         function CM(ww, dw, xw) {
+           return ww + Math.max(ww * Zc, null === dw ? 0 : (dw - ww) * Fc, xw)
```

#### 1158. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14276` → after: `L14276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14276) · [Before (L14276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14276)

```diff
-         const QP = {
+         const HM = {
```

#### 1159. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14287-L14291` → after: `L14287-L14291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14287-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14287-L14291) · [Before (L14287-L14291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14287-L14291)

```diff
-           WP = `(\\d{1,2}|${Object.keys(QP).join("|")})`,
-           UP = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${WP}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${WP}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
-           vP = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${WP}[\\s-]*min(?:ute)?s?\\b|\\b${WP}[\\s-]*minute mark\\b`, "i"),
-           sP = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${WP}[\\s-]*min(?:ute)?s?\\b`, "i"),
-           jP = [2, 5, 10, 20, 30];
+           bM = `(\\d{1,2}|${Object.keys(HM).join("|")})`,
+           mM = [new RegExp(`\\b(?:at|after|(?:for|when|on|upon)\\s+reaching)\\s+(?:the\\s+)?${bM}[\\s-]*min(?:ute)?s?\\b`, "i"), new RegExp(`\\b${bM}[\\s-]*minutes?\\s+(?:reward|message|bonus|boost|tip|hint|reminder|goal|prize|gift|milestone|checkpoint)`, "i")],
+           DM = new RegExp(`\\b(?:past|beyond|until|through|last(?:ing)?|longer than)\\s+(?:the\\s+)?${bM}[\\s-]*min(?:ute)?s?\\b|\\b${bM}[\\s-]*minute mark\\b`, "i"),
+           YM = new RegExp(`\\b(?:drop[- ]?offs?|drops?|quits?|quitting|leav(?:e|es|ing)|loss|exits?)\\s+(?:at|after|around)\\s+(?:the\\s+)?${bM}[\\s-]*min(?:ute)?s?\\b`, "i"),
+           tM = [2, 5, 10, 20, 30];
```

#### 1160. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14293-L14295` → after: `L14293-L14295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14293-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14293-L14295) · [Before (L14293-L14295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14293-L14295)

```diff
-         function tP(KK) {
-           var wK;
-           return null !== (wK = QP[KK.toLowerCase()]) && void 0 !== wK ? wK : Number(KK)
+         function cM(ww) {
+           var dw;
+           return null !== (dw = HM[ww.toLowerCase()]) && void 0 !== dw ? dw : Number(ww)
```

#### 1161. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14298-L14299` → after: `L14298-L14299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14298-L14299) · [Before (L14298-L14299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14298-L14299)

```diff
-         function RP(KK, wK) {
-           return null === wK || wK * KK < yc ? null : {
+         function MM(ww, dw) {
+           return null === dw || dw * ww < zc ? null : {
```

#### 1162. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14301-L14302` → after: `L14301-L14302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14301-L14302) · [Before (L14301-L14302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14301-L14302)

```diff
-             days: KK,
-             count: AP(wK * KK),
+             days: ww,
+             count: OM(dw * ww),
```

#### 1163. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14307-L14310` → after: `L14307-L14310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14307-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14307-L14310) · [Before (L14307-L14310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14307-L14310)

```diff
-         function cP(KK) {
-           if (KK.length < nc) return null;
-           const wK = KK.slice(1).reduce(((wK, iK, pK) => wK + (iK - KK[pK]) ** 2), 0) / (2 * (KK.length - 1)),
-             iK = KK.slice(-Ec);
+         function nM(ww) {
+           if (ww.length < wM) return null;
+           const dw = ww.slice(1).reduce(((dw, xw, sw) => dw + (xw - ww[sw]) ** 2), 0) / (2 * (ww.length - 1)),
+             xw = ww.slice(-Bc);
```

#### 1164. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14312-L14314` → after: `L14312-L14314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14312-L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14312-L14314) · [Before (L14312-L14314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14312-L14314)

```diff
-             low: Math.min(...iK),
-             high: Math.max(...iK),
-             averageMargin: Bc * Math.sqrt(wK / Ec)
+             low: Math.min(...xw),
+             high: Math.max(...xw),
+             averageMargin: dM * Math.sqrt(dw / Bc)
```

#### 1165. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14318-L14319` → after: `L14318-L14319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14318-L14319) · [Before (L14318-L14319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14318-L14319)

```diff
-         function PP(KK, wK) {
-           return null === KK || KK <= 0 || KK * Ec < yc ? null : null !== wK ? {
+         function VM(ww, dw) {
+           return null === ww || ww <= 0 || ww * Bc < zc ? null : null !== dw ? {
```

#### 1166. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14321` → after: `L14321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14321) · [Before (L14321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14321)

```diff
-             days: Ec,
+             days: Bc,
```

#### 1167. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14323-L14324` → after: `L14323-L14324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14323-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14323-L14324) · [Before (L14323-L14324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14323-L14324)

```diff
-               low: wK.low,
-               high: wK.high
+               low: dw.low,
+               high: dw.high
```

#### 1168. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14328` → after: `L14328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14328) · [Before (L14328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14328)

```diff
-             days: Math.min(Ec, Math.max(Gc, Math.ceil(yc / KK))),
+             days: Math.min(Bc, Math.max(Xc, Math.ceil(zc / ww))),
```

#### 1169. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14333-L14343` → after: `L14333-L14343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14333-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14333-L14343) · [Before (L14333-L14343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14333-L14343)

```diff
-         function uP(KK, wK) {
-           var iK, pK;
-           const aK = (null !== KK && void 0 !== KK ? KK : "").split("\n").filter((KK => "" !== KK.trim())),
-             AK = 1 === aK.length ? (0, HQ.i)(aK[0]) : null;
-           if (null === AK || null === wK) return null;
-           let XK = AK.path,
-             VK = null !== (iK = wK.get(XK)) && void 0 !== iK ? iK : null;
-           if (null === VK && !XK.includes(".")) {
-             const KK = [...wK].filter((KK => {
-               let [wK] = KK;
-               return wK.endsWith(`.${AK.path}`)
+         function IM(ww, dw) {
+           var xw, sw;
+           const Kw = (null !== ww && void 0 !== ww ? ww : "").split("\n").filter((ww => "" !== ww.trim())),
+             ow = 1 === Kw.length ? (0, TS.i)(Kw[0]) : null;
+           if (null === ow || null === dw) return null;
+           let vw = ow.path,
+             Ow = null !== (xw = dw.get(vw)) && void 0 !== xw ? xw : null;
+           if (null === Ow && !vw.includes(".")) {
+             const ww = [...dw].filter((ww => {
+               let [dw] = ww;
+               return dw.endsWith(`.${ow.path}`)
```

#### 1170. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14345` → after: `L14345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14345) · [Before (L14345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14345)

```diff
-             XK = 1 === KK.length ? KK[0][0] : XK, VK = 1 === KK.length ? KK[0][1] : null
+             vw = 1 === ww.length ? ww[0][0] : vw, Ow = 1 === ww.length ? ww[0][1] : null
```

#### 1171. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14347-L14350` → after: `L14347-L14350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14347-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14347-L14350) · [Before (L14347-L14350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14347-L14350)

```diff
-           const rK = null === VK ? null : null === (pK = (0, HQ.i)(VK)) || void 0 === pK ? void 0 : pK.value,
-             QK = KK => KK.replace(/\s+/g, "");
-           if (null === VK || void 0 === rK || null === rK || QK(rK) === QK(AK.value)) return null;
-           const WK = XK.lastIndexOf(".");
+           const Ww = null === Ow ? null : null === (sw = (0, TS.i)(Ow)) || void 0 === sw ? void 0 : sw.value,
+             Sw = ww => ww.replace(/\s+/g, "");
+           if (null === Ow || void 0 === Ww || null === Ww || Sw(Ww) === Sw(ow.value)) return null;
+           const Cw = vw.lastIndexOf(".");
```

#### 1172. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14352-L14353` → after: `L14352-L14353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14352-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14352-L14353) · [Before (L14352-L14353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14352-L14353)

```diff
-             line: VK,
-             inside: -1 === WK ? null : XK.slice(0, WK)
+             line: Ow,
+             inside: -1 === Cw ? null : vw.slice(0, Cw)
```

#### 1173. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14357-L14362` → after: `L14357-L14362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14357-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14357-L14362) · [Before (L14357-L14362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14357-L14362)

```diff
-         function YP(KK) {
-           var wK, iK;
-           const pK = null === KK ? null : null !== (wK = null !== (iK = (0, TA.e)(KK, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, TA.l)("\\w.,"))[0]) && void 0 !== iK ? iK : (0, TA.e)(KK, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
-           return null === pK ? null : {
-             now: Number(pK[1].replace(/,/g, "")),
-             target: Number(pK[2].replace(/,/g, ""))
+         function NM(ww) {
+           var dw, xw;
+           const sw = null === ww ? null : null !== (dw = null !== (xw = (0, Bo.h)(ww, /(\d[\d,]*(?:\.\d+)?)%\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%/, (0, Bo.n)("\\w.,"))[0]) && void 0 !== xw ? xw : (0, Bo.h)(ww, /(\d[\d,]*(?:\.\d+)?)%?\s*(?:->|\u2192)\s*(\d[\d,]*(?:\.\d+)?)%?/,  … [truncated]
+           return null === sw ? null : {
+             now: Number(sw[1].replace(/,/g, "")),
+             target: Number(sw[2].replace(/,/g, ""))
```

#### 1174. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14366-L14367` → after: `L14366-L14367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14366-L14367) · [Before (L14366-L14367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14366-L14367)

```diff
-         function qP(KK) {
-           return "playersStillPlaying" === KK ? "sessionDropoff" : KK
+         function PM(ww) {
+           return "playersStillPlaying" === ww ? "sessionDropoff" : ww
```

#### 1175. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14370-L14372` → after: `L14370-L14372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14370-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14370-L14372) · [Before (L14370-L14372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14370-L14372)

```diff
-         function gP(KK, wK, iK, pK) {
-           let aK = null;
-           if (null !== wK) aK = qP(wK.statKey) === qP(iK) ? YP(wK.change) : null;
+         function yM(ww, dw, xw, sw) {
+           let Kw = null;
+           if (null !== dw) Kw = PM(dw.statKey) === PM(xw) ? NM(dw.change) : null;
```

#### 1176. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14374-L14394` → after: `L14374-L14394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14374-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14374-L14394) · [Before (L14374-L14394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14374-L14394)

```diff
-             var AK;
-             const wK = iP(KK).find((KK => /\b(check|target|aim)\b/i.test(KK) && null !== YP(KK)));
-             aK = null !== (AK = YP(KK.target)) && void 0 !== AK ? AK : YP(null !== wK && void 0 !== wK ? wK : null)
-           }
-           return null === aK || ! function(KK, wK) {
-             return Math.abs(KK - wK) <= (wK >= 10 ? Math.max(.5, .01 * wK) : .05) + 1e-9
-           }(aK.now, pK) || aK.target <= pK ? null : aK.target
-         }
- 
-         function IP(KK, wK, iK, pK) {
-           var aK, AK, XK;
-           const VK = function(KK, wK) {
-             const iK = null === KK.target ? void 0 : wP(KK.target)[0];
-             if (void 0 !== iK) return iK;
-             if (null !== wK) return wK.statKey;
-             const pK = iP(KK).find((KK => /\b(check|target|aim)\b/i.test(KK) && wP(KK).length > 0));
- ... (5 more removed lines; see GitHub link above)
+             var ow;
+             const dw = KM(ww).find((ww => /\b(check|target|aim)\b/i.test(ww) && null !== NM(ww)));
+             Kw = null !== (ow = NM(ww.target)) && void 0 !== ow ? ow : NM(null !== dw && void 0 !== dw ? dw : null)
+           }
+           return null === Kw || ! function(ww, dw) {
+             return Math.abs(ww - dw) <= (dw >= 10 ? Math.max(.5, .01 * dw) : .05) + 1e-9
+           }(Kw.now, sw) || Kw.target <= sw ? null : Kw.target
+         }
+ 
+         function EM(ww, dw, xw, sw) {
+           var Kw, ow, vw;
+           const Ow = function(ww, dw) {
+             const xw = null === ww.target ? void 0 : sM(ww.target)[0];
+             if (void 0 !== xw) return xw;
+             if (null !== dw) return dw.statKey;
+             const sw = KM(ww).find((ww => /\b(check|target|aim)\b/i.test(ww) && sM(ww).length > 0));
+ ... (5 more added lines; see GitHub link above)
```

#### 1177. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14397-L14416` → after: `L14397-L14416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14397-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14397-L14416) · [Before (L14397-L14416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14397-L14416)

```diff
-                 var aK, AK, XK;
-                 const KK = pK.sessions;
-                 if (null === KK) return null;
-                 const iK = function(KK) {
-                     var wK;
-                     if (null === KK) return null;
-                     if (/\bfirst minute\b/i.test(KK)) return 1;
-                     const iK = KK.replace(/\[\[[^\]]*\]\]/g, ""),
-                       pK = null !== (wK = (0, TA.e)(iK, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, TA.l)("\\w."))[0]) && void 0 !== wK ? wK : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(iK);
-                     return null === pK ? null : Number(pK[1])
-                   }(wK.target),
-                   VK = null === iK ? function(KK, wK) {
-                     var iK;
-                     if (null === KK) return null;
-                     const pK = KK => KK >= 1 && void 0 !== wK[KK],
-                       aK = sP.exec(KK);
- ... (4 more removed lines; see GitHub link above)
+                 var Kw, ow, vw;
+                 const ww = sw.sessions;
+                 if (null === ww) return null;
+                 const xw = function(ww) {
+                     var dw;
+                     if (null === ww) return null;
+                     if (/\bfirst minute\b/i.test(ww)) return 1;
+                     const xw = ww.replace(/\[\[[^\]]*\]\]/g, ""),
+                       sw = null !== (dw = (0, Bo.h)(xw, /(\d{1,2})(?:\s*|-)(?:mins?|minutes?)\b/i, (0, Bo.n)("\\w."))[0]) && void 0 !== dw ? dw : /\bminute\s+(\d{1,2})(?![\w.])/i.exec(xw);
+                     return null === sw ? null : Number(sw[1])
+                   }(dw.target),
+                   Ow = null === xw ? function(ww, dw) {
+                     var xw;
+                     if (null === ww) return null;
+                     const sw = ww => ww >= 1 && void 0 !== dw[ww],
+                       Kw = YM.exec(ww);
+ ... (4 more added lines; see GitHub link above)
```

#### 1178. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14420-L14427` → after: `L14420-L14427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14420-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14420-L14427) · [Before (L14420-L14427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14420-L14427)

```diff
-                     for (const VK of UP) {
-                       const wK = VK.exec(KK);
-                       if (null !== wK) {
-                         const KK = tP(wK[1]),
-                           iK = jP.find((wK => wK > KK && pK(wK)));
-                         return void 0 === iK ? null : {
-                           minutes: iK,
-                           after: KK
+                     for (const Ow of mM) {
+                       const dw = Ow.exec(ww);
+                       if (null !== dw) {
+                         const ww = cM(dw[1]),
+                           xw = tM.find((dw => dw > ww && sw(dw)));
+                         return void 0 === xw ? null : {
+                           minutes: xw,
+                           after: ww
```

#### 1179. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14431-L14434` → after: `L14431-L14434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14431-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14431-L14434) · [Before (L14431-L14434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14431-L14434)

```diff
-                     const AK = vP.exec(KK),
-                       XK = null === AK ? null : tP(null !== (iK = AK[1]) && void 0 !== iK ? iK : AK[2]);
-                     return null !== XK && pK(XK) ? {
-                       minutes: XK,
+                     const ow = DM.exec(ww),
+                       vw = null === ow ? null : cM(null !== (xw = ow[1]) && void 0 !== xw ? xw : ow[2]);
+                     return null !== vw && sw(vw) ? {
+                       minutes: vw,
```

#### 1180. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14437-L14442` → after: `L14437-L14442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14437-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14437-L14442) · [Before (L14437-L14442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14437-L14442)

```diff
-                   }(wK.title, KK.percents) : null,
-                   rK = null !== (aK = null !== iK && void 0 !== iK ? iK : null === VK || void 0 === VK ? void 0 : VK.minutes) && void 0 !== aK ? aK : "dropoff" === (null === (AK = pK.problem) || void 0 === AK ? void 0 : AK.kind) ? pK.problem.minute : Aw.n,
-                   QK = KK.percents[rK],
-                   WK = RP(KK.days, pK.dailyPlays);
-                 return void 0 === QK || rK < 1 || null === WK ? null : {
-                   measure: null === VK || null === VK.after ? {
+                   }(dw.title, ww.percents) : null,
+                   Ww = null !== (Kw = null !== xw && void 0 !== xw ? xw : null === Ow || void 0 === Ow ? void 0 : Ow.minutes) && void 0 !== Kw ? Kw : "dropoff" === (null === (ow = sw.problem) || void 0 === ow ? void 0 : ow.kind) ? sw.problem.minute : vd.k,
+                   Sw = ww.percents[Ww],
+                   Cw = MM(ww.days, sw.dailyPlays);
+                 return void 0 === Sw || Ww < 1 || null === Cw ? null : {
+                   measure: null === Ow || null === Ow.after ? {
```

#### 1181. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14444` → after: `L14444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14444) · [Before (L14444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14444)

```diff
-                     minutes: rK
+                     minutes: Ww
```

#### 1182. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14447-L14448` → after: `L14447-L14448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14447-L14448) · [Before (L14447-L14448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14447-L14448)

```diff
-                     minutes: rK,
-                     after: VK.after
+                     minutes: Ww,
+                     after: Ow.after
```

#### 1183. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14450-L14452` → after: `L14450-L14452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14450-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14450-L14452) · [Before (L14450-L14452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14450-L14452)

```diff
-                   now: Math.round(QK),
-                   helped: VP(QK, null !== (XK = KK.typicalPercents[rK]) && void 0 !== XK ? XK : null),
-                   wait: WK
+                   now: Math.round(Sw),
+                   helped: SM(Sw, null !== (vw = ww.typicalPercents[Ww]) && void 0 !== vw ? vw : null),
+                   wait: Cw
```

#### 1184. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14456-L14461` → after: `L14456-L14461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14456-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14456-L14461) · [Before (L14456-L14461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14456-L14461)

```diff
-                 const KK = aP(pK.flowSteps, iK, pK.problem);
-                 if (null === KK || KK.fromPlayers < zc) return null;
-                 const wK = function(KK, wK, iK) {
-                     const pK = Math.max(wK.fromPlayers, ...KK.filter((KK => KK.group === wK.group)).map((KK => KK.fromPlayers)));
-                     return null === iK || iK <= 0 || pK <= iK ? {
-                       players: wK.fromPlayers,
+                 const ww = vM(sw.flowSteps, xw, sw.problem);
+                 if (null === ww || ww.fromPlayers < ec) return null;
+                 const dw = function(ww, dw, xw) {
+                     const sw = Math.max(dw.fromPlayers, ...ww.filter((ww => ww.group === dw.group)).map((ww => ww.fromPlayers)));
+                     return null === xw || xw <= 0 || sw <= xw ? {
+                       players: dw.fromPlayers,
```

#### 1185. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14464` → after: `L14464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14464) · [Before (L14464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14464)

```diff
-                       players: wK.fromPlayers * iK / pK,
+                       players: dw.fromPlayers * xw / sw,
```

#### 1186. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14467-L14469` → after: `L14467-L14469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14467-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14467-L14469) · [Before (L14467-L14469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14467-L14469)

```diff
-                   }(pK.flowSteps, KK, pK.weeklyPlayers),
-                   aK = wK.isScaled && wK.players < 100 ? Math.round(wK.players) : AP(wK.players),
-                   AK = {
+                   }(sw.flowSteps, ww, sw.weeklyPlayers),
+                   Kw = dw.isScaled && dw.players < 100 ? Math.round(dw.players) : OM(dw.players),
+                   ow = {
```

#### 1187. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14471-L14472` → after: `L14471-L14472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14471-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14471-L14472) · [Before (L14471-L14472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14471-L14472)

```diff
-                     days: kc,
-                     count: aK,
+                     days: Lc,
+                     count: Kw,
```

#### 1188. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14478-L14480` → after: `L14478-L14480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14478-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14478-L14480) · [Before (L14478-L14480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14478-L14480)

```diff
-                     from: KK.from,
-                     to: KK.to,
-                     isOrLater: KK.isOrLater
+                     from: ww.from,
+                     to: ww.to,
+                     isOrLater: ww.isOrLater
```

#### 1189. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14482-L14484` → after: `L14482-L14484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14482-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14482-L14484) · [Before (L14482-L14484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14482-L14484)

```diff
-                   now: Math.round(KK.share),
-                   helped: VP(KK.share, HP(pK.flowSteps, KK)),
-                   wait: AK
+                   now: Math.round(ww.share),
+                   helped: SM(ww.share, JM(sw.flowSteps, ww)),
+                   wait: ow
```

#### 1190. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14488-L14492` → after: `L14488-L14492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14488-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14488-L14492) · [Before (L14488-L14492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14488-L14492)

```diff
-                 const KK = aP(pK.progressSteps, iK, pK.problem);
-                 if (null === KK || KK.fromPlayers < zc) return null;
-                 const wK = VP(KK.share, HP(pK.progressSteps, KK)),
-                   aK = null !== pK.weeklyPlayers ? 2 * pK.weeklyPlayers / kc : null === pK.dailyPlays ? 1 / 0 : 2 * pK.dailyPlays,
-                   AK = AP(Math.max(yc, Math.min(.1 * KK.fromPlayers, aK)));
+                 const ww = vM(sw.progressSteps, xw, sw.problem);
+                 if (null === ww || ww.fromPlayers < ec) return null;
+                 const dw = SM(ww.share, JM(sw.progressSteps, ww)),
+                   Kw = null !== sw.weeklyPlayers ? 2 * sw.weeklyPlayers / Lc : null === sw.dailyPlays ? 1 / 0 : 2 * sw.dailyPlays,
+                   ow = OM(Math.max(zc, Math.min(.1 * ww.fromPlayers, Kw)));
```

#### 1191. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14496-L14499` → after: `L14496-L14499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14496-L14499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14496-L14499) · [Before (L14496-L14499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14496-L14499)

```diff
-                     from: KK.from,
-                     to: KK.to,
-                     fromPlayers: KK.fromPlayers,
-                     toPlayers: KK.toPlayers
+                     from: ww.from,
+                     to: ww.to,
+                     fromPlayers: ww.fromPlayers,
+                     toPlayers: ww.toPlayers
```

#### 1192. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14501-L14503` → after: `L14501-L14503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14501-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14501-L14503) · [Before (L14501-L14503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14501-L14503)

```diff
-                   selection: KK.selection,
-                   now: Math.round(KK.share),
-                   helped: wK,
+                   selection: ww.selection,
+                   now: Math.round(ww.share),
+                   helped: dw,
```

#### 1193. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14506-L14510` → after: `L14506-L14510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14506-L14510) · [Before (L14506-L14510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14506-L14510)

```diff
-                     at: KK.from,
-                     players: KK.fromPlayers + AK,
-                     more: AK,
-                     helpedAt: KK.to,
-                     helpedPlayers: LP(KK.toPlayers, wK, AK)
+                     at: ww.from,
+                     players: ww.fromPlayers + ow,
+                     more: ow,
+                     helpedAt: ww.to,
+                     helpedPlayers: fM(ww.toPlayers, dw, ow)
```

#### 1194. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14515-L14520` → after: `L14515-L14520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14515-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14515-L14520) · [Before (L14515-L14520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14515-L14520)

```diff
-                 var VK;
-                 const KK = pK.playsPerDay,
-                   wK = cP(pK.dailySeries.plays),
-                   iK = PP(pK.dailyPlays, wK);
-                 if (null === KK || null === iK) return null;
-                 const aK = Math.max(rP(KK.now, KK.typical, 1), KK.now + (null !== (VK = null === wK || void 0 === wK ? void 0 : wK.averageMargin) && void 0 !== VK ? VK : 0));
+                 var Ow;
+                 const ww = sw.playsPerDay,
+                   dw = nM(sw.dailySeries.plays),
+                   xw = VM(sw.dailyPlays, dw);
+                 if (null === ww || null === xw) return null;
+                 const Kw = Math.max(CM(ww.now, ww.typical, 1), ww.now + (null !== (Ow = null === dw || void 0 === dw ? void 0 : dw.averageMargin) && void 0 !== Ow ? Ow : 0));
```

#### 1195. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14525-L14528` → after: `L14525-L14528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14525-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14525-L14528) · [Before (L14525-L14528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14525-L14528)

```diff
-                   now: Math.round(KK.now),
-                   helped: aK < 1e3 ? Math.round(aK) : Number(aK.toPrecision(3)),
-                   wait: "days" === iK.kind && null !== iK.swing ? {
-                     ...iK,
+                   now: Math.round(ww.now),
+                   helped: Kw < 1e3 ? Math.round(Kw) : Number(Kw.toPrecision(3)),
+                   wait: "days" === xw.kind && null !== xw.swing ? {
+                     ...xw,
```

#### 1196. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14530-L14531` → after: `L14530-L14531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14530-L14531) · [Before (L14530-L14531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14530-L14531)

```diff
-                       low: XP(iK.swing.low),
-                       high: XP(iK.swing.high)
+                       low: WM(xw.swing.low),
+                       high: WM(xw.swing.high)
```

#### 1197. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14533` → after: `L14533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14533) · [Before (L14533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14533)

```diff
-                   } : iK
+                   } : xw
```

#### 1198. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14537-L14542` → after: `L14537-L14542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14537-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14537-L14542) · [Before (L14537-L14542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14537-L14542)

```diff
-                 var rK;
-                 const KK = pK.averageSessionMinutes,
-                   wK = cP(pK.dailySeries.sessionMinutes),
-                   iK = PP(pK.dailyPlays, wK);
-                 if (null === KK || null === iK) return null;
-                 const aK = KK => Math.round(10 * KK) / 10;
+                 var Ww;
+                 const ww = sw.averageSessionMinutes,
+                   dw = nM(sw.dailySeries.sessionMinutes),
+                   xw = VM(sw.dailyPlays, dw);
+                 if (null === ww || null === xw) return null;
+                 const Kw = ww => Math.round(10 * ww) / 10;
```

#### 1199. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14547-L14550` → after: `L14547-L14550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14547-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14547-L14550) · [Before (L14547-L14550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14547-L14550)

```diff
-                   now: aK(KK.now),
-                   helped: aK(Math.max(rP(KK.now, KK.typical, .1), KK.now + (null !== (rK = null === wK || void 0 === wK ? void 0 : wK.averageMargin) && void 0 !== rK ? rK : 0))),
-                   wait: "days" === iK.kind && null !== iK.swing ? {
-                     ...iK,
+                   now: Kw(ww.now),
+                   helped: Kw(Math.max(CM(ww.now, ww.typical, .1), ww.now + (null !== (Ww = null === dw || void 0 === dw ? void 0 : dw.averageMargin) && void 0 !== Ww ? Ww : 0))),
+                   wait: "days" === xw.kind && null !== xw.swing ? {
+                     ...xw,
```

#### 1200. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14552-L14553` → after: `L14552-L14553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14552-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14552-L14553) · [Before (L14552-L14553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14552-L14553)

```diff
-                       low: aK(iK.swing.low),
-                       high: aK(iK.swing.high)
+                       low: Kw(xw.swing.low),
+                       high: Kw(xw.swing.high)
```

#### 1201. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14555` → after: `L14555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14555) · [Before (L14555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14555)

```diff
-                   } : iK
+                   } : xw
```

#### 1202. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14559-L14562` → after: `L14559-L14562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14559-L14562) · [Before (L14559-L14562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14559-L14562)

```diff
-                 const KK = pK.sessionsPerPlayer,
-                   wK = null === KK ? null : RP(KK.days, pK.dailyPlays);
-                 if (null === KK || null === wK) return null;
-                 const iK = KK => Math.round(100 * KK) / 100;
+                 const ww = sw.sessionsPerPlayer,
+                   dw = null === ww ? null : MM(ww.days, sw.dailyPlays);
+                 if (null === ww || null === dw) return null;
+                 const xw = ww => Math.round(100 * ww) / 100;
```

#### 1203. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14566` → after: `L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14566) · [Before (L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14566)

```diff
-                     days: KK.days
+                     days: ww.days
```

#### 1204. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14568-L14570` → after: `L14568-L14570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14568-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14568-L14570) · [Before (L14568-L14570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14568-L14570)

```diff
-                   now: iK(KK.now),
-                   helped: iK(KK.now + Math.max(.05, null === KK.typical ? 0 : (KK.typical - KK.now) * mc)),
-                   wait: wK
+                   now: xw(ww.now),
+                   helped: xw(ww.now + Math.max(.05, null === ww.typical ? 0 : (ww.typical - ww.now) * Fc)),
+                   wait: dw
```

#### 1205. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14576-L14580` → after: `L14576-L14580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14576-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14576-L14580) · [Before (L14576-L14580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14576-L14580)

```diff
-           }(VK, KK, [null !== (aK = KK.title) && void 0 !== aK ? aK : "", ...iP(KK), null !== (AK = KK.target) && void 0 !== AK ? AK : ""].join("\n"), wK);
-           if (null === rK) return null;
-           const QK = gP(KK, iK, VK, rK.now);
-           let WK = null === QK ? rK.helped : Math.min(rK.helped, QK);
-           if (null !== QK && QK - WK < (WK - rK.now) / 2 && (WK = QK), WK <= rK.now) return null;
+           }(Ow, ww, [null !== (Kw = ww.title) && void 0 !== Kw ? Kw : "", ...KM(ww), null !== (ow = ww.target) && void 0 !== ow ? ow : ""].join("\n"), dw);
+           if (null === Ww) return null;
+           const Sw = yM(ww, xw, Ow, Ww.now);
+           let Cw = null === Sw ? Ww.helped : Math.min(Ww.helped, Sw);
+           if (null !== Sw && Sw - Cw < (Cw - Ww.now) / 2 && (Cw = Sw), Cw <= Ww.now) return null;
```

#### 1206. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14582-L14586` → after: `L14582-L14586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14582-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14582-L14586) · [Before (L14582-L14586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14582-L14586)

```diff
-             measure: UK
-           } = rK, vK = "players" === rK.wait.kind && "progressStep" === UK.kind ? {
-             ...rK.wait,
-             helpedPlayers: LP(UK.toPlayers, WK, rK.wait.more)
-           } : rK.wait;
+             measure: Hw
+           } = Ww, bw = "players" === Ww.wait.kind && "progressStep" === Hw.kind ? {
+             ...Ww.wait,
+             helpedPlayers: fM(Hw.toPlayers, Cw, Ww.wait.more)
+           } : Ww.wait;
```

#### 1207. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14588-L14594` → after: `L14588-L14594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14588-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14588-L14594) · [Before (L14588-L14594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14588-L14594)

```diff
-             statKey: VK,
-             ...rK,
-             selection: null !== (XK = rK.selection) && void 0 !== XK ? XK : null,
-             helped: WK,
-             goal: QK,
-             wait: vK,
-             undo: uP(KK.code, pK)
+             statKey: Ow,
+             ...Ww,
+             selection: null !== (vw = Ww.selection) && void 0 !== vw ? vw : null,
+             helped: Cw,
+             goal: Sw,
+             wait: bw,
+             undo: IM(ww.code, sw)
```

#### 1208. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14598-L14599` → after: `L14598-L14599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14598-L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14598-L14599) · [Before (L14598-L14599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14598-L14599)

```diff
-         function LP(KK, wK, iK) {
-           return Math.round(KK + wK / 100 * iK)
+         function fM(ww, dw, xw) {
+           return Math.round(ww + dw / 100 * xw)
```

#### 1209. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14602-L14608` → after: `L14602-L14608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14602-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14602-L14608) · [Before (L14602-L14608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14602-L14608)

```diff
-         function HP(KK, wK) {
-           return function(KK) {
-             if (0 === KK.length) return null;
-             const wK = [...KK].sort(((KK, wK) => KK - wK)),
-               iK = Math.floor(wK.length / 2);
-             return wK.length % 2 === 1 ? wK[iK] : (wK[iK - 1] + wK[iK]) / 2
-           }(KK.filter((KK => KK !== wK && KK.group === wK.group && !KK.isBranch && KK.fromPlayers >= zc)).map((KK => KK.share)))
+         function JM(ww, dw) {
+           return function(ww) {
+             if (0 === ww.length) return null;
+             const dw = [...ww].sort(((ww, dw) => ww - dw)),
+               xw = Math.floor(dw.length / 2);
+             return dw.length % 2 === 1 ? dw[xw] : (dw[xw - 1] + dw[xw]) / 2
+           }(ww.filter((ww => ww !== dw && ww.group === dw.group && !ww.isBranch && ww.fromPlayers >= ec)).map((ww => ww.share)))
```

#### 1210. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14611-L14612` → after: `L14611-L14612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14611-L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14611-L14612) · [Before (L14611-L14612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14611-L14612)

```diff
-         function hP(KK) {
-           return KK.toLocaleString("en-US", {
+         function pM(ww) {
+           return ww.toLocaleString("en-US", {
```

#### 1211. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14617-L14618` → after: `L14617-L14618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14617-L14618) · [Before (L14617-L14618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14617-L14618)

```diff
-         function NP(KK, wK) {
-           return 1 === KK ? wK("last 1 minute or more") : `${wK("last")} ${KK} ${wK("minutes or more")}`
+         function TM(ww, dw) {
+           return 1 === ww ? dw("last 1 minute or more") : `${dw("last")} ${ww} ${dw("minutes or more")}`
```

#### 1212. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14621` → after: `L14621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14621) · [Before (L14621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14621)

```diff
-         function bP(KK) {
+         function UM(ww) {
```

#### 1213. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14623-L14624` → after: `L14623-L14624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14623-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14623-L14624) · [Before (L14623-L14624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14623-L14624)

```diff
-             stat: KK.statKey,
-             selection: KK.selection
+             stat: ww.statKey,
+             selection: ww.selection
```

#### 1214. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14628` → after: `L14628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14628) · [Before (L14628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14628)

```diff
-         function CP(KK, wK) {
+         function iM(ww, dw) {
```

#### 1215. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14630-L14635` → after: `L14630-L14635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14630-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14630-L14635) · [Before (L14630-L14635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14630-L14635)

```diff
-             measure: iK,
-             now: pK,
-             wait: aK
-           } = KK, AK = "players" === aK.kind || 7 === aK.days ? wK("in a week") : `${wK("in")} ${aK.days} ${wK("days")}`;
-           let XK;
-           switch (iK.kind) {
+             measure: xw,
+             now: sw,
+             wait: Kw
+           } = ww, ow = "players" === Kw.kind || 7 === Kw.days ? dw("in a week") : `${dw("in")} ${Kw.days} ${dw("days")}`;
+           let vw;
+           switch (xw.kind) {
```

#### 1216. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14637` → after: `L14637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14637) · [Before (L14637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14637)

```diff
-               XK = [`${wK("if more than")} ${pK} ${wK("in 100")} ${wK("sessions")} ${NP(iK.minutes,wK)}`];
+               vw = [`${dw("if more than")} ${sw} ${dw("in 100")} ${dw("sessions")} ${TM(xw.minutes,dw)}`];
```

#### 1217. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14640-L14644` → after: `L14640-L14644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14640-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14640-L14644) · [Before (L14640-L14644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14640-L14644)

```diff
-               XK = [`${wK("if more players at")} `, {
-                 code: iK.from
-               }, ` ${wK("reach")} `, {
-                 code: iK.to
-               }, iK.isOrLater ? ` ${wK("or a later one")}` : "", ` ${wK("than now")} (${pK} ${wK("in 100")})`];
+               vw = [`${dw("if more players at")} `, {
+                 code: xw.from
+               }, ` ${dw("reach")} `, {
+                 code: xw.to
+               }, xw.isOrLater ? ` ${dw("or a later one")}` : "", ` ${dw("than now")} (${sw} ${dw("in 100")})`];
```

#### 1218. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14647` → after: `L14647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14647) · [Before (L14647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14647)

```diff
-               XK = [`${wK("if more players at")} ${iK.from} ${wK("reach")} ${iK.to} ${wK("than now")} (${pK} ${wK("in 100")})`];
+               vw = [`${dw("if more players at")} ${xw.from} ${dw("reach")} ${xw.to} ${dw("than now")} (${sw} ${dw("in 100")})`];
```

#### 1219. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14650` → after: `L14650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14650) · [Before (L14650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14650)

```diff
-               XK = [wK("if most days have more plays than now")];
+               vw = [dw("if most days have more plays than now")];
```

#### 1220. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14653` → after: `L14653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14653) · [Before (L14653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14653)

```diff
-               XK = [`${wK("if sessions last longer than now")} (${hP(pK)} ${wK("minutes")})`];
+               vw = [`${dw("if sessions last longer than now")} (${pM(sw)} ${dw("minutes")})`];
```

#### 1221. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14656-L14679` → after: `L14656-L14679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14656-L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14656-L14679) · [Before (L14656-L14679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14656-L14679)

```diff
-               XK = [wK("if players come back more often than now")]
-           }
-           return [`${wK("Check")} `, bP(KK), ` ${AK}: `, ...XK, `, ${wK("it helped")}.`]
-         }
-         const DP = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
-           JP = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
-           MP = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
- 
-         function OP(KK) {
-           return DP.test(KK) || JP.test(KK) && !MP.test(KK)
-         }
- 
-         function dP(KK) {
-           let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           const iK = KK.steps.filter((KK => OP(KK.text))),
-             pK = new Set(wK ? iK.slice(1) : iK);
- ... (8 more removed lines; see GitHub link above)
+               vw = [dw("if players come back more often than now")]
+           }
+           return [`${dw("Check")} `, UM(ww), ` ${ow}: `, ...vw, `, ${dw("it helped")}.`]
+         }
+         const aM = /^[\s*_]*(?:check|see)\s+(?:if\s+|that\s+|whether\s+)?it\s+(?:worked|works|helped)\b/i,
+           AM = /^[\s*_]*(?:check|see|watch)\b[^\n]*\[\[[^\]\n]+\]\]/i,
+           jM = /\b(?:then|and)\s+(?:move|add|place|put|change|raise|lower|make|give|build|set|remove|shorten|lengthen|increase|decrease|reduce|fix|replace)\b/i;
+ 
+         function hM(ww) {
+           return aM.test(ww) || AM.test(ww) && !jM.test(ww)
+         }
+ 
+         function qM(ww) {
+           let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           const xw = ww.steps.filter((ww => hM(ww.text))),
+             sw = new Set(dw ? xw.slice(1) : xw);
+ ... (8 more added lines; see GitHub link above)
```

#### 1222. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14683-L14723` → after: `L14683-L14723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14683-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14683-L14723) · [Before (L14683-L14723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14683-L14723)

```diff
-             ...KK,
-             blocks: AK,
-             steps: KK.steps.filter(aK)
-           }
-         }
-         const fP = Br,
-           eP = 10,
-           oP = 3,
-           FP = 8,
-           ZP = /tutorial|onboarding/i,
-           xP = /event|flow|heatmap|order players/i,
-           yP = .15,
-           zP = .1,
-           SP = 3,
-           mP = .25,
-           TP = .1,
- ... (25 more removed lines; see GitHub link above)
+             ...ww,
+             blocks: ow,
+             steps: ww.steps.filter(Kw)
+           }
+         }
+         const uM = sS,
+           rM = 10,
+           lM = 3,
+           kM = 8,
+           QM = /tutorial|onboarding/i,
+           RM = /event|flow|heatmap|order players/i,
+           zM = .15,
+           eM = .1,
+           GM = 3,
+           FM = .25,
+           ZM = .1,
+ ... (25 more added lines; see GitHub link above)
```

#### 1223. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14725` → after: `L14725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14725) · [Before (L14725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14725)

```diff
-               aK = (KK, wK) => {
+               Kw = (ww, dw) => {
```

#### 1224. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14727-L14731` → after: `L14727-L14731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14727-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14727-L14731) · [Before (L14727-L14731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14727-L14731)

```diff
-                   from: BP(KK.from),
-                   to: BP(KK.to),
-                   isOrLater: KK.isOrLater,
-                   fromPlayers: KK.fromPlayers,
-                   lost: KK.lost,
+                   from: dn(ww.from),
+                   to: dn(ww.to),
+                   isOrLater: ww.isOrLater,
+                   fromPlayers: ww.fromPlayers,
+                   lost: ww.lost,
```

#### 1225. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14735-L14737` → after: `L14735-L14737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14735-L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14735-L14737) · [Before (L14735-L14737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14735-L14737)

```diff
-                   share: KK.share,
-                   players: (iK = KK.fromPlayers, XK > 0 ? Math.min(iK, XK) : iK),
-                   later: wK
+                   share: ww.share,
+                   players: (xw = ww.fromPlayers, vw > 0 ? Math.min(xw, vw) : xw),
+                   later: dw
```

#### 1226. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14739` → after: `L14739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14739) · [Before (L14739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14739)

```diff
-                 var iK
+                 var xw
```

#### 1227. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14741-L14748` → after: `L14741-L14748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14741-L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14741-L14748) · [Before (L14741-L14748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14741-L14748)

```diff
-               VK = [AK.step, AK.mostLost, KK.lowestShare].filter((KK => null !== KK && pK.includes(KK)));
-             return [...new Set(VK)].map((wK => {
-               const iK = function(KK, wK) {
-                   const iK = new Set([wK]),
-                     pK = [wK];
-                   for (; pK.length > 0;) {
-                     const wK = pK.shift();
-                     for (const aK of KK) aK.from !== wK || iK.has(aK.to) || (iK.add(aK.to), pK.push(aK.to))
+               Ow = [ow.step, ow.mostLost, ww.lowestShare].filter((ww => null !== ww && sw.includes(ww)));
+             return [...new Set(Ow)].map((dw => {
+               const xw = function(ww, dw) {
+                   const xw = new Set([dw]),
+                     sw = [dw];
+                   for (; sw.length > 0;) {
+                     const dw = sw.shift();
+                     for (const Kw of ww) Kw.from !== dw || xw.has(Kw.to) || (xw.add(Kw.to), sw.push(Kw.to))
```

#### 1228. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14750-L14753` → after: `L14750-L14753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14750-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14750-L14753) · [Before (L14750-L14753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14750-L14753)

```diff
-                   return iK
-                 }(KK.steps, wK.to),
-                 AK = pK.filter((KK => KK !== wK && iK.has(KK.from)));
-               return aK(wK, AK.map((KK => aK(KK, []))))
+                   return xw
+                 }(ww.steps, dw.to),
+                 ow = sw.filter((ww => ww !== dw && xw.has(ww.from)));
+               return Kw(dw, ow.map((ww => Kw(ww, []))))
```

#### 1229. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14756` → after: `L14756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14756) · [Before (L14756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14756)

```diff
-           if ("progressStep" === (null === AK || void 0 === AK ? void 0 : AK.kind)) {
+           if ("progressStep" === (null === ow || void 0 === ow ? void 0 : ow.kind)) {
```

#### 1230. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14758-L14764` → after: `L14758-L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14758-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14758-L14764) · [Before (L14758-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14758-L14764)

```diff
-               progression: KK
-             } = AK, wK = KK.values[0].players, iK = KK.steps.filter((KK => KK.from.players >= wK * zP)), pK = (iK, pK) => ({
-               from: nP(KK.eventType, iK.from.value),
-               to: nP(KK.eventType, iK.to.value),
-               isOrLater: iK.reached > iK.to.players,
-               fromPlayers: iK.from.players,
-               lost: iK.lost,
+               progression: ww
+             } = ow, dw = ww.values[0].players, xw = ww.steps.filter((ww => ww.from.players >= dw * eM)), sw = (xw, sw) => ({
+               from: wn(ww.eventType, xw.from.value),
+               to: wn(ww.eventType, xw.to.value),
+               isOrLater: xw.reached > xw.to.players,
+               fromPlayers: xw.from.players,
+               lost: xw.lost,
```

#### 1231. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14768-L14769` → after: `L14768-L14769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14768-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14768-L14769) · [Before (L14768-L14769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14768-L14769)

```diff
-                 gameCategory: KK.gameCategory,
-                 eventType: KK.eventType,
+                 gameCategory: ww.gameCategory,
+                 eventType: ww.eventType,
```

#### 1232. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14772-L14776` → after: `L14772-L14776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14772-L14776) · [Before (L14772-L14776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14772-L14776)

```diff
-               share: iK.share,
-               players: iK.from.players * Math.min(1, wK > 0 && XK > 0 ? XK / wK : 1),
-               later: pK
-             }), aK = [AK.step, AK.mostLost, KK.lowestShare].filter((KK => null !== KK && iK.includes(KK)));
-             return [...new Set(aK)].map((KK => pK(KK, iK.slice(iK.indexOf(KK) + 1).map((KK => pK(KK, []))))))
+               share: xw.share,
+               players: xw.from.players * Math.min(1, dw > 0 && vw > 0 ? vw / dw : 1),
+               later: sw
+             }), Kw = [ow.step, ow.mostLost, ww.lowestShare].filter((ww => null !== ww && xw.includes(ww)));
+             return [...new Set(Kw)].map((ww => sw(ww, xw.slice(xw.indexOf(ww) + 1).map((ww => sw(ww, []))))))
```

#### 1233. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14781-L14798` → after: `L14781-L14798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14781-L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14781-L14798) · [Before (L14781-L14798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14781-L14798)

```diff
-         function wu(KK, wK) {
-           const iK = (0, gr.l)(KK);
-           return iK.startsWith(`${wK}: `) ? iK.slice(wK.length + 2) : null
-         }
- 
-         function iu(KK, wK) {
-           var iK, pK;
-           const aK = function(KK) {
-             var wK, iK, pK, aK;
-             const AK = null !== (wK = null === (iK = KK.playerTotals) || void 0 === iK ? void 0 : iK.playerTotals) && void 0 !== wK ? wK : {},
-               XK = null !== (pK = null === (aK = KK.flow) || void 0 === aK ? void 0 : aK.edges) && void 0 !== pK ? pK : [];
-             let VK = null;
-             return (0, gr.c)(AK, ((wK, iK, pK) => {
-               var aK;
-               const AK = null === (aK = KK.worldCode) || void 0 === aK ? void 0 : aK.events.find((KK => KK.isLiteralType && KK.eventType === iK));
-               if (!ZP.test(iK) || void 0 === AK || null !== AK.valueExpression) return;
- ... (2 more removed lines; see GitHub link above)
+         function sn(ww, dw) {
+           const xw = (0, fW.i)(ww);
+           return xw.startsWith(`${dw}: `) ? xw.slice(dw.length + 2) : null
+         }
+ 
+         function Kn(ww, dw) {
+           var xw, sw;
+           const Kw = function(ww) {
+             var dw, xw, sw, Kw;
+             const ow = null !== (dw = null === (xw = ww.playerTotals) || void 0 === xw ? void 0 : xw.playerTotals) && void 0 !== dw ? dw : {},
+               vw = null !== (sw = null === (Kw = ww.flow) || void 0 === Kw ? void 0 : Kw.edges) && void 0 !== sw ? sw : [];
+             let Ow = null;
+             return (0, fW.c)(ow, ((dw, xw, sw) => {
+               var Kw;
+               const ow = null === (Kw = ww.worldCode) || void 0 === Kw ? void 0 : Kw.events.find((ww => ww.isLiteralType && ww.eventType === xw));
+               if (!QM.test(xw) || void 0 === ow || null !== ow.valueExpression) return;
+ ... (2 more added lines; see GitHub link above)
```

#### 1234. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14800-L14801` → after: `L14800-L14801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14800-L14801) · [Before (L14800-L14801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14800-L14801)

```diff
-                     value: wK,
-                     players: iK
+                     value: dw,
+                     players: xw
```

#### 1235. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14803-L14804` → after: `L14803-L14804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14803-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14803-L14804) · [Before (L14803-L14804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14803-L14804)

```diff
-                 })).sort(((KK, wK) => wK.players - KK.players)),
-                 QK = new Map(rK.map(((KK, wK) => {
+                 })).sort(((ww, dw) => dw.players - ww.players)),
+                 Sw = new Map(Ww.map(((ww, dw) => {
```

#### 1236. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14806-L14808` → after: `L14806-L14808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14806-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14806-L14808) · [Before (L14806-L14808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14806-L14808)

```diff
-                     value: iK
-                   } = KK;
-                   return [iK, wK]
+                     value: xw
+                   } = ww;
+                   return [xw, dw]
```

#### 1237. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14810` → after: `L14810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14810) · [Before (L14810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14810)

```diff
-                 WK = rK.every((KK => {
+                 Cw = Ww.every((ww => {
```

#### 1238. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14812-L14814` → after: `L14812-L14814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14812-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14812-L14814) · [Before (L14812-L14814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14812-L14814)

```diff
-                     value: wK
-                   } = KK;
-                   return AK.values.includes(wK)
+                     value: dw
+                   } = ww;
+                   return ow.values.includes(dw)
```

#### 1239. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14816` → after: `L14816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14816) · [Before (L14816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14816)

```diff
-                 UK = rK.slice(1).every(((KK, wK) => {
+                 Hw = Ww.slice(1).every(((ww, dw) => {
```

#### 1240. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14818-L14820` → after: `L14818-L14820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14818-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14818-L14820) · [Before (L14818-L14820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14818-L14820)

```diff
-                     players: iK
-                   } = KK;
-                   return iK < rK[wK].players
+                     players: xw
+                   } = ww;
+                   return xw < Ww[dw].players
```

#### 1241. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14822-L14826` → after: `L14822-L14826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14822-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14822-L14826) · [Before (L14822-L14826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14822-L14826)

```diff
-                 vK = XK.some((KK => {
-                   var wK, pK;
-                   const aK = QK.get(null !== (wK = wu(KK.from, iK)) && void 0 !== wK ? wK : ""),
-                     AK = QK.get(null !== (pK = wu(KK.to, iK)) && void 0 !== pK ? pK : "");
-                   return void 0 !== aK && void 0 !== AK && aK > AK
+                 bw = vw.some((ww => {
+                   var dw, sw;
+                   const Kw = Sw.get(null !== (dw = sn(ww.from, xw)) && void 0 !== dw ? dw : ""),
+                     ow = Sw.get(null !== (sw = sn(ww.to, xw)) && void 0 !== sw ? sw : "");
+                   return void 0 !== Kw && void 0 !== ow && Kw > ow
```

#### 1242. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14828-L14832` → after: `L14828-L14832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14828-L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14828-L14832) · [Before (L14828-L14832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14828-L14832)

```diff
-                 sK = null === VK || rK[0].players > VK.values[0].players;
-               rK.length >= oP && WK && UK && !vK && sK && (VK = {
-                 gameCategory: wK,
-                 eventType: iK,
-                 values: rK
+                 mw = null === Ow || Ww[0].players > Ow.values[0].players;
+               Ww.length >= lM && Cw && Hw && !bw && mw && (Ow = {
+                 gameCategory: dw,
+                 eventType: xw,
+                 values: Ww
```

#### 1243. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14834-L14837` → after: `L14834-L14837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14834-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14834-L14837) · [Before (L14834-L14837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14834-L14837)

```diff
-             })), VK
-           }(KK);
-           if (null === aK) return [];
-           const AK = null !== (iK = null === (pK = KK.stats) || void 0 === pK ? void 0 : pK.rankingWindow.uniquePlayers) && void 0 !== iK ? iK : 0,
+             })), Ow
+           }(ww);
+           if (null === Kw) return [];
+           const ow = null !== (xw = null === (sw = ww.stats) || void 0 === sw ? void 0 : sw.rankingWindow.uniquePlayers) && void 0 !== xw ? xw : 0,
```

#### 1244. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14839-L14845` → after: `L14839-L14845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14839-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14839-L14845) · [Before (L14839-L14845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14839-L14845)

```diff
-               values: XK,
-               eventType: VK
-             } = aK,
-             rK = XK[0].players,
-             QK = {
-               gameCategory: aK.gameCategory,
-               eventType: VK,
+               values: vw,
+               eventType: Ow
+             } = Kw,
+             Ww = vw[0].players,
+             Sw = {
+               gameCategory: Kw.gameCategory,
+               eventType: Ow,
```

#### 1245. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14848-L14853` → after: `L14848-L14853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14848-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14848-L14853) · [Before (L14848-L14853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14848-L14853)

```diff
-             WK = XK.slice(1).flatMap(((KK, iK) => {
-               const pK = XK[iK];
-               return pK.players >= wK && pK.players >= rK * zP ? [{
-                 from: pK,
-                 to: KK,
-                 lost: pK.players - KK.players
+             Cw = vw.slice(1).flatMap(((ww, xw) => {
+               const sw = vw[xw];
+               return sw.players >= dw && sw.players >= Ww * eM ? [{
+                 from: sw,
+                 to: ww,
+                 lost: sw.players - ww.players
```

#### 1246. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14856-L14858` → after: `L14856-L14858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14856-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14856-L14858) · [Before (L14856-L14858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14856-L14858)

```diff
-             UK = (KK, wK) => ({
-               from: KK.from.value,
-               to: KK.to.value,
+             Hw = (ww, dw) => ({
+               from: ww.from.value,
+               to: ww.to.value,
```

#### 1247. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14860-L14861` → after: `L14860-L14861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14860-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14860-L14861) · [Before (L14860-L14861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14860-L14861)

```diff
-               fromPlayers: KK.from.players,
-               lost: KK.lost,
+               fromPlayers: ww.from.players,
+               lost: ww.lost,
```

#### 1248. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14864-L14868` → after: `L14864-L14868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14864-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14864-L14868) · [Before (L14864-L14868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14864-L14868)

```diff
-               selection: QK,
-               group: VK,
-               share: KK.to.players / KK.from.players,
-               players: KK.from.players * Math.min(1, rK > 0 && AK > 0 ? AK / rK : 1),
-               later: wK
+               selection: Sw,
+               group: Ow,
+               share: ww.to.players / ww.from.players,
+               players: ww.from.players * Math.min(1, Ww > 0 && ow > 0 ? ow / Ww : 1),
+               later: dw
```

#### 1249. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14870-L14875` → after: `L14870-L14875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14870-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14870-L14875) · [Before (L14870-L14875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14870-L14875)

```diff
-             vK = [...WK].sort(((KK, wK) => wK.lost - KK.lost))[0],
-             sK = [...WK].sort(((KK, wK) => KK.to.players / KK.from.players - wK.to.players / wK.from.players))[0];
-           return [...new Set([vK, sK])].flatMap((KK => {
-             if (void 0 === KK) return [];
-             const wK = WK.slice(WK.indexOf(KK) + 1).map((KK => UK(KK, [])));
-             return [UK(KK, wK)]
+             bw = [...Cw].sort(((ww, dw) => dw.lost - ww.lost))[0],
+             mw = [...Cw].sort(((ww, dw) => ww.to.players / ww.from.players - dw.to.players / dw.from.players))[0];
+           return [...new Set([bw, mw])].flatMap((ww => {
+             if (void 0 === ww) return [];
+             const dw = Cw.slice(Cw.indexOf(ww) + 1).map((ww => Hw(ww, [])));
+             return [Hw(ww, dw)]
```

#### 1250. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14879` → after: `L14879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14879) · [Before (L14879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14879)

```diff
-         function pu(KK, wK) {
+         function vn(ww, dw) {
```

#### 1251. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14881-L14887` → after: `L14881-L14887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14881-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14881-L14887) · [Before (L14881-L14887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14881-L14887)

```diff
-             share: iK,
-             players: pK,
-             later: aK,
-             ...AK
-           } = KK, XK = 1 - iK - yP;
-           return XK > 0 && pK >= wK && AK.fromPlayers >= wK ? {
-             ...AK,
+             share: xw,
+             players: sw,
+             later: Kw,
+             ...ow
+           } = ww, vw = 1 - xw - zM;
+           return vw > 0 && sw >= dw && ow.fromPlayers >= dw ? {
+             ...ow,
```

#### 1252. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14889` → after: `L14889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14889) · [Before (L14889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14889)

```diff
-             score: XK * pK
+             score: vw * sw
```

#### 1253. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14893-L14898` → after: `L14893-L14898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14893-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14893-L14898) · [Before (L14893-L14898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14893-L14898)

```diff
-         function au(KK, wK, iK, pK, aK, AK) {
-           if (iK.length < oP || iK[0].players < pK) return null;
-           const XK = iK.slice(1).flatMap(((KK, wK) => {
-             const AK = iK[wK],
-               XK = aK > 0 ? Math.min(AK.players, aK) : AK.players;
-             return AK.players >= pK ? [(1 - Math.min(1, KK.players / AK.players) - yP) * XK] : []
+         function On(ww, dw, xw, sw, Kw, ow) {
+           if (xw.length < lM || xw[0].players < sw) return null;
+           const vw = xw.slice(1).flatMap(((ww, dw) => {
+             const ow = xw[dw],
+               vw = Kw > 0 ? Math.min(ow.players, Kw) : ow.players;
+             return ow.players >= sw ? [(1 - Math.min(1, ww.players / ow.players) - zM) * vw] : []
```

#### 1254. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14902-L14919` → after: `L14902-L14919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14902-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14902-L14919) · [Before (L14902-L14919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14902-L14919)

```diff
-             eventType: KK,
-             order: wK,
-             values: iK.slice(0, FP),
-             hasMore: iK.length > FP,
-             selection: AK,
-             score: (0, QK.K)(XK, 0)
-           }
-         }
- 
-         function Au(KK, wK, iK) {
-           var pK, aK, AK, XK;
-           const VK = null !== (pK = null === (aK = KK.stats) || void 0 === aK ? void 0 : aK.rankingWindow.uniquePlayers) && void 0 !== pK ? pK : 0,
-             rK = null !== (AK = null === (XK = wK.dropoff) || void 0 === XK ? void 0 : XK.mostAboveMedian) && void 0 !== AK ? AK : null;
-           if (null === rK || VK < iK) return null;
-           const QK = tv(rK);
-           if (null === QK.medianEndedPercent) return null;
- ... (2 more removed lines; see GitHub link above)
+             eventType: ww,
+             order: dw,
+             values: xw.slice(0, kM),
+             hasMore: xw.length > kM,
+             selection: ow,
+             score: (0, Sw.N)(vw, 0)
+           }
+         }
+ 
+         function Wn(ww, dw, xw) {
+           var sw, Kw, ow, vw;
+           const Ow = null !== (sw = null === (Kw = ww.stats) || void 0 === Kw ? void 0 : Kw.rankingWindow.uniquePlayers) && void 0 !== sw ? sw : 0,
+             Ww = null !== (ow = null === (vw = dw.dropoff) || void 0 === vw ? void 0 : vw.mostAboveMedian) && void 0 !== ow ? ow : null;
+           if (null === Ww || Ow < xw) return null;
+           const Sw = nb(Ww);
+           if (null === Sw.medianEndedPercent) return null;
+ ... (2 more added lines; see GitHub link above)
```

#### 1255. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14921-L14924` → after: `L14921-L14924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14921-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14921-L14924) · [Before (L14921-L14924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14921-L14924)

```diff
-             minute: QK.minute,
-             ended: QK.endedPercent,
-             typicalEnded: QK.medianEndedPercent,
-             score: WK / 100 * VK
+             minute: Sw.minute,
+             ended: Sw.endedPercent,
+             typicalEnded: Sw.medianEndedPercent,
+             score: Cw / 100 * Ow
```

#### 1256. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14928-L14929` → after: `L14928-L14929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14928-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14928-L14929) · [Before (L14928-L14929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14928-L14929)

```diff
-         function Xu(KK, wK) {
-           const iK = 1 === KK.events.filter((KK => KK.eventType === wK.eventType)).length;
+         function Sn(ww, dw) {
+           const xw = 1 === ww.events.filter((ww => ww.eventType === dw.eventType)).length;
```

#### 1257. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14931-L14933` → after: `L14931-L14933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14931-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14931-L14933) · [Before (L14931-L14933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14931-L14933)

```diff
-             gameCategory: KK.gameCategoryId,
-             eventType: wK.eventType,
-             eventValue: iK ? null : wK.eventValue
+             gameCategory: ww.gameCategoryId,
+             eventType: dw.eventType,
+             eventValue: xw ? null : dw.eventValue
```

#### 1258. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14937-L14941` → after: `L14937-L14941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14937-L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14937-L14941) · [Before (L14937-L14941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14937-L14941)

```diff
-         function Vu(KK, wK) {
-           var iK, pK;
-           const aK = null !== (iK = null === (pK = KK.stats) || void 0 === pK ? void 0 : pK.rankingWindow.uniquePlayers) && void 0 !== iK ? iK : 0,
-             AK = [...KK.heatmaps].sort(((KK, wK) => wK.players.totalCount - KK.players.totalCount))[0];
-           if (void 0 === AK || aK < wK) return null;
+         function Cn(ww, dw) {
+           var xw, sw;
+           const Kw = null !== (xw = null === (sw = ww.stats) || void 0 === sw ? void 0 : sw.rankingWindow.uniquePlayers) && void 0 !== xw ? xw : 0,
+             ow = [...ww.heatmaps].sort(((ww, dw) => dw.players.totalCount - ww.players.totalCount))[0];
+           if (void 0 === ow || Kw < dw) return null;
```

#### 1259. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14943-L14950` → after: `L14943-L14950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14943-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14943-L14950) · [Before (L14943-L14950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14943-L14950)

```diff
-             areas: XK,
-             total: VK
-           } = os(AK.players), rK = XK[0];
-           if (void 0 === rK || VK <= 0 || rK.count / VK < mP) return null;
-           const QK = KK => ({
-               x: KK.x,
-               z: KK.z,
-               y: KK.busiestY
+             areas: vw,
+             total: Ow
+           } = lm(ow.players), Ww = vw[0];
+           if (void 0 === Ww || Ow <= 0 || Ww.count / Ow < FM) return null;
+           const Sw = ww => ({
+               x: ww.x,
+               z: ww.z,
+               y: ww.busiestY
```

#### 1260. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14952` → after: `L14952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14952) · [Before (L14952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14952)

```diff
-             WK = rK.count / VK;
+             Cw = Ww.count / Ow;
```

#### 1261. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14955-L14960` → after: `L14955-L14960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14955-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14955-L14960) · [Before (L14955-L14960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14955-L14960)

```diff
-             category: AK.gameCategoryId,
-             square: QK(rK),
-             share: WK,
-             next: XK.slice(1, 1 + GP).filter((KK => KK.count / VK >= TP)).map((KK => ({
-               square: QK(KK),
-               share: KK.count / VK
+             category: ow.gameCategoryId,
+             square: Sw(Ww),
+             share: Cw,
+             next: vw.slice(1, 1 + XM).filter((ww => ww.count / Ow >= ZM)).map((ww => ({
+               square: Sw(ww),
+               share: ww.count / Ow
```

#### 1262. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14963` → after: `L14963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14963) · [Before (L14963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14963)

```diff
-               gameCategory: AK.gameCategoryId,
+               gameCategory: ow.gameCategoryId,
```

#### 1263. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14967-L14983` → after: `L14967-L14983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14967-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14967-L14983) · [Before (L14967-L14983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14967-L14983)

```diff
-             score: (WK - mP) * aK
-           }
-         }
-         const ru = /^(?:checkpoint|wave|island|zone|level)s?$/,
-           Qu = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
- 
-         function Wu(KK, wK) {
-           var iK, pK, aK, AK;
-           if (! function(KK) {
-               var wK, iK, pK, aK;
-               const AK = KK.worldCode;
-               return [...(null !== (wK = null === AK || void 0 === AK ? void 0 : AK.functions) && void 0 !== wK ? wK : []).map((KK => KK.name)), ...(null !== (iK = null === AK || void 0 === AK ? void 0 : AK.constants) && void 0 !== iK ? iK : []).map((KK => KK.name)), ...(null !== … [truncated]
-             }(KK)) return null;
-           const XK = KK.heatmaps.some((KK => KK.players.totalCount > 0 || KK.events.some((KK => KK.heatmap.totalCount > 0)))),
-             VK = KK.missing.some((KK => xP.test(KK)));
-           if ((null !== (iK = null === (pK = KK.flow) || void 0 === pK ? void 0 : pK.edges.length) && void 0 !== iK ? iK : 0) > 0 || wK.progressions.length > 0 || XK || VK) return null;
- ... (1 more removed lines; see GitHub link above)
+             score: (Cw - FM) * Kw
+           }
+         }
+         const Hn = /^(?:checkpoint|wave|island|zone|level)s?$/,
+           bn = /\b(?:checkpoint|wave|island|zone|level)s?\b/i;
+ 
+         function mn(ww, dw) {
+           var xw, sw, Kw, ow;
+           if (! function(ww) {
+               var dw, xw, sw, Kw;
+               const ow = ww.worldCode;
+               return [...(null !== (dw = null === ow || void 0 === ow ? void 0 : ow.functions) && void 0 !== dw ? dw : []).map((ww => ww.name)), ...(null !== (xw = null === ow || void 0 === ow ? void 0 : ow.constants) && void 0 !== xw ? xw : []).map((ww => ww.name)), ...(null !== … [truncated]
+             }(ww)) return null;
+           const vw = ww.heatmaps.some((ww => ww.players.totalCount > 0 || ww.events.some((ww => ww.heatmap.totalCount > 0)))),
+             Ow = ww.missing.some((ww => RM.test(ww)));
+           if ((null !== (xw = null === (sw = ww.flow) || void 0 === sw ? void 0 : sw.edges.length) && void 0 !== xw ? xw : 0) > 0 || dw.progressions.length > 0 || vw || Ow) return null;
+ ... (1 more added lines; see GitHub link above)
```

#### 1264. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14986` → after: `L14986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14986) · [Before (L14986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14986)

```diff
-             line: kU(KK.worldCode, rK),
+             line: wb(ww.worldCode, Ww),
```

#### 1265. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L14991-L15004` → after: `L14991-L15004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R14991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L14991-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L14991-L15004) · [Before (L14991-L15004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L14991-L15004)

```diff
-         function Uu(KK) {
-           var wK, iK, pK, aK;
-           const AK = Hs(KK),
-             XK = null !== (wK = null === (iK = KK.stats) || void 0 === iK ? void 0 : iK.rankingWindow.uniquePlayers) && void 0 !== wK ? wK : 0,
-             VK = XK >= eP && XK < fP,
-             rK = VK ? eP : fP,
-             QK = function(KK, wK) {
-               return KK.flatMap((KK => {
-                 const iK = pu(KK, wK);
-                 if (null === iK) return [];
-                 const pK = KK.later.map((KK => pu(KK, wK))).filter((KK => null !== KK && KK.lost >= iK.lost * kP)).sort(((KK, wK) => wK.lost - KK.lost))[0];
-                 return [void 0 === pK ? iK : {
-                   ...iK,
-                   next: pK
+         function Dn(ww) {
+           var dw, xw, sw, Kw;
+           const ow = pm(ww),
+             vw = null !== (dw = null === (xw = ww.stats) || void 0 === xw ? void 0 : xw.rankingWindow.uniquePlayers) && void 0 !== dw ? dw : 0,
+             Ow = vw >= rM && vw < uM,
+             Ww = Ow ? rM : uM,
+             Sw = function(ww, dw) {
+               return ww.flatMap((ww => {
+                 const xw = vn(ww, dw);
+                 if (null === xw) return [];
+                 const sw = ww.later.map((ww => vn(ww, dw))).filter((ww => null !== ww && ww.lost >= xw.lost * LM)).sort(((ww, dw) => dw.lost - ww.lost))[0];
+                 return [void 0 === sw ? xw : {
+                   ...xw,
+                   next: sw
```

#### 1266. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15006-L15011` → after: `L15006-L15011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15006-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15006-L15011) · [Before (L15006-L15011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15006-L15011)

```diff
-               })).sort(((KK, wK) => wK.score - KK.score)).slice(0, EP)
-             }([...Ku(KK, AK, rK), ...iu(KK, rK)], rK),
-             WK = null !== (pK = VK ? function(KK, wK, iK) {
-               var pK, aK;
-               const AK = jv(null !== (pK = null === (aK = KK.playerTotals) || void 0 === aK ? void 0 : aK.playerTotals) && void 0 !== pK ? pK : {}, wK)[0];
-               if (void 0 === AK) return null;
+               })).sort(((ww, dw) => dw.score - ww.score)).slice(0, BM)
+             }([...xn(ww, ow, Ww), ...Kn(ww, Ww)], Ww),
+             Cw = null !== (sw = Ow ? function(ww, dw, xw) {
+               var sw, Kw;
+               const ow = Mb(null !== (sw = null === (Kw = ww.playerTotals) || void 0 === Kw ? void 0 : Kw.playerTotals) && void 0 !== sw ? sw : {}, dw)[0];
+               if (void 0 === ow) return null;
```

#### 1267. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15013-L15014` → after: `L15013-L15014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15013-L15014) · [Before (L15013-L15014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15013-L15014)

```diff
-                 eventType: XK
-               } = AK, VK = AK.values.map((KK => {
+                 eventType: vw
+               } = ow, Ow = ow.values.map((ww => {
```

#### 1268. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15016-L15018` → after: `L15016-L15018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15016-L15018) · [Before (L15016-L15018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15016-L15018)

```diff
-                   value: wK,
-                   players: iK
-                 } = KK;
+                   value: dw,
+                   players: xw
+                 } = ww;
```

#### 1269. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15020-L15021` → after: `L15020-L15021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15020-L15021) · [Before (L15020-L15021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15020-L15021)

```diff
-                   name: nP(XK, wK),
-                   players: iK
+                   name: wn(vw, dw),
+                   players: xw
```

#### 1270. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15023-L15025` → after: `L15023-L15025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15023-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15023-L15025) · [Before (L15023-L15025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15023-L15025)

```diff
-               })), rK = {
-                 gameCategory: AK.gameCategory,
-                 eventType: XK,
+               })), Ww = {
+                 gameCategory: ow.gameCategory,
+                 eventType: vw,
```

#### 1271. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15027-L15029` → after: `L15027-L15029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15027-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15027-L15029) · [Before (L15027-L15029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15027-L15029)

```diff
-               }, QK = au(XK, "number", VK, wK, iK, rK), WK = AK.steps.filter((KK => KK.from.players >= lP && 1 - KK.share > yP)).sort(((KK, wK) => KK.share - wK.share || wK.lost - KK.lost))[0];
-               return "ladder" !== (null === QK || void 0 === QK ? void 0 : QK.kind) || void 0 === WK ? QK : {
-                 ...QK,
+               }, Sw = On(vw, "number", Ow, dw, xw, Ww), Cw = ow.steps.filter((ww => ww.from.players >= gM && 1 - ww.share > zM)).sort(((ww, dw) => ww.share - dw.share || dw.lost - ww.lost))[0];
+               return "ladder" !== (null === Sw || void 0 === Sw ? void 0 : Sw.kind) || void 0 === Cw ? Sw : {
+                 ...Sw,
```

#### 1272. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15031-L15035` → after: `L15031-L15035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15031-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15031-L15035) · [Before (L15031-L15035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15031-L15035)

```diff
-                   from: nP(XK, WK.from.value),
-                   to: nP(XK, WK.to.value),
-                   fromPlayers: WK.from.players,
-                   reached: WK.reached,
-                   isOrLater: WK.reached > WK.to.players
+                   from: wn(vw, Cw.from.value),
+                   to: wn(vw, Cw.to.value),
+                   fromPlayers: Cw.from.players,
+                   reached: Cw.reached,
+                   isOrLater: Cw.reached > Cw.to.players
```

#### 1273. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15038-L15045` → after: `L15038-L15045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15038-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15038-L15045) · [Before (L15038-L15045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15038-L15045)

```diff
-             }(KK, rK, XK) : null) && void 0 !== pK ? pK : 0 === QK.length ? function(KK, wK, iK) {
-               var pK, aK;
-               let AK = null;
-               const XK = null !== (pK = null === (aK = KK.playerTotals) || void 0 === aK ? void 0 : aK.playerTotals) && void 0 !== pK ? pK : {};
-               return (0, gr.c)(XK, ((KK, pK, aK) => {
-                 if (!ZP.test(pK)) return;
-                 const XK = au(pK, "players", Object.entries(aK).map((KK => {
-                   let [wK, iK] = KK;
+             }(ww, Ww, vw) : null) && void 0 !== sw ? sw : 0 === Sw.length ? function(ww, dw, xw) {
+               var sw, Kw;
+               let ow = null;
+               const vw = null !== (sw = null === (Kw = ww.playerTotals) || void 0 === Kw ? void 0 : Kw.playerTotals) && void 0 !== sw ? sw : {};
+               return (0, fW.c)(vw, ((ww, sw, Kw) => {
+                 if (!QM.test(sw)) return;
+                 const vw = On(sw, "players", Object.entries(Kw).map((ww => {
+                   let [dw, xw] = ww;
```

#### 1274. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15047-L15048` → after: `L15047-L15048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15047-L15048) · [Before (L15047-L15048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15047-L15048)

```diff
-                     name: wK,
-                     players: iK
+                     name: dw,
+                     players: xw
```

#### 1275. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15050-L15052` → after: `L15050-L15052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15050-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15050-L15052) · [Before (L15050-L15052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15050-L15052)

```diff
-                 })).sort(((KK, wK) => wK.players - KK.players)), wK, iK, {
-                   gameCategory: KK,
-                   eventType: pK,
+                 })).sort(((ww, dw) => dw.players - ww.players)), dw, xw, {
+                   gameCategory: ww,
+                   eventType: sw,
```

#### 1276. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15055-L15067` → after: `L15055-L15067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15055-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15055-L15067) · [Before (L15055-L15067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15055-L15067)

```diff
-                 "ladder" === (null === XK || void 0 === XK ? void 0 : XK.kind) && (null === AK || XK.values[0].players > AK.values[0].players) && (AK = XK)
-               })), AK
-             }(KK, rK, XK) : null,
-             UK = null === WK ? QK : [WK],
-             vK = Au(KK, AK, rK),
-             sK = null !== (aK = function(KK, wK) {
-               var iK, pK;
-               const aK = null !== (iK = null === (pK = KK.stats) || void 0 === pK ? void 0 : pK.rankingWindow.uniquePlayers) && void 0 !== iK ? iK : 0;
-               if (aK < wK) return null;
-               let AK = null;
-               for (const XK of KK.heatmaps)
-                 for (const iK of XK.events) {
-                   if (!(0, dW.n)(iK.eventType) || null !== (0, qr.i)(iK.eventType, iK.eventValue, KK.worldCode)) continue;
+                 "ladder" === (null === vw || void 0 === vw ? void 0 : vw.kind) && (null === ow || vw.values[0].players > ow.values[0].players) && (ow = vw)
+               })), ow
+             }(ww, Ww, vw) : null,
+             Hw = null === Cw ? Sw : [Cw],
+             bw = Wn(ww, ow, Ww),
+             mw = null !== (Kw = function(ww, dw) {
+               var xw, sw;
+               const Kw = null !== (xw = null === (sw = ww.stats) || void 0 === sw ? void 0 : sw.rankingWindow.uniquePlayers) && void 0 !== xw ? xw : 0;
+               if (Kw < dw) return null;
+               let ow = null;
+               for (const vw of ww.heatmaps)
+                 for (const xw of vw.events) {
+                   if (!(0, rC.l)(xw.eventType) || null !== (0, EW.k)(xw.eventType, xw.eventValue, ww.worldCode)) continue;
```

#### 1277. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15069-L15072` → after: `L15069-L15072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15069-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15069-L15072) · [Before (L15069-L15072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15069-L15072)

```diff
-                     areas: pK,
-                     total: aK
-                   } = os(iK.heatmap), VK = pK[0];
-                   void 0 === VK || aK < wK || VK.count / aK < mP || null !== AK && VK.count <= AK.count || (AK = {
+                     areas: sw,
+                     total: Kw
+                   } = lm(xw.heatmap), Ow = sw[0];
+                   void 0 === Ow || Kw < dw || Ow.count / Kw < FM || null !== ow && Ow.count <= ow.count || (ow = {
```

#### 1278. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15074` → after: `L15074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15074) · [Before (L15074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15074)

```diff
-                     category: XK.gameCategoryId,
+                     category: vw.gameCategoryId,
```

#### 1279. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15076-L15078` → after: `L15076-L15078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15076-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15076-L15078) · [Before (L15076-L15078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15076-L15078)

```diff
-                       x: VK.x,
-                       z: VK.z,
-                       y: VK.busiestY
+                       x: Ow.x,
+                       z: Ow.z,
+                       y: Ow.busiestY
```

#### 1280. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15080-L15083` → after: `L15080-L15083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15080-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15080-L15083) · [Before (L15080-L15083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15080-L15083)

```diff
-                     count: VK.count,
-                     total: aK,
-                     death: "" === iK.eventValue ? null : `${iK.eventType}: ${iK.eventValue}`,
-                     selection: Xu(XK, iK)
+                     count: Ow.count,
+                     total: Kw,
+                     death: "" === xw.eventValue ? null : `${xw.eventType}: ${xw.eventValue}`,
+                     selection: Sn(vw, xw)
```

#### 1281. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15086-L15088` → after: `L15086-L15088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15086-L15088) · [Before (L15086-L15088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15086-L15088)

```diff
-               return null === AK ? null : {
-                 ...AK,
-                 score: (AK.count / AK.total - mP) * aK
+               return null === ow ? null : {
+                 ...ow,
+                 score: (ow.count / ow.total - FM) * Kw
```

#### 1282. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15090-L15101` → after: `L15090-L15101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15090-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15090-L15101) · [Before (L15090-L15101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15090-L15101)

```diff
-             }(KK, rK)) && void 0 !== aK ? aK : Vu(KK, rK),
-             jK = null !== vK && (0 === UK.length || vK.score > UK[0].score) ? [vK, ...UK] : UK,
-             tK = (null === sK ? jK : [...jK, sK]).map((KK => VK ? {
-               ...KK,
-               fewPlayers: XK
-             } : KK)),
-             RK = Wu(KK, AK);
-           return null === RK ? tK : [...tK, RK]
-         }
- 
-         function vu(KK) {
-           return ` ${KK.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const su=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function ju(KK,wK){const iK=vu(wK);switch(KK.kind){case"step":{const wK=function(KK){var wK,iK;return null!==(wK … [truncated]
+             }(ww, Ww)) && void 0 !== Kw ? Kw : Cn(ww, Ww),
+             Dw = null !== bw && (0 === Hw.length || bw.score > Hw[0].score) ? [bw, ...Hw] : Hw,
+             Yw = (null === mw ? Dw : [...Dw, mw]).map((ww => Ow ? {
+               ...ww,
+               fewPlayers: vw
+             } : ww)),
+             tw = mn(ww, ow);
+           return null === tw ? Yw : [...Yw, tw]
+         }
+ 
+         function Yn(ww) {
+           return ` ${ww.toLowerCase().replace(/[`*_:\u2192>()[\],.!?"']/g," ").replace(/\s+/g," ")} `}const tn=/\[\[\s*(session dropoff|players still playing)\s*\]\]/i;function cn(ww,dw){const xw=Yn(dw);switch(ww.kind){case"step":{const dw=function(ww){var dw,xw;return null!==(dw … [truncated]
```

#### 1283. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15103` → after: `L15103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15103) · [Before (L15103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15103)

```diff
-             wK[1]
+             dw[1]
```

#### 1284. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15106` → after: `L15106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15106) · [Before (L15106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15106)

```diff
-             wK[2]
+             dw[2]
```

#### 1285. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15108` → after: `L15108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15108) · [Before (L15108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15108)

```diff
-           `]}(KK).some((KK=>function(KK,wK){const iK=vu(wK).trim();return""!==iK&&KK.includes(`
+           `]}(ww).some((ww=>function(ww,dw){const xw=Yn(dw).trim();return""!==xw&&ww.includes(`
```

#### 1286. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15110` → after: `L15110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15110) · [Before (L15110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15110)

```diff
-             iK
+             xw
```

#### 1287. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15112` → after: `L15112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15112) · [Before (L15112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15112)

```diff
-           `)}(iK,KK)));return pK(KK.to)||pK(KK.from)&&null!==wK&&iK.includes(`
+           `)}(xw,ww)));return sw(ww.to)||sw(ww.from)&&null!==dw&&xw.includes(`
```

#### 1288. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15114` → after: `L15114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15114) · [Before (L15114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15114)

```diff
-             wK
+             dw
```

#### 1289. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15116` → after: `L15116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15116) · [Before (L15116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15116)

```diff
-           `)}case"deaths":case"place":{const{square:iK}=KK;return function(KK){return[...KK.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((KK=>({x:Number(KK[1]),z:Number(KK[2])})))}(wK).some((KK=>function(KK,wK){return KK.x>=wK.x&&KK.x<wK.x+Os&&KK.z>=w … [truncated]
+           `)}case"deaths":case"place":{const{square:xw}=ww;return function(ww){return[...ww.matchAll(/\bx\s*[=:]?\s*(-?\d+)[^\n]{0,24}?\bz\s*[=:]?\s*(-?\d+)/gi)].map((ww=>({x:Number(ww[1]),z:Number(ww[2])})))}(dw).some((ww=>function(ww,dw){return ww.x>=dw.x&&ww.x<dw.x+hm&&ww.z>=d … [truncated]
```

#### 1290. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15118` → after: `L15118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15118) · [Before (L15118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15118)

```diff
-             pK
+             sw
```

#### 1291. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15122` → after: `L15122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15122) · [Before (L15122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15122)

```diff
-             pK
+             sw
```

#### 1292. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15126` → after: `L15126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15126) · [Before (L15126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15126)

```diff
-             pK
+             sw
```

#### 1293. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15130` → after: `L15130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15130) · [Before (L15130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15130)

```diff
-             pK
+             sw
```

#### 1294. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15134` → after: `L15134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15134) · [Before (L15134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15134)

```diff
-             KK
+             ww
```

#### 1295. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15136` → after: `L15136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15136) · [Before (L15136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15136)

```diff
-           `)))}}}function tu(KK,wK,iK){if("young"===iK){var pK;const iK=[KK.reduce(((KK,wK)=>"unseen"!==wK.kind&&(null===KK||wK.score>KK.score)?wK:KK),null),null!==(pK=KK.find((KK=>"unseen"===KK.kind)))&&void 0!==pK?pK:null].find((KK=>null!==KK&&!ju(KK,wK)));return void 0===iK||n … [truncated]
+           `)))}}}function Mn(ww,dw,xw){if("young"===xw){var sw;const xw=[ww.reduce(((ww,dw)=>"unseen"!==dw.kind&&(null===ww||dw.score>ww.score)?dw:ww),null),null!==(sw=ww.find((ww=>"unseen"===ww.kind)))&&void 0!==sw?sw:null].find((ww=>null!==ww&&!cn(ww,dw)));return void 0===xw||n … [truncated]
```

#### 1296. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15138` → after: `L15138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15138) · [Before (L15138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15138)

```diff
-             KK
+             ww
```

#### 1297. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15141` → after: `L15141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15141) · [Before (L15141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15141)

```diff
-             pK[2]
+             sw[2]
```

#### 1298. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15145` → after: `L15145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15145) · [Before (L15145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15145)

```diff
-             KK
+             ww
```

#### 1299. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15148` → after: `L15148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15148) · [Before (L15148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15148)

```diff
-             wK
+             dw
```

#### 1300. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15152` → after: `L15152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15152) · [Before (L15152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15152)

```diff
-             KK.x
+             ww.x
```

#### 1301. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15155` → after: `L15155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15155) · [Before (L15155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15155)

```diff
-             KK.x + iK
+             ww.x + xw
```

#### 1302. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15157` → after: `L15157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15157) · [Before (L15157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15157)

```diff
-             KK.z
+             ww.z
```

#### 1303. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15160` → after: `L15160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15160) · [Before (L15160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15160)

```diff
-             KK.z + iK
+             ww.z + xw
```

#### 1304. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15163` → after: `L15163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15163) · [Before (L15163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15163)

```diff
-             wK ? ` (height y ${KK.y})` : ""
+             dw ? ` (height y ${ww.y})` : ""
```

#### 1305. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15167` → after: `L15167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15167) · [Before (L15167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15167)

```diff
-             KK.x + wK
+             ww.x + dw
```

#### 1306. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15169` → after: `L15169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15169) · [Before (L15169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15169)

```diff
-             KK.z + wK
+             ww.z + dw
```

#### 1307. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15173` → after: `L15173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15173) · [Before (L15173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15173)

```diff
-             wK("deaths")
+             dw("deaths")
```

#### 1308. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15175` → after: `L15175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15175) · [Before (L15175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15175)

```diff
-           `];const iK=KK.indexOf(": "),pK=-1===iK?null:function(KK){const wK=KK.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((KK=>""!==KK));return wK.length>0&&wK.length<=3&&wK.every((KK=>/^[A-Za-z]+$/.test(KK)&&!/^[a-z]{3,}ed$/i.test(KK)&&!Yu.test(KK.toLowerCase()) … [truncated]
+           `];const xw=ww.indexOf(": "),sw=-1===xw?null:function(ww){const dw=ww.replace(/([a-z])([A-Z])/g,"$1 $2").split(/[\s_-]+/).filter((ww=>""!==ww));return dw.length>0&&dw.length<=3&&dw.every((ww=>/^[A-Za-z]+$/.test(ww)&&!/^[a-z]{3,}ed$/i.test(ww)&&!Pn.test(ww.toLowerCase()) … [truncated]
```

#### 1309. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15177` → after: `L15177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15177) · [Before (L15177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15177)

```diff
-             wK("deaths logged as")
+             dw("deaths logged as")
```

#### 1310. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15181` → after: `L15181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15181) · [Before (L15181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15181)

```diff
-             pK
+             sw
```

#### 1311. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15184` → after: `L15184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15184) · [Before (L15184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15184)

```diff
-             wK("deaths")
+             dw("deaths")
```

#### 1312. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15188` → after: `L15188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15188) · [Before (L15188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15188)

```diff
-             KK.to
+             ww.to
```

#### 1313. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15191` → after: `L15191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15191) · [Before (L15191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15191)

```diff
-             iK("or later")
+             xw("or later")
```

#### 1314. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15195` → after: `L15195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15195) · [Before (L15195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15195)

```diff
-             (0, mA.d)(KK.group)
+             (0, Xo.b)(ww.group)
```

#### 1315. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15197` → after: `L15197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15197) · [Before (L15197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15197)

```diff
-             KK.from
+             ww.from
```

#### 1316. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15200` → after: `L15200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15200) · [Before (L15200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15200)

```diff
-             KK.to
+             ww.to
```

#### 1317. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15204` → after: `L15204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15204) · [Before (L15204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15204)

```diff
-             (0, mA.i)(KK.lost)
+             (0, Xo.j)(ww.lost)
```

#### 1318. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15207` → after: `L15207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15207) · [Before (L15207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15207)

```diff
-             iK("of the")
+             xw("of the")
```

#### 1319. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15210` → after: `L15210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15210) · [Before (L15210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15210)

```diff
-             (0, mA.i)(KK.fromPlayers)
+             (0, Xo.j)(ww.fromPlayers)
```

#### 1320. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15213` → after: `L15213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15213) · [Before (L15213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15213)

```diff
-             iK("players who reached")
+             xw("players who reached")
```

#### 1321. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15216` → after: `L15216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15216) · [Before (L15216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15216)

```diff
-             KK.from
+             ww.from
```

#### 1322. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15219` → after: `L15219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15219) · [Before (L15219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15219)

```diff
-             iK("didn't reach")
+             xw("didn't reach")
```

#### 1323. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15222` → after: `L15222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15222) · [Before (L15222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15222)

```diff
-             aK
+             Kw
```

#### 1324. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15224` → after: `L15224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15224) · [Before (L15224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15224)

```diff
-             rK
+             Ww
```

#### 1325. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15227` → after: `L15227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15227) · [Before (L15227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15227)

```diff
-             AK
+             ow
```

#### 1326. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15230` → after: `L15230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15230) · [Before (L15230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15230)

```diff
-             iK("in 100 players who get to")
+             xw("in 100 players who get to")
```

#### 1327. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15233` → after: `L15233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15233) · [Before (L15233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15233)

```diff
-             KK.from
+             ww.from
```

#### 1328. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15236` → after: `L15236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15236) · [Before (L15236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15236)

```diff
-             iK("don't get to")
+             xw("don't get to")
```

#### 1329. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15239` → after: `L15239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15239) · [Before (L15239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15239)

```diff
-             aK
+             Kw
```

#### 1330. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15243` → after: `L15243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15243) · [Before (L15243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15243)

```diff
-             AK
+             ow
```

#### 1331. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15246` → after: `L15246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15246) · [Before (L15246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15246)

```diff
-             iK("of every 100 players who reach")
+             xw("of every 100 players who reach")
```

#### 1332. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15249` → after: `L15249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15249) · [Before (L15249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15249)

```diff
-             KK.from
+             ww.from
```

#### 1333. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15251` → after: `L15251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15251) · [Before (L15251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15251)

```diff
-             (0, mA.i)(KK.fromPlayers)
+             (0, Xo.j)(ww.fromPlayers)
```

#### 1334. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15253` → after: `L15253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15253) · [Before (L15253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15253)

```diff
-             iK("don't reach")
+             xw("don't reach")
```

#### 1335. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15256` → after: `L15256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15256) · [Before (L15256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15256)

```diff
-             aK
+             Kw
```

#### 1336. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15258` → after: `L15258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15258) · [Before (L15258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15258)

```diff
-             (0, mA.i)(KK.fromPlayers - KK.lost)
+             (0, Xo.j)(ww.fromPlayers - ww.lost)
```

#### 1337. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15260` → after: `L15260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15260) · [Before (L15260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15260)

```diff
-             rK
+             Ww
```

#### 1338. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15264` → after: `L15264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15264) · [Before (L15264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15264)

```diff
-             AK
+             ow
```

#### 1339. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15267` → after: `L15267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15267) · [Before (L15267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15267)

```diff
-             iK("of every 100 players who reach")
+             xw("of every 100 players who reach")
```

#### 1340. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15270` → after: `L15270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15270) · [Before (L15270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15270)

```diff
-             KK.from
+             ww.from
```

#### 1341. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15273` → after: `L15273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15273) · [Before (L15273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15273)

```diff
-             iK("don't reach")
+             xw("don't reach")
```

#### 1342. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15276` → after: `L15276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15276) · [Before (L15276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15276)

```diff
-             aK
+             Kw
```

#### 1343. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15278` → after: `L15278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15278) · [Before (L15278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15278)

```diff
-               (0, mA.i)(KK.lost)
+               (0, Xo.j)(ww.lost)
```

#### 1344. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15281` → after: `L15281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15281) · [Before (L15281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15281)

```diff
-               iK("of")
+               xw("of")
```

#### 1345. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15284` → after: `L15284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15284) · [Before (L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15284)

```diff
-               (0, mA.i)(KK.fromPlayers)
+               (0, Xo.j)(ww.fromPlayers)
```

#### 1346. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15286` → after: `L15286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15286) · [Before (L15286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15286)

```diff
-               rK
+               Ww
```

#### 1347. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15289` → after: `L15289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15289) · [Before (L15289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15289)

```diff
-             iK("in")
+             xw("in")
```

#### 1348. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15292` → after: `L15292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15292) · [Before (L15292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15292)

```diff
-             KK.category
+             ww.category
```

#### 1349. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15296` → after: `L15296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15296) · [Before (L15296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15296)

```diff
-             (0, mA.i)(KK.count)
+             (0, Xo.j)(ww.count)
```

#### 1350. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15299` → after: `L15299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15299) · [Before (L15299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15299)

```diff
-             iK("of")
+             xw("of")
```

#### 1351. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15302` → after: `L15302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15302) · [Before (L15302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15302)

```diff
-             (0, mA.i)(KK.total)
+             (0, Xo.j)(ww.total)
```

#### 1352. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15304` → after: `L15304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15304) · [Before (L15304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15304)

```diff
-           `:null,XK=Ru(KK.count,KK.total),VK=qu(KK.death,iK);return wK?{label:2*KK.count>KK.total?iK("Most deaths"):iK("Many deaths"),parts:[null!==AK&&void 0!==AK?AK:`
+           `:null,vw=nn(ww.count,ww.total),Ow=yn(ww.death,xw);return dw?{label:2*ww.count>ww.total?xw("Most deaths"):xw("Many deaths"),parts:[null!==ow&&void 0!==ow?ow:`
```

#### 1353. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15306` → after: `L15306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15306) · [Before (L15306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15306)

```diff
-             XK
+             vw
```

#### 1354. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15309` → after: `L15309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15309) · [Before (L15309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15309)

```diff
-             iK("in 100")
+             xw("in 100")
```

#### 1355. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15313` → after: `L15313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15313) · [Before (L15313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15313)

```diff
-             iK("happen near")
+             xw("happen near")
```

#### 1356. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15316` → after: `L15316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15316) · [Before (L15316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15316)

```diff
-             uu(KK.square)
+             Nn(ww.square)
```

#### 1357. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15319` → after: `L15319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15319) · [Before (L15319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15319)

```diff
-             aK
+             Kw
```

#### 1358. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15323` → after: `L15323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15323) · [Before (L15323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15323)

```diff
-             iK("Death hotspot")
+             xw("Death hotspot")
```

#### 1359. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15326` → after: `L15326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15326) · [Before (L15326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15326)

```diff
-             aK
+             Kw
```

#### 1360. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15328` → after: `L15328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15328) · [Before (L15328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15328)

```diff
-           `,parts:[null!==AK&&void 0!==AK?AK:`
+           `,parts:[null!==ow&&void 0!==ow?ow:`
```

#### 1361. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15330` → after: `L15330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15330) · [Before (L15330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15330)

```diff
-             XK
+             vw
```

#### 1362. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15333` → after: `L15333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15333) · [Before (L15333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15333)

```diff
-             iK("of every 100")
+             xw("of every 100")
```

#### 1363. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15337` → after: `L15337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15337) · [Before (L15337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15337)

```diff
-             aK
+             Kw
```

#### 1364. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15340` → after: `L15340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15340) · [Before (L15340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15340)

```diff
-             iK("in the past week happened at")
+             xw("in the past week happened at")
```

#### 1365. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15343` → after: `L15343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15343) · [Before (L15343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15343)

```diff
-             Pu(KK.square)
+             In(ww.square)
```

#### 1366. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15347` → after: `L15347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15347) · [Before (L15347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15347)

```diff
-             iK("in")
+             xw("in")
```

#### 1367. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15350` → after: `L15350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15350) · [Before (L15350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15350)

```diff
-             KK.category
+             ww.category
```

#### 1368. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15354` → after: `L15354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15354) · [Before (L15354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15354)

```diff
-             iK("near")
+             xw("near")
```

#### 1369. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15357` → after: `L15357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15357) · [Before (L15357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15357)

```diff
-             uu(KK.square)
+             Nn(ww.square)
```

#### 1370. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15360` → after: `L15360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15360) · [Before (L15360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15360)

```diff
-             pK
+             sw
```

#### 1371. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15362` → after: `L15362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15362) · [Before (L15362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15362)

```diff
-             aK
+             Kw
```

#### 1372. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15365` → after: `L15365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15365) · [Before (L15365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15365)

```diff
-             iK("in 100 minutes of play")
+             xw("in 100 minutes of play")
```

#### 1373. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15369` → after: `L15369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15369) · [Before (L15369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15369)

```diff
-             Pu(wK, !1)
+             In(dw, !1)
```

#### 1374. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15371` → after: `L15371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15371) · [Before (L15371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15371)

```diff
-               Ru(pK, 1)
+               nn(sw, 1)
```

#### 1375. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15374` → after: `L15374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15374) · [Before (L15374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15374)

```diff
-               iK("of 100")
+               xw("of 100")
```

#### 1376. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15377` → after: `L15377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15377) · [Before (L15377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15377)

```diff
-             iK("Busiest place")
+             xw("Busiest place")
```

#### 1377. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15380` → after: `L15380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15380) · [Before (L15380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15380)

```diff
-             pK
+             sw
```

#### 1378. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15384` → after: `L15384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15384) · [Before (L15384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15384)

```diff
-             Pu(KK.square)
+             In(ww.square)
```

#### 1379. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15386` → after: `L15386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15386) · [Before (L15386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15386)

```diff
-             iK("with")
+             xw("with")
```

#### 1380. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15389` → after: `L15389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15389) · [Before (L15389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15389)

```diff
-             aK
+             Kw
```

#### 1381. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15392` → after: `L15392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15392) · [Before (L15392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15392)

```diff
-             iK("of every 100 minutes played")
+             xw("of every 100 minutes played")
```

#### 1382. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15395` → after: `L15395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15395) · [Before (L15395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15395)

```diff
-             0 === AK.length ? "" : `; ${iK("next busiest")}: ${AK.join(", ")}`
+             0 === ow.length ? "" : `; ${xw("next busiest")}: ${ow.join(", ")}`
```

#### 1383. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15399` → after: `L15399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15399) · [Before (L15399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15399)

```diff
-             pK
+             sw
```

#### 1384. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15401` → after: `L15401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15401) · [Before (L15401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15401)

```diff
-             (0, mA.i)(aK)
+             (0, Xo.j)(Kw)
```

#### 1385. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15404` → after: `L15404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15404) · [Before (L15404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15404)

```diff
-             0 === wK ? ` ${iK("players")}` : ""
+             0 === dw ? ` ${xw("players")}` : ""
```

#### 1386. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15408` → after: `L15408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15408) · [Before (L15408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15408)

```diff
-             iK("Players per")
+             xw("Players per")
```

#### 1387. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15411` → after: `L15411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15411) · [Before (L15411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15411)

```diff
-             KK.eventType
+             ww.eventType
```

#### 1388. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15414` → after: `L15414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15414) · [Before (L15414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15414)

```diff
-             iK("event")
+             xw("event")
```

#### 1389. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15418` → after: `L15418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15418) · [Before (L15418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15418)

```diff
-             iK("Players at each")
+             xw("Players at each")
```

#### 1390. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15421` → after: `L15421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15421) · [Before (L15421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15421)

```diff
-             KK.eventType
+             ww.eventType
```

#### 1391. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15424` → after: `L15424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15424) · [Before (L15424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15424)

```diff
-             cu(AK.from, AK.to)
+             Vn(ow.from, ow.to)
```

#### 1392. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15427` → after: `L15427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15427) · [Before (L15427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15427)

```diff
-             AK.isOrLater ? ` ${iK("or later")}` : ""
+             ow.isOrLater ? ` ${xw("or later")}` : ""
```

#### 1393. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15430` → after: `L15430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15430) · [Before (L15430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15430)

```diff
-             iK("loses the most")
+             xw("loses the most")
```

#### 1394. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15432` → after: `L15432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15432) · [Before (L15432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15432)

```diff
-             (0, mA.i)(AK.fromPlayers)
+             (0, Xo.j)(ow.fromPlayers)
```

#### 1395. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15435` → after: `L15435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15435) · [Before (L15435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15435)

```diff
-             (0, mA.i)(AK.reached)
+             (0, Xo.j)(ow.reached)
```

#### 1396. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15438` → after: `L15438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15438) · [Before (L15438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15438)

```diff
-             iK("players")
+             xw("players")
```

#### 1397. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15442` → after: `L15442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15442) · [Before (L15442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15442)

```diff
-             aK
+             Kw
```

#### 1398. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15444` → after: `L15444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15444) · [Before (L15444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15444)

```diff
-             wK.join(", ")
+             dw.join(", ")
```

#### 1399. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15447` → after: `L15447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15447) · [Before (L15447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15447)

```diff
-             KK.hasMore ? ", \u2026" : ""
+             ww.hasMore ? ", \u2026" : ""
```

#### 1400. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15450` → after: `L15450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15450) · [Before (L15450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15450)

```diff
-             XK
+             vw
```

#### 1401. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15454` → after: `L15454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15454) · [Before (L15454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15454)

```diff
-             aK
+             Kw
```

#### 1402. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15457` → after: `L15457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15457) · [Before (L15457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15457)

```diff
-             iK("This line, first inside")
+             xw("This line, first inside")
```

#### 1403. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15460` → after: `L15460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15460) · [Before (L15460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15460)

```diff
-             iK("would log it")
+             xw("would log it")
```

#### 1404. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15463` → after: `L15463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15463) · [Before (L15463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15463)

```diff
-             iK("between minute")
+             xw("between minute")
```

#### 1405. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15466` → after: `L15466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15466) · [Before (L15466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15466)

```diff
-             KK.minute - 1
+             ww.minute - 1
```

#### 1406. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15469` → after: `L15469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15469) · [Before (L15469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15469)

```diff
-             iK("and")
+             xw("and")
```

#### 1407. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15472` → after: `L15472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15472) · [Before (L15472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15472)

```diff
-             KK.minute
+             ww.minute
```

#### 1408. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15476` → after: `L15476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15476) · [Before (L15476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15476)

```diff
-             iK("Minute")
+             xw("Minute")
```

#### 1409. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15479` → after: `L15479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15479) · [Before (L15479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15479)

```diff
-             KK.minute
+             ww.minute
```

#### 1410. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15483` → after: `L15483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15483) · [Before (L15483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15483)

```diff
-             KK.ended
+             ww.ended
```

#### 1411. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15486` → after: `L15486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15486) · [Before (L15486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15486)

```diff
-             iK("in 100 plays end")
+             xw("in 100 plays end")
```

#### 1412. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15489` → after: `L15489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15489) · [Before (L15489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15489)

```diff
-             pK
+             sw
```

#### 1413. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15491` → after: `L15491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15491) · [Before (L15491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15491)

```diff
-             iK("most games")
+             xw("most games")
```

#### 1414. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15493` → after: `L15493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15493) · [Before (L15493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15493)

```diff
-             KK.typicalEnded
+             ww.typicalEnded
```

#### 1415. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15496` → after: `L15496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15496) · [Before (L15496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15496)

```diff
-             KK.ended
+             ww.ended
```

#### 1416. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15499` → after: `L15499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15499) · [Before (L15499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15499)

```diff
-             iK("of every 100 sessions end")
+             xw("of every 100 sessions end")
```

#### 1417. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15502` → after: `L15502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15502) · [Before (L15502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15502)

```diff
-             pK
+             sw
```

#### 1418. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15505` → after: `L15505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15505) · [Before (L15505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15505)

```diff
-             iK("in a typical Bloxd game")
+             xw("in a typical Bloxd game")
```

#### 1419. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15507` → after: `L15507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15507) · [Before (L15507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15507)

```diff
-             KK.typicalEnded
+             ww.typicalEnded
```

#### 1420. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15510` → after: `L15510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15510) · [Before (L15510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15510)

```diff
-             iK("do")
+             xw("do")
```

#### 1421. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15514` → after: `L15514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15514) · [Before (L15514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15514)

```diff
-             iK("Only")
+             xw("Only")
```

#### 1422. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15517` → after: `L15517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15517) · [Before (L15517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15517)

```diff
-             (0, mA.i)(KK.fewPlayers)
+             (0, Xo.j)(ww.fewPlayers)
```

#### 1423. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15520` → after: `L15520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15520) · [Before (L15520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15520)

```diff
-             iK("players this week, so this is a hint.")
+             xw("players this week, so this is a hint.")
```

#### 1424. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15524` → after: `L15524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15524) · [Before (L15524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15524)

```diff
-             iK("Only")
+             xw("Only")
```

#### 1425. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15527` → after: `L15527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15527) · [Before (L15527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15527)

```diff
-             (0, mA.i)(KK.fewPlayers)
+             (0, Xo.j)(ww.fewPlayers)
```

#### 1426. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15530` → after: `L15530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15530) · [Before (L15530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15530)

```diff
-             iK("players this week, so this is a hint:")
+             xw("players this week, so this is a hint:")
```

#### 1427. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15534` → after: `L15534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15534) · [Before (L15534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15534)

```diff
-             XK
+             vw
```

#### 1428. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15537` → after: `L15537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15537) · [Before (L15537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15537)

```diff
-             aK
+             Kw
```

#### 1429. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15539` → after: `L15539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15539) · [Before (L15539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15539)

```diff
-           `,...AK]:[XK,...pK.parts]}}function Lu(KK,wK){var iK,pK;const aK=null!==(iK=null===(pK=KK.stats)||void 0===pK?void 0:pK.rankingWindow.uniquePlayers)&&void 0!==iK?iK:0;return KK.heatmaps.flatMap((iK=>iK.events.flatMap((pK=>{if(!(0,dW.n)(pK.eventType)||null!==(0,qr.i)(pK. … [truncated]
+           `,...ow]:[vw,...sw.parts]}}function Jn(ww,dw){var xw,sw;const Kw=null!==(xw=null===(sw=ww.stats)||void 0===sw?void 0:sw.rankingWindow.uniquePlayers)&&void 0!==xw?xw:0;return ww.heatmaps.flatMap((xw=>xw.events.flatMap((sw=>{if(!(0,rC.l)(sw.eventType)||null!==(0,EW.k)(sw. … [truncated]
```

#### 1430. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15541` → after: `L15541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15541) · [Before (L15541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15541)

```diff
-             pK.eventType
+             sw.eventType
```

#### 1431. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15543` → after: `L15543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15543) · [Before (L15543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15543)

```diff
-             pK.eventValue
+             sw.eventValue
```

#### 1432. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15545` → after: `L15545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15545) · [Before (L15545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15545)

```diff
-           `,selection:Xu(iK,pK),score:(VK.count/XK-mP)*aK}]}))))}function Hu(KK){var wK,iK;if((null!==(wK=null===(iK=KK.stats)||void 0===iK?void 0:iK.rankingWindow.uniquePlayers)&&void 0!==wK?wK:0)<fP)return[];const pK=Au(KK,Hs(KK),fP),aK=Vu(KK,fP);return[...null===pK?[]:[pK],... … [truncated]
+           `,selection:Sn(xw,sw),score:(Ow.count/vw-FM)*Kw}]}))))}function pn(ww){var dw,xw;if((null!==(dw=null===(xw=ww.stats)||void 0===xw?void 0:xw.rankingWindow.uniquePlayers)&&void 0!==dw?dw:0)<uM)return[];const sw=Wn(ww,pm(ww),uM),Kw=Cn(ww,uM);return[...null===sw?[]:[sw],... … [truncated]
```

#### 1433. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15547` → after: `L15547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15547) · [Before (L15547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15547)

```diff
-             wK[iK - 1]
+             dw[xw - 1]
```

#### 1434. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15550` → after: `L15550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15550) · [Before (L15550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15550)

```diff
-             KK
+             ww
```

#### 1435. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15552` → after: `L15552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15552) · [Before (L15552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15552)

```diff
-           `])).some((KK=>bu.test(KK)))&&!wK.some((KK=>Cu.test(KK)))}((0,gr.l)(KK.to))&&KK.players>=Nu&&KK.players>=KK.fromPlayers*hu));if(1!==aK.length)return null;const[AK]=aK;return{step:wK.from,fromPlayers:AK.fromPlayers,event:(0,gr.l)(AK.to),players:AK.players}}function Mu(KK … [truncated]
+           `])).some((ww=>an.test(ww)))&&!dw.some((ww=>An.test(ww)))}((0,fW.i)(ww.to))&&ww.players>=Un&&ww.players>=ww.fromPlayers*Tn));if(1!==Kw.length)return null;const[ow]=Kw;return{step:dw.from,fromPlayers:ow.fromPlayers,event:(0,fW.i)(ow.to),players:ow.players}}function qn(ww … [truncated]
```

#### 1436. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15554-L15555` → after: `L15554-L15555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15554-L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15554-L15555) · [Before (L15554-L15555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15554-L15555)

```diff
-             XK.params[aK]
-           })`;return mU(AK,XK.callback,XK.params[wK],iK,VK,pK)}}function Tu(KK){return wK=>{const iK=kU(wK,[]);return null!==iK&&KK.test(iK.code)?iK:null}}const Gu=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),Eu=new Set(["e … [truncated]
+             vw.params[Kw]
+           })`;return XH(ow,vw.callback,vw.params[dw],xw,Ow,sw)}}function Ln(ww){return dw=>{const xw=wb(dw,[]);return null!==xw&&ww.test(xw.code)?xw:null}}const gn=new Set(["finish","finished","win","won","done","complete","completed","escape","escaped","victory"]),wV=new Set(["e … [truncated]
```

#### 1437. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15557` → after: `L15557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15557) · [Before (L15557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15557)

```diff
-             wK("and")
+             dw("and")
```

#### 1438. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15559` → after: `L15559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15559) · [Before (L15559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15559)

```diff
-           `:", "],{code:iK}]))}const AY=3;const XY=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,VY=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,rY=3,QY=.15,WY=5,UY=.1,vY=3,sY=3,jY=2;function tY( … [truncated]
+           `:", "],{code:xw}]))}const CV=3;const HV=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,bV=/\b(?:finish|finished|win|won|complete|completed|escape|escaped|victory|done)\b/i,mV=3,DV=.15,YV=5,tV=.1,cV=3,MV=3,nV=2;function VV( … [truncated]
```

#### 1439. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15561` → after: `L15561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15561) · [Before (L15561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15561)

```diff
-             KK
+             ww
```

#### 1440. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15564` → after: `L15564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15564) · [Before (L15564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15564)

```diff
-             wK
+             dw
```

#### 1441. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15566` → after: `L15566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15566) · [Before (L15566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15566)

```diff
-           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function PY(KK,wK){return KK.filter((KK=>KK.fromPlayers>=Math.max(WY,wK*UY)&&1-KK.reached/KK.fromPlayers>QY)).sort(((KK,wK)=>KK.reached/KK.fromPlayers-wK.reached/wK.fromPlayers||wK.fromPlayers-wK.reached-(KK.fro … [truncated]
+           `.replace(/([a-z0-9])([A-Z])/g,"$1 $2").replace(/_/g," "))}function PV(ww,dw){return ww.filter((ww=>ww.fromPlayers>=Math.max(YV,dw*tV)&&1-ww.reached/ww.fromPlayers>DV)).sort(((ww,dw)=>ww.reached/ww.fromPlayers-dw.reached/dw.fromPlayers||dw.fromPlayers-dw.reached-(ww.fro … [truncated]
```

#### 1442. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15568` → after: `L15568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15568) · [Before (L15568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15568)

```diff
-             rK.from.split(" / ").slice(0, -1).join(" / ")
+             Ww.from.split(" / ").slice(0, -1).join(" / ")
```

#### 1443. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15570` → after: `L15570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15570) · [Before (L15570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15570)

```diff
-             KK.type
+             ww.type
```

#### 1444. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15572` → after: `L15572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15572) · [Before (L15572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15572)

```diff
-           `,pK=null!==(XK=AK.get(iK))&&void 0!==XK?XK:{steps:[],firstPlayers:0,lastFrom:rK.from,lastNumber:-1/0};pK.steps.push({from:RY(rK.from),to:RY(rK.to),fromPlayers:rK.fromPlayers,reached:rK.players,isEnd:!1}),pK.firstPlayers=Math.max(pK.firstPlayers,rK.fromPlayers),wK.to>pK … [truncated]
+           `,sw=null!==(vw=ow.get(xw))&&void 0!==vw?vw:{steps:[],firstPlayers:0,lastFrom:Ww.from,lastNumber:-1/0};sw.steps.push({from:IV(Ww.from),to:IV(Ww.to),fromPlayers:Ww.fromPlayers,reached:Ww.players,isEnd:!1}),sw.firstPlayers=Math.max(sw.firstPlayers,Ww.fromPlayers),dw.to>sw … [truncated]
```

#### 1445. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15574` → after: `L15574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15574) · [Before (L15574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15574)

```diff
-             wK.type
+             dw.type
```

#### 1446. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15577` → after: `L15577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15577) · [Before (L15577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15577)

```diff
-             wK.value
+             dw.value
```

#### 1447. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15579-L15580` → after: `L15579-L15580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15579-L15580) · [Before (L15579-L15580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15579-L15580)

```diff
-           `)})),iK=void 0===KK?rK.steps:[...rK.steps,{from:RY(KK.from),to:RY(KK.to),fromPlayers:KK.fromPlayers,reached:KK.players,isEnd:!0}];iK.length>=rY&&rK.firstPlayers>=wK&&(null===VK||rK.firstPlayers>VK.firstPlayers)&&(VK={steps:iK,firstPlayers:rK.firstPlayers})}return VK}(K … [truncated]
-             wK.toLocaleString("en-US")
+           `)})),xw=void 0===ww?Ww.steps:[...Ww.steps,{from:IV(ww.from),to:IV(ww.to),fromPlayers:ww.fromPlayers,reached:ww.players,isEnd:!0}];xw.length>=mV&&Ww.firstPlayers>=dw&&(null===Ow||Ww.firstPlayers>Ow.firstPlayers)&&(Ow={steps:xw,firstPlayers:Ww.firstPlayers})}return Ow}(w … [truncated]
+             dw.toLocaleString("en-US")
```

#### 1448. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15582` → after: `L15582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15582) · [Before (L15582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15582)

```diff
-             wK
+             dw
```

#### 1449. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15585` → after: `L15585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15585) · [Before (L15585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15585)

```diff
-             iK(KK.fromPlayers)
+             xw(ww.fromPlayers)
```

#### 1450. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15588-L15589` → after: `L15588-L15589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15588-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15588-L15589) · [Before (L15588-L15589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15588-L15589)

```diff
-             iK(KK.reached)
-           }( ? ![\\d] | [, .]\\ d)`);return(0,TA.e)(wK,pK,(0,TA.l)("\\d,.")).length>0}(KK,iK))).slice(0,"young"===pK?0:aj(pK)?jY:sY)}function hY(KK,wK,iK,pK){const aK=aj(iK),AK=wK[0]===KK.steps[0],XK=pK(AK?"Hardest steps":"Next hardest steps"),VK="week"===KK.since?pK("past week") … [truncated]
+             xw(ww.reached)
+           }( ? ![\\d] | [, .]\\ d)`);return(0,Bo.h)(dw,sw,(0,Bo.n)("\\d,.")).length>0}(ww,xw))).slice(0,"young"===sw?0:vD(sw)?nV:MV)}function iV(ww,dw,xw,sw){const Kw=vD(xw),ow=dw[0]===ww.steps[0],vw=sw(ow?"Hardest steps":"Next hardest steps"),Ow="week"===ww.since?sw("past week") … [truncated]
```

#### 1451. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15591` → after: `L15591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15591) · [Before (L15591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15591)

```diff
-             XK
+             vw
```

#### 1452. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15593` → after: `L15593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15593) · [Before (L15593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15593)

```diff
-             VK
+             Ow
```

#### 1453. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15596` → after: `L15596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15596) · [Before (L15596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15596)

```diff
-             pK("get to")
+             sw("get to")
```

#### 1454. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15599` → after: `L15599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15599) · [Before (L15599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15599)

```diff
-             wK.to
+             dw.to
```

#### 1455. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15603` → after: `L15603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15603) · [Before (L15603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15603)

```diff
-             KK.isFew ? `${(0,mA.i)(AK)} ${pK("of the")} ${(0,mA.i)(wK.fromPlayers)}` : `${XK=AK,VK=wK.fromPlayers,String(XK>0?Math.max(1,Math.round(XK/VK*100)):0)} ${pK("in 100")}`
+             ww.isFew ? `${(0,Xo.j)(ow)} ${sw("of the")} ${(0,Xo.j)(dw.fromPlayers)}` : `${vw=ow,Ow=dw.fromPlayers,String(vw>0?Math.max(1,Math.round(vw/Ow*100)):0)} ${sw("in 100")}`
```

#### 1456. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15606` → after: `L15606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15606) · [Before (L15606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15606)

```diff
-             pK("players who get to")
+             sw("players who get to")
```

#### 1457. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15609` → after: `L15609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15609) · [Before (L15609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15609)

```diff
-             wK.from
+             dw.from
```

#### 1458. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15612` → after: `L15612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15612) · [Before (L15612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15612)

```diff
-             pK("don't")
+             sw("don't")
```

#### 1459. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15615` → after: `L15615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15615) · [Before (L15615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15615)

```diff
-             aK
+             Kw
```

#### 1460. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15617` → after: `L15617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15617) · [Before (L15617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15617)

```diff
-           `,rK]}}var XK,VK;const QK=KK.isFew?(0,mA.i)(AK):`
+           `,Ww]}}var vw,Ow;const Sw=ww.isFew?(0,Xo.j)(ow):`
```

#### 1461. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15619` → after: `L15619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15619) · [Before (L15619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15619)

```diff
-             Math.round(AK / wK.fromPlayers * 100)
+             Math.round(ow / dw.fromPlayers * 100)
```

#### 1462. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15622` → after: `L15622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15622) · [Before (L15622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15622)

```diff
-             (0, mA.i)(wK.fromPlayers)
+             (0, Xo.j)(dw.fromPlayers)
```

#### 1463. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15625` → after: `L15625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15625) · [Before (L15625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15625)

```diff
-             (0, mA.i)(wK.reached)
+             (0, Xo.j)(dw.reached)
```

#### 1464. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15628` → after: `L15628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15628) · [Before (L15628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15628)

```diff
-             pK("players")
+             sw("players")
```

#### 1465. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15630` → after: `L15630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15630) · [Before (L15630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15630)

```diff
-               QK
+               Sw
```

#### 1466. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15633-L15634` → after: `L15633-L15634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15633-L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15633-L15634) · [Before (L15633-L15634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15633-L15634)

```diff
-               pK("get no further")
-             }) `,rK]}}))}}const NY=10,bY=.25,CY=.9,DY=20,JY=.15,MY=5,OY=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,dY=3,fY=3,eY=2,oY=5,FY=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
+               sw("get no further")
+             }) `,Ww]}}))}}const aV=10,AV=.25,jV=.9,hV=20,qV=.15,uV=5,rV=/\b(?:checkpoint|wave|island|zone|level|stage|round|floor|room|chapter|world|step|part)s?\b/i,lV=3,kV=3,QV=2,RV=5,zV=new Set(["player","players","other","start","started","middle","minutes","seconds","count", … [truncated]
```

#### 1467. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15636` → after: `L15636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15636) · [Before (L15636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15636)

```diff
-             KK.eventType
+             ww.eventType
```

#### 1468. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15639` → after: `L15639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15639) · [Before (L15639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15639)

```diff
-             iK
+             xw
```

#### 1469. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15641` → after: `L15641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15641) · [Before (L15641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15641)

```diff
-           `))})))return null;const wK=Object.fromEntries(KK.values.map((KK=>{let{value:wK,players:iK}=KK;return[wK,iK]}))),iK=jv({[KK.gameCategory]:{[KK.eventType]:wK}},MY)[0];if(void 0===iK)return null;const pK=iK.steps.filter((KK=>KK.from.players>=MY&&1-KK.share>JY)).sort(((KK, … [truncated]
+           `))})))return null;const dw=Object.fromEntries(ww.values.map((ww=>{let{value:dw,players:xw}=ww;return[dw,xw]}))),xw=Mb({[ww.gameCategory]:{[ww.eventType]:dw}},uV)[0];if(void 0===xw)return null;const sw=xw.steps.filter((ww=>ww.from.players>=uV&&1-ww.share>qV)).sort(((ww, … [truncated]
```

#### 1470. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15643` → after: `L15643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15643) · [Before (L15643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15643)

```diff
-             tK
+             Yw
```

#### 1471. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15645` → after: `L15645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15645) · [Before (L15645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15645)

```diff
-             RK
+             tw
```

#### 1472. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15647` → after: `L15647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15647) · [Before (L15647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15647)

```diff
-           `);var tK,RK;const cK="numbers"===WK.kind?"eventValues":"spot"===WK.kind?"heatmap":"playersPerEvent";return[{name:jK,eventType:wK.eventType,players:VK,names:yY(wK.eventType,wK.values.map((KK=>{let{value:wK}=KK;return wK}))),valueKeys:wK.values.flatMap((KK=>{let{value:wK … [truncated]
+           `);var Yw,tw;const Mw="numbers"===Cw.kind?"eventValues":"spot"===Cw.kind?"heatmap":"playersPerEvent";return[{name:Dw,eventType:dw.eventType,players:Ow,names:FV(dw.eventType,dw.values.map((ww=>{let{value:dw}=ww;return dw}))),valueKeys:dw.values.flatMap((ww=>{let{value:dw … [truncated]
```

#### 1473. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15649` → after: `L15649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15649) · [Before (L15649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15649)

```diff
-             (0, mA.C)(wK)
+             (0, Xo.E)(dw)
```

#### 1474. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15651` → after: `L15651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15651) · [Before (L15651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15651)

```diff
-           `;return KK.names.some((KK=>{const wK=(0,mA.C)(KK);return""!==wK&&(iK.includes(`
+           `;return ww.names.some((ww=>{const dw=(0,Xo.E)(ww);return""!==dw&&(xw.includes(`
```

#### 1475. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15653` → after: `L15653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15653) · [Before (L15653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15653)

```diff
-             wK
+             dw
```

#### 1476. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15657` → after: `L15657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15657) · [Before (L15657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15657)

```diff
-             wK
+             dw
```

#### 1477. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15661` → after: `L15661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15661) · [Before (L15661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15661)

```diff
-             wK
+             dw
```

#### 1478. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15663` → after: `L15663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15663) · [Before (L15663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15663)

```diff
-           es `))}))}function TY(KK,wK){const iK=KK.valueKeys.length<=wK.valueKeys.length?KK:wK,pK=new Set(iK===KK?wK.valueKeys:KK.valueKeys),aK=iK.valueKeys.filter((KK=>pK.has(KK))).length;return aK>0&&2*aK>=iK.valueKeys.length}function GY(KK,wK,iK){const pK="young"===wK,aK={stat … [truncated]
+           es `))}))}function LV(ww,dw){const xw=ww.valueKeys.length<=dw.valueKeys.length?ww:dw,sw=new Set(xw===ww?dw.valueKeys:ww.valueKeys),Kw=xw.valueKeys.filter((ww=>sw.has(ww))).length;return Kw>0&&2*Kw>=xw.valueKeys.length}function gV(ww,dw,xw){const sw="young"===dw,Kw={stat … [truncated]
```

#### 1479. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15665` → after: `L15665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15665) · [Before (L15665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15665)

```diff
-             EY(KK, pK, AK, iK)
+             wI(ww, sw, ow, xw)
```

#### 1480. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15669` → after: `L15669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15669) · [Before (L15669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15669)

```diff
-             (0, mA.i)(aK.players)
+             (0, Xo.j)(Kw.players)
```

#### 1481. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15672` → after: `L15672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15672) · [Before (L15672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15672)

```diff
-             pK("players so far")
+             sw("players so far")
```

#### 1482. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15676` → after: `L15676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15676) · [Before (L15676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15676)

```diff
-             (0, mA.i)(aK.players)
+             (0, Xo.j)(Kw.players)
```

#### 1483. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15679` → after: `L15679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15679) · [Before (L15679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15679)

```diff
-             pK("players sent it")
+             sw("players sent it")
```

#### 1484. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15682` → after: `L15682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15682) · [Before (L15682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15682)

```diff
-             iK
+             xw
```

#### 1485. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15686` → after: `L15686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15686) · [Before (L15686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15686)

```diff
-             aK
+             Kw
```

#### 1486. `bundles/bloxd.io/chunks/js/119.js` (Changed code · before: `L15688` → after: `L15688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050R15688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae...build/bloxd.io/damc28.c01b215b#diff-9d83c5e240eedc8fe4789275bbb24cc4832dc8318e96dd592575597f2fb77050) · [After (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/damc28.c01b215b/bundles/bloxd.io/chunks/js/119.js#L15688) · [Before (L15688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f30e95f484b2cc034ae6cf2dc1efcbd20c2f70ae/bundles/bloxd.io/chunks/js/119.js#L15688)

```diff
-             (0, mA.i)(AK)
+             (0, Xo.j)(ow)
```
