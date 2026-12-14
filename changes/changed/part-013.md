# Changed — Bundle Modifications Report (Part 013 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `13 / 98` (**377** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (2813 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 1974. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21476-L21492` → after: `L21881-L21897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21881-L21897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21881-L21897) · [Before (L21476-L21492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21476-L21492)

```diff
-                                 playsPerPlayer: Hx,
-                                 playsPerPlayerShares: Kx
-                               } = Ex.facts.periods;
-                               if (0 === Hx.size) return [];
-                               const rx = PI(xx);
-                               return (0, Wv.f)(xx, /(\d+(?:\.\d+)?)(%?)/g, Wv.r).flatMap((Ex => {
-                                 var vx, Bx, ox;
-                                 const fx = Number(Ex[1]),
-                                   cx = Ex.index + Ex[0].length;
-                                 if (!ZI(Ex.index, cx, rx)) return [];
-                                 const Tx = xx.slice(cx);
-                                 if ("%" === Ex[2]) {
-                                   const xx = Kx.has(fx) ? qI.exec(Tx) : null;
-                                   return null === xx ? [] : [{
-                                     start: cx,
-                                     end: cx + xx[0].length,
- ... (1 more removed lines; see GitHub link above)
+                                 playsPerPlayer: gp,
+                                 playsPerPlayerShares: Zp
+                               } = op.facts.periods;
+                               if (0 === gp.size) return [];
+                               const Tp = CW(pp);
+                               return (0, fz.f)(pp, /(\d+(?:\.\d+)?)(%?)/g, fz.o).flatMap((op => {
+                                 var zp, Op, Dp;
+                                 const ap = Number(op[1]),
+                                   Bp = op.index + op[0].length;
+                                 if (!iW(op.index, Bp, Tp)) return [];
+                                 const Ip = pp.slice(Bp);
+                                 if ("%" === op[2]) {
+                                   const pp = Zp.has(ap) ? mW.exec(Ip) : null;
+                                   return null === pp ? [] : [{
+                                     start: Bp,
+                                     end: Bp + pp[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 1975. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21496-L21502` → after: `L21901-L21907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21901-L21907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21901-L21907) · [Before (L21496-L21502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21496-L21502)

```diff
-                                 const px = 10 ** (null !== (vx = null === (Bx = Ex[1].split(".")[1]) || void 0 === Bx ? void 0 : Bx.length) && void 0 !== vx ? vx : 0);
-                                 if (![...Hx].some((xx => Math.round(xx * px) === Math.round(fx * px)))) return [];
-                                 const hx = XI.exec(Tx);
-                                 if (null !== hx) return [{
-                                   start: cx,
-                                   end: cx + hx[0].length,
-                                   text: `${hx[1]}plays`,
+                                 const lp = 10 ** (null !== (zp = null === (Op = op[1].split(".")[1]) || void 0 === Op ? void 0 : Op.length) && void 0 !== zp ? zp : 0);
+                                 if (![...gp].some((pp => Math.round(pp * lp) === Math.round(ap * lp)))) return [];
+                                 const bp = XW.exec(Ip);
+                                 if (null !== bp) return [{
+                                   start: Bp,
+                                   end: Bp + bp[0].length,
+                                   text: `${bp[1]}plays`,
```

#### 1976. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21505-L21507` → after: `L21910-L21912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21910-L21912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21910-L21912) · [Before (L21505-L21507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21505-L21507)

```diff
-                                 const Px = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Tx) ? FI.exec(xx.slice(0, Ex.index)) : null;
-                                 if (null === Px) return [];
-                                 const Zx = DI[Px[1].toLowerCase().replace(/\s+/g, " ")];
+                                 const jp = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Ip) ? nW.exec(pp.slice(0, op.index)) : null;
+                                 if (null === jp) return [];
+                                 const qp = MW[jp[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 1977. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21509-L21511` → after: `L21914-L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21914-L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21914-L21916) · [Before (L21509-L21511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21509-L21511)

```diff
-                                   start: Ex.index - Px[0].length,
-                                   end: Ex.index,
-                                   text: `${jI(Zx,Px[1])} ${null!==(ox=Px[2])&&void 0!==ox?ox:""}`,
+                                   start: op.index - jp[0].length,
+                                   end: op.index,
+                                   text: `${UW(qp,jp[1])} ${null!==(Dp=jp[2])&&void 0!==Dp?Dp:""}`,
```

#### 1978. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21517-L21520` → after: `L21922-L21925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21922-L21925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21922-L21925) · [Before (L21517-L21520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21517-L21520)

```diff
-                             function VI(xx, Ex) {
-                               const Hx = xx.split("\n");
-                               let Kx = !1;
-                               return Hx.map(((xx, rx) => gf.test(xx) ? (Kx = !Kx && Vf(Hx, rx, Hx.length), xx) : Kx ? xx : Ex(xx))).join("\n")
+                             function cW(pp, op) {
+                               const gp = pp.split("\n");
+                               let Zp = !1;
+                               return gp.map(((pp, Tp) => Xa.test(pp) ? (Zp = !Zp && ma(gp, Tp, gp.length), pp) : Zp ? pp : op(pp))).join("\n")
```

#### 1979. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21523-L21528` → after: `L21928-L21933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21928-L21933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21928-L21933) · [Before (L21523-L21528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21523-L21528)

```diff
-                             function II(xx, Ex, Hx) {
-                               const Kx = [],
-                                 rx = {
-                                   facts: Ex,
-                                   goodStages: Hx,
-                                   markdown: xx,
+                             function GW(pp, op, gp) {
+                               const Zp = [],
+                                 Tp = {
+                                   facts: op,
+                                   goodStages: gp,
+                                   markdown: pp,
```

#### 1980. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21532-L21543` → after: `L21937-L21948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21937-L21948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21937-L21948) · [Before (L21532-L21543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21532-L21543)

```diff
-                                 vx = VI(xx, (xx => gI.reduce(((xx, Ex) => function(xx, Ex, Hx) {
-                                   const Kx = PI(xx);
-                                   let rx = "",
-                                     vx = 0;
-                                   for (const Bx of [...Ex].sort(((xx, Ex) => xx.start - Ex.start))) {
-                                     if (Bx.start < vx || !ZI(Bx.start, Bx.end, Kx)) continue;
-                                     const Ex = xx.slice(Bx.start, Bx.end);
-                                     Ex !== Bx.text && (Hx.push({
-                                       kind: Bx.kind,
-                                       from: Ex.trim(),
-                                       to: Bx.text.trim()
-                                     }), rx += xx.slice(vx, Bx.start) + Bx.text, vx = Bx.end)
+                                 zp = cW(pp, (pp => WW.reduce(((pp, op) => function(pp, op, gp) {
+                                   const Zp = CW(pp);
+                                   let Tp = "",
+                                     zp = 0;
+                                   for (const Op of [...op].sort(((pp, op) => pp.start - op.start))) {
+                                     if (Op.start < zp || !iW(Op.start, Op.end, Zp)) continue;
+                                     const op = pp.slice(Op.start, Op.end);
+                                     op !== Op.text && (gp.push({
+                                       kind: Op.kind,
+                                       from: op.trim(),
+                                       to: Op.text.trim()
+                                     }), Tp += pp.slice(zp, Op.start) + Op.text, zp = Op.end)
```

#### 1981. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21545-L21546` → after: `L21950-L21951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21950-L21951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21950-L21951) · [Before (L21545-L21546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21545-L21546)

```diff
-                                   return rx + xx.slice(vx)
-                                 }(xx, Ex(xx, rx), Kx)), xx)));
+                                   return Tp + pp.slice(zp)
+                                 }(pp, op(pp, Tp), Zp)), pp)));
```

#### 1982. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21548-L21564` → after: `L21953-L21969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21953-L21969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21953-L21969) · [Before (L21548-L21564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21548-L21564)

```diff
-                                 markdown: vx,
-                                 repairs: Kx
-                               }
-                             }
-                             const lI = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-                               yI = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
-                             function UI(xx, Ex) {
-                               const Hx = [];
-                               return VI(xx, (xx => {
-                                 const Kx = xx.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-                                 for (const rx of dd(Kx, Ex)) {
-                                   const xx = Kx.slice(rx.index + rx.raw.length, rx.index + rx.raw.length + 40),
-                                     Ex = rx.raw.endsWith("%") && !yI.test(xx);
-                                   Hx.push({
-                                     isChecked: rx.isChecked,
- ... (1 more removed lines; see GitHub link above)
+                                 markdown: zp,
+                                 repairs: Zp
+                               }
+                             }
+                             const wW = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+                               PW = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+                             function HW(pp, op) {
+                               const gp = [];
+                               return cW(pp, (pp => {
+                                 const Zp = pp.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+                                 for (const Tp of rr(Zp, op)) {
+                                   const pp = Zp.slice(Tp.index + Tp.raw.length, Tp.index + Tp.raw.length + 40),
+                                     op = Tp.raw.endsWith("%") && !PW.test(pp);
+                                   gp.push({
+                                     isChecked: Tp.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 1983. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21567-L21593` → after: `L21972-L21998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R21972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L21972-L21998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L21972-L21998) · [Before (L21567-L21593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21567-L21593)

```diff
-                                 return xx
-                               })), Hx
-                             }
-                             const kI = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
-                               MI = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
- 
-                             function JI(xx) {
-                               const Ex = kI.exec(xx);
-                               if (null === Ex) return null;
-                               const Hx = xx.slice(Ex[0].length);
-                               return `${Ex[1]}${Hx.charAt(0).toUpperCase()}${Hx.slice(1)}`
-                             }
- 
-                             function eI(xx) {
-                               let Ex = 0;
-                               const Hx = [],
- ... (11 more removed lines; see GitHub link above)
+                                 return pp
+                               })), gp
+                             }
+                             const uW = /^(\s*(?:[-*+]\s+|\d+[.)]\s+)?)(?:(?:\*\*|__)try next\s*:\s*(?:\*\*|__)|(?:\*\*|__)try next(?:\*\*|__)\s*:|try next\s*:)[ \t]*(?=\S)/i,
+                               YW = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}(?:\s|$)|```)/;
+ 
+                             function xW(pp) {
+                               const op = uW.exec(pp);
+                               if (null === op) return null;
+                               const gp = pp.slice(op[0].length);
+                               return `${op[1]}${gp.charAt(0).toUpperCase()}${gp.slice(1)}`
+                             }
+ 
+                             function QW(pp) {
+                               let op = 0;
+                               const gp = [],
+ ... (11 more added lines; see GitHub link above)
```

#### 1984. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21596-L21602` → after: `L22001-L22007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22001-L22007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22001-L22007) · [Before (L21596-L21602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21596-L21602)

```diff
-                                     }(xx.markdown),
-                                     rx = [];
-                                   for (let vx = 0; vx < Kx.length; vx++) {
-                                     const Bx = Kx[vx],
-                                       ox = Bx.isCode ? null : JI(Bx.text);
-                                     if (null === ox) rx.push(Bx.text);
-                                     else if ("tryNext" === xx.key) rx.push(ox), Ex++;
+                                     }(pp.markdown),
+                                     Tp = [];
+                                   for (let zp = 0; zp < Zp.length; zp++) {
+                                     const Op = Zp[zp],
+                                       Dp = Op.isCode ? null : xW(Op.text);
+                                     if (null === Dp) Tp.push(Op.text);
+                                     else if ("tryNext" === pp.key) Tp.push(Dp), op++;
```

#### 1985. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21604-L21606` → after: `L22009-L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22009-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22009-L22011) · [Before (L21604-L21606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21604-L21606)

```diff
-                                       const xx = [ox.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
-                                       for (; vx + 1 < Kx.length && "" !== Kx[vx + 1].text.trim() && !MI.test(Kx[vx + 1].text);) vx++, xx.push(Kx[vx].text.trim());
-                                       Hx.push(`- ${xx.join(" ")}`), Ex++
+                                       const pp = [Dp.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "").trim()];
+                                       for (; zp + 1 < Zp.length && "" !== Zp[zp + 1].text.trim() && !YW.test(Zp[zp + 1].text);) zp++, pp.push(Zp[zp].text.trim());
+                                       gp.push(`- ${pp.join(" ")}`), op++
```

#### 1986. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21610-L21611` → after: `L22015-L22016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22015-L22016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22015-L22016) · [Before (L21610-L21611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21610-L21611)

```diff
-                                     ...xx,
-                                     markdown: rx.join("\n").trim()
+                                     ...pp,
+                                     markdown: Tp.join("\n").trim()
```

#### 1987. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21614-L21617` → after: `L22019-L22022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22019-L22022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22019-L22022) · [Before (L21614-L21617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21614-L21617)

```diff
-                               if (0 === Hx.length) return {
-                                 layout: 0 === Ex ? xx : {
-                                   ...xx,
-                                   sections: Kx
+                               if (0 === gp.length) return {
+                                 layout: 0 === op ? pp : {
+                                   ...pp,
+                                   sections: Zp
```

#### 1988. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21620` → after: `L22025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22025) · [Before (L21620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21620)

```diff
-                                 unlabelled: Ex
+                                 unlabelled: op
```

#### 1989. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21622-L21628` → after: `L22027-L22033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22027-L22033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22027-L22033) · [Before (L21622-L21628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21622-L21628)

```diff
-                               const rx = Kx.findIndex((xx => "tryNext" === xx.key));
-                               if (-1 !== rx) {
-                                 const xx = Kx[rx],
-                                   Ex = /^\s*[-*+]\s/.test(xx.markdown) || "" === xx.markdown ? "\n" : "\n\n";
-                                 Kx[rx] = {
-                                   ...xx,
-                                   markdown: `${Hx.join("\n")}${Ex}${xx.markdown}`.trim()
+                               const Tp = Zp.findIndex((pp => "tryNext" === pp.key));
+                               if (-1 !== Tp) {
+                                 const pp = Zp[Tp],
+                                   op = /^\s*[-*+]\s/.test(pp.markdown) || "" === pp.markdown ? "\n" : "\n\n";
+                                 Zp[Tp] = {
+                                   ...pp,
+                                   markdown: `${gp.join("\n")}${op}${pp.markdown}`.trim()
```

#### 1990. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21631-L21632` → after: `L22036-L22037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22036-L22037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22036-L22037) · [Before (L21631-L21632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21631-L21632)

```diff
-                                 const xx = Kx.findIndex((xx => "fixFirst" === xx.key));
-                                 Kx.splice(xx + 1, 0, {
+                                 const pp = Zp.findIndex((pp => "fixFirst" === pp.key));
+                                 Zp.splice(pp + 1, 0, {
```

#### 1991. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21634-L21635` → after: `L22039-L22040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22039-L22040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22039-L22040) · [Before (L21634-L21635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21634-L21635)

```diff
-                                   heading: wf("tryNext", !1),
-                                   markdown: Hx.join("\n")
+                                   heading: Ja("tryNext", !1),
+                                   markdown: gp.join("\n")
```

#### 1992. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21640-L21641` → after: `L22045-L22046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22045-L22046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22045-L22046) · [Before (L21640-L21641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21640-L21641)

```diff
-                                   ...xx,
-                                   sections: Kx.filter((xx => "" !== xx.markdown))
+                                   ...pp,
+                                   sections: Zp.filter((pp => "" !== pp.markdown))
```

#### 1993. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21643-L21644` → after: `L22048-L22049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22048-L22049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22048-L22049) · [Before (L21643-L21644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21643-L21644)

```diff
-                                 moved: Hx.length,
-                                 unlabelled: Ex
+                                 moved: gp.length,
+                                 unlabelled: op
```

#### 1994. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21647-L21648` → after: `L22052-L22053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22052-L22053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22052-L22053) · [Before (L21647-L21648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21647-L21648)

```diff
-                             const mI = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
-                               LI = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
+                             const EW = /^(?:add|create|log|track|record|register|send|fire)\s+(?:a\s+|an\s+|the\s+)?(?:new\s+|custom\s+|separate\s+|simple\s+|analytics\s+)*(?:(?:log|event|analytics event|custom event)s?\s+(?:called\s+|named\s+|for\s+|of\s+)?)?/i,
+                               hW = /^(?:`([^`\n]{1,80})`|"([^"\n]{1,80})"|\u201c([^\u201d\n]{1,80})\u201d)/,
```

#### 1995. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21682` → after: `L22087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22087) · [Before (L21682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21682)

```diff
-                                       if (!Hx.startsWith(`${Ex}: `)) continue;
+                                       if (!gp.startsWith(`${op}: `)) continue;
```

#### 1996. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21691` → after: `L22096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22096) · [Before (L21691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21691)

```diff
-                                   }(null !== (rx = null !== (vx = Bx[1]) && void 0 !== vx ? vx : Bx[2]) && void 0 !== rx ? rx : Bx[3], Ex) : null;
+                                   }(null !== (Tp = null !== (zp = Op[1]) && void 0 !== zp ? zp : Op[2]) && void 0 !== Tp ? Tp : Op[3], op) : null;
```

#### 1997. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21696` → after: `L22101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22101) · [Before (L21696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21696)

```diff
-                                         return xx.isLiteralType && (Kx === Ex || Kx.startsWith(`${Ex}: `))
+                                         return pp.isLiteralType && (Zp === op || Zp.startsWith(`${op}: `))
```

#### 1998. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21699-L21700` → after: `L22104-L22105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22104-L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22104-L22105) · [Before (L21699-L21700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21699-L21700)

```diff
-                                     const vx = (0, Wv.f)(Ex, zI, (0, Wv.n)("\\w$")).map((xx => xx[1]));
-                                     return vx.length > 0 && !vx.some((xx => rx.some((Ex => new RegExp(`(?:^|[^\\w$])${Cv(xx)}(?![\\w$])`).test(Ex.where)))))
+                                     const zp = (0, fz.f)(op, KW, (0, fz.h)("\\w$")).map((pp => pp[1]));
+                                     return zp.length > 0 && !zp.some((pp => Tp.some((op => new RegExp(`(?:^|[^\\w$])${oO(pp)}(?![\\w$])`).test(op.where)))))
```

#### 1999. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21706-L21707` → after: `L22111-L22112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22111-L22112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22111-L22112) · [Before (L21706-L21707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21706-L21707)

```diff
-                                 const xx = (null !== (ox = null !== (fx = null !== (cx = Bx[1]) && void 0 !== cx ? cx : Bx[2]) && void 0 !== fx ? fx : Bx[3]) && void 0 !== ox ? ox : Bx[4]).trim(),
-                                   Hx = (null !== (Tx = Ex.calls) && void 0 !== Tx ? Tx : []).find((Ex => {
+                                 const pp = (null !== (Dp = null !== (ap = null !== (Bp = Op[1]) && void 0 !== Bp ? Bp : Op[2]) && void 0 !== ap ? ap : Op[3]) && void 0 !== Dp ? Dp : Op[4]).trim(),
+                                   gp = (null !== (Ip = op.calls) && void 0 !== Ip ? Ip : []).find((op => {
```

#### 2000. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21709` → after: `L22114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22114) · [Before (L21709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21709)

```diff
-                                     return "giveItem" === Ex.name && "onPlayerJoin" === Ex.where.split(" > ")[0] && El(null !== (Hx = Ex.strings[0]) && void 0 !== Hx ? Hx : "") === El(xx)
+                                     return "giveItem" === op.name && "onPlayerJoin" === op.where.split(" > ")[0] && Zc(null !== (gp = op.strings[0]) && void 0 !== gp ? gp : "") === Zc(pp)
```

#### 2001. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21743` → after: `L22148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22148) · [Before (L21743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21743)

```diff
-                                     const Ex = Kx.indexOf(`\`${xx}\``);
+                                     const op = Zp.indexOf(`\`${pp}\``);
```

#### 2002. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21746` → after: `L22151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22151) · [Before (L21746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21746)

```diff
-                                   const Ex = (0, Wv.f)(Kx, new RegExp(`${Nv(xx)}(?![\\w$])`), Wv.p)[0];
+                                   const op = (0, fz.f)(Zp, new RegExp(`${pO(pp)}(?![\\w$])`), fz.l)[0];
```

#### 2003. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21805` → after: `L22210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22210) · [Before (L21805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21805)

```diff
-                                 return (null !== (Ex = xx.messages) && void 0 !== Ex ? Ex : []).some((xx => {
+                                 return (null !== (op = pp.messages) && void 0 !== op ? op : []).some((pp => {
```

#### 2004. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21835-L21836` → after: `L22240-L22241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22240-L22241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22240-L22241) · [Before (L21835-L21836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21835-L21836)

```diff
-                               Rl = new RegExp(String.raw`\b(${al})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
-                               tl = new RegExp(String.raw`\b(${al})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
+                               Fc = new RegExp(String.raw`\b(${Rc})(the\s+next\s+\p{L}+)(?=\s*[!.,?;]|\s*$|\s+(?:before|and|for|so|now|fast|quickly)\b)`, "iu"),
+                               Ac = new RegExp(String.raw`\b(${Rc})(the\s+\p{L}+(?:\s+\p{L}+)?)(?=\s*[!.?]|\s*$)`, "iu"),
```

#### 2005. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21846` → after: `L22251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22251) · [Before (L21846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21846)

```diff
-                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Hx}(?![\\p{L}\\p{N}])`, "u").test(function(xx) {
+                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${gp}(?![\\p{L}\\p{N}])`, "u").test(function(pp) {
```

#### 2006. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21854` → after: `L22259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22259) · [Before (L21854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21854)

```diff
-                               for (let rx = Ex.start + 1; rx < Ex.end; rx++) gf.test(xx[rx]) ? Kx = !Kx : Kx && Hx.push(rx);
+                               for (let Tp = op.start + 1; Tp < op.end; Tp++) Xa.test(pp[Tp]) ? Zp = !Zp : Zp && gp.push(Tp);
```

#### 2007. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21865` → after: `L22270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22270) · [Before (L21865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21865)

```diff
-                                     return void 0 === ox || nl(Hx, `${rx} Potion`) ? xx : `api.applyEffect(${Ex}, ${Kx}${ox}${Kx}, ${Zl}, { inbuiltLevel: ${vx&&Yl.has(Bx)?2:1} })`
+                                     return void 0 === Dp || Lc(gp, `${Tp} Potion`) ? pp : `api.applyEffect(${op}, ${Zp}${Dp}${Zp}, ${ic}, { inbuiltLevel: ${zp&&rc.has(Op)?2:1} })`
```

#### 2008. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21875` → after: `L22280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22280) · [Before (L21875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21875)

```diff
-                                 for (let Kx = Ex.start + 1; Kx < Ex.end; Kx++) Hx.has(Kx) || gf.test(xx[Kx]) || (xx[Kx] = xx[Kx].replace(dl, ((xx, Ex, Hx, Kx) => void 0 === Ex ? Kx : `${Ex[0]}${Hx}${Kx}`)))
+                                 for (let Zp = op.start + 1; Zp < op.end; Zp++) gp.has(Zp) || Xa.test(pp[Zp]) || (pp[Zp] = pp[Zp].replace(Vc, ((pp, op, gp, Zp) => void 0 === op ? Zp : `${op[0]}${gp}${Zp}`)))
```

#### 2009. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21898` → after: `L22303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22303) · [Before (L21898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21898)

```diff
-                                     fx = null !== Bx && void 0 !== Bx ? Bx : ox;
+                                     ap = null !== Op && void 0 !== Op ? Op : Dp;
```

#### 2010. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21902-L21904` → after: `L22307-L22309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22307-L22309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22307-L22309) · [Before (L21902-L21904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21902-L21904)

```diff
-                                   if (!(null !== Bx ? !nl(Kx, cx.replace(/^the\s+/i, "")) : !bl.test(px) && !nl(Kx, px) && !nl(`${Hx.from}\n${Hx.to}`, px))) return xx;
-                                   const hx = `${vx.slice(0,fx.index)}${fx[1]}${rx}${vx.slice(fx.index+fx[0].length)}`;
-                                   return hx.includes(Ex) ? xx : (Tx.set(vx, hx), `${Ex}${hx}${Ex}`)
+                                   if (!(null !== Op ? !Lc(Zp, Bp.replace(/^the\s+/i, "")) : !sc.test(lp) && !Lc(Zp, lp) && !Lc(`${gp.from}\n${gp.to}`, lp))) return pp;
+                                   const bp = `${zp.slice(0,ap.index)}${ap[1]}${Tp}${zp.slice(ap.index+ap[0].length)}`;
+                                   return bp.includes(op) ? pp : (Ip.set(zp, bp), `${op}${bp}${op}`)
```

#### 2011. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21915` → after: `L22320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22320) · [Before (L21915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21915)

```diff
-                                   for (const [Ex, Hx] of Tx) xx[hx] = xx[hx].split(`"${Ex}"`).join(`"${Hx}"`);
+                                   for (const [op, gp] of Ip) pp[bp] = pp[bp].split(`"${op}"`).join(`"${gp}"`);
```

#### 2012. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21923` → after: `L22328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22328) · [Before (L21923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21923)

```diff
-                                 const Hx = `${Nv(xx)}(?![\\w$])`,
+                                 const gp = `${pO(pp)}(?![\\w$])`,
```

#### 2013. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21925` → after: `L22330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22330) · [Before (L21925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21925)

```diff
-                                 return [new RegExp(`\\bsetTimeout\\s*\\(${Kx}${Hx}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${Kx}${Hx}`), new RegExp(`(?:^|[^\\w$.])${Hx}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|n … [truncated]
+                                 return [new RegExp(`\\bsetTimeout\\s*\\(${Zp}${gp}`), new RegExp(`\\b(?:Date\\.now\\(\\)|now|currentTime)\\s*\\+${Zp}${gp}`), new RegExp(`(?:^|[^\\w$.])${gp}[^;]*\\+\\s*(?:Date\\.now\\(\\)|now|currentTime)\\b`), new RegExp(`\\b(?:Date\\.now\\(\\)|n … [truncated]
```

#### 2014. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21943-L21944` → after: `L22348-L22349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22348-L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22348-L22349) · [Before (L21943-L21944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21943-L21944)

```diff
-                                 px = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(cx) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(cx) && Tx.some((xx => new RegExp(`\\b${xx}`, "i").test(cx)));
-                               return "" !== ox.trim() && px && (vx = `${vx} ${cx}`, Bx = rx + fx), {
+                                 lp = /^\s*[*_]*(?:this|that|it|doing this)\b/i.test(Bp) || /\b(?:longer|shorter|more|extra|bigger|slower)\b/i.test(Bp) && Ip.some((pp => new RegExp(`\\b${pp}`, "i").test(Bp)));
+                               return "" !== Dp.trim() && lp && (zp = `${zp} ${Bp}`, Op = Tp + ap), {
```

#### 2015. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21955` → after: `L22360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22360) · [Before (L21955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21955)

```diff
-                                 const Bx = null !== (rx = null === (vx = Hx[Kx + 1]) || void 0 === vx ? void 0 : vx.start) && void 0 !== rx ? rx : xx.length,
+                                 const Op = null !== (Tp = null === (zp = gp[Zp + 1]) || void 0 === zp ? void 0 : zp.start) && void 0 !== Tp ? Tp : pp.length,
```

#### 2016. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21979-L21980` → after: `L22384-L22385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22384-L22385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22384-L22385) · [Before (L21979-L21980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21979-L21980)

```diff
-                               const Ex = `\`${xx.event}\``;
-                               return xx.clusterShare >= 90 ? `where your ${Ex} events happen` : xx.clusterShare >= 50 ? `where most of your ${Ex} events happen` : `where the most ${Ex} events happen`
+                               const op = `\`${pp.event}\``;
+                               return pp.clusterShare >= 90 ? `where your ${op} events happen` : pp.clusterShare >= 50 ? `where most of your ${op} events happen` : `where the most ${op} events happen`
```

#### 2017. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21989-L21990` → after: `L22394-L22395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22394-L22395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22394-L22395) · [Before (L21989-L21990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21989-L21990)

```diff
-                               const Bx = (null !== (Kx = null === (rx = xx.match(/`/g)) || void 0 === rx ? void 0 : rx.length) && void 0 !== Kx ? Kx : 0) % 2 === 1,
-                                 ox = !ml.test(xx) || /\/\/|\/\*/.test(xx) || Bx ? null : null !== (vx = (0, Wv.f)(xx, el, (0, Wv.n)("\\w."))[0]) && void 0 !== vx ? vx : null;
+                               const Op = (null !== (Zp = null === (Tp = pp.match(/`/g)) || void 0 === Tp ? void 0 : Tp.length) && void 0 !== Zp ? Zp : 0) % 2 === 1,
+                                 Dp = !Ec.test(pp) || /\/\/|\/\*/.test(pp) || Op ? null : null !== (zp = (0, fz.f)(pp, Qc, (0, fz.h)("\\w."))[0]) && void 0 !== zp ? zp : null;
```

#### 2018. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L21998` → after: `L22403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22403) · [Before (L21998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L21998)

```diff
-                                   return 1 !== Kx.length ? null : `your ${"spawn"===Kx[0].place?"spawn point":"lobby"} from ${Kx[0].from}`
+                                   return 1 !== Zp.length ? null : `your ${"spawn"===Zp[0].place?"spawn point":"lobby"} from ${Zp[0].from}`
```

#### 2019. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22000` → after: `L22405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22405) · [Before (L22000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22000)

```diff
-                               return null === cx ? xx : (Hx.add(fx), `${xx.trimEnd()} // ${cx}`)
+                               return null === Bp ? pp : (gp.add(ap), `${pp.trimEnd()} // ${Bp}`)
```

#### 2020. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22004-L22005` → after: `L22409-L22410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22409-L22410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22409-L22410) · [Before (L22004-L22005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22004-L22005)

```diff
-                               const [Hx, Kx] = xx.event.split(": "), rx = oB(Hx).every((xx => "death" === kG(xx))) ? void 0 === Kx || "" === Kx ? "deaths" : "fall" === kG(Kx) ? "falls" : `${Kx} deaths` : `\`${xx.event}\` events`;
-                               return Ex || "" === xx.category ? rx : `${rx} in ${xx.category}`
+                               const [gp, Zp] = pp.event.split(": "), Tp = IO(gp).every((pp => "death" === Pd(pp))) ? void 0 === Zp || "" === Zp ? "deaths" : "fall" === Pd(Zp) ? "falls" : `${Zp} deaths` : `\`${pp.event}\` events`;
+                               return op || "" === pp.category ? Tp : `${Tp} in ${pp.category}`
```

#### 2021. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22032` → after: `L22437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22437) · [Before (L22032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22032)

```diff
-                                 const Bx = xx.markdown.split("\n").map((xx => gf.test(xx) ? (Hx = !Hx, xx) : Hx ? Cl(xx, Ex, Kx) : /^\s*#/.test(xx) ? xx : function(xx, Ex, Hx) {
+                                 const Op = pp.markdown.split("\n").map((pp => Xa.test(pp) ? (gp = !gp, pp) : gp ? pG(pp, op, Zp) : /^\s*#/.test(pp) ? pp : function(pp, op, gp) {
```

#### 2022. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22044` → after: `L22449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22449) · [Before (L22044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22044)

```diff
-                                           ox = !/[\w$]/.test(null !== (Hx = xx[vx]) && void 0 !== Hx ? Hx : "") && !(/^[\w$]/.test(Ex) && /[\w$]/.test(null !== (Kx = xx[rx - 1]) && void 0 !== Kx ? Kx : "")),
+                                           Dp = !/[\w$]/.test(null !== (gp = pp[zp]) && void 0 !== gp ? gp : "") && !(/^[\w$]/.test(op) && /[\w$]/.test(null !== (Zp = pp[Tp - 1]) && void 0 !== Zp ? Zp : "")),
```

#### 2023. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22059` → after: `L22464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22464) · [Before (L22059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22059)

```diff
-                                       text: ` (${fx.note})`
+                                       text: ` (${ap.note})`
```

#### 2024. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22079` → after: `L22484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22484) · [Before (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22079)

```diff
-                                         text: ` (the spot with the most ${sl(px,Hx.isOneCategory)})`
+                                         text: ` (the spot with the most ${oG(lp,gp.isOneCategory)})`
```

#### 2025. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22091` → after: `L22496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22496) · [Before (L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22091)

```diff
-                                 return vx ||= Bx !== xx.markdown, Bx === xx.markdown ? xx : {
+                                 return zp ||= Op !== pp.markdown, Op === pp.markdown ? pp : {
```

#### 2026. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22105-L22106` → after: `L22510-L22511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22510-L22511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22510-L22511) · [Before (L22105-L22106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22105-L22106)

```diff
-                               By = new RegExp(String.raw`^\s*,?\s*${vy}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
-                               oy = new RegExp(String.raw`\b${vy}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
+                               aG = new RegExp(String.raw`^\s*,?\s*${DG}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "i"),
+                               BG = new RegExp(String.raw`\b${DG}\s+(?:the\s+|your\s+|their\s+)([a-z]+)(?:\s+(?:area|zone))?\s*(?:,\s*|\(\s*|\bat\s+|\baround\s+)$`, "i"),
```

#### 2027. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22109-L22110` → after: `L22514-L22515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22514-L22515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22514-L22515) · [Before (L22109-L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22109-L22110)

```diff
-                               Ty = new RegExp(String.raw`${cy}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
-                               py = new RegExp(String.raw`${cy}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
+                               bG = new RegExp(String.raw`${lG}(?:the\s+(?:area|spot|place)\s+(?:at|near|around)\s+)?\(?$`, "i"),
+                               jG = new RegExp(String.raw`${lG}(?:the\s+|your\s+)?(?!(?:nearest|closest)\b)([A-Za-z]+)(?:\s+(?:area|zone|spot|field|pen|patch))?\b`, "gi"),
```

#### 2028. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22115-L22116` → after: `L22520-L22521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22520-L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22520-L22521) · [Before (L22115-L22116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22115-L22116)

```diff
-                                 [new RegExp(String.raw`(${Py})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
-                                 [new RegExp(String.raw`(${Py}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
+                                 [new RegExp(String.raw`(${CG})(?:[Pp]lace\s+)?P\d+\s*\((\**x\s*[:=]?\s*-?\d[^()\n]*?\bz\s*[:=]?\s*-?\d+(?:\s*(?:to|-)\s*-?\d+)?\**)\)`, "g"), "$1$2"],
+                                 [new RegExp(String.raw`(${CG}|\()(?:[Pp]lace\s+)?P\d+,\s*(?=\**x\s*[:=]?\s*-?\d[^\n]{0,24}?\bz\s*[:=]?\s*-?\d)`, "g"), "$1"]
```

#### 2029. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22133` → after: `L22538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22538) · [Before (L22133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22133)

```diff
-                               if (1 !== new Set(rx.map((xx => `${xx.category}\n${Yy(xx.event)}`))).size) return null;
+                               if (1 !== new Set(Tp.map((pp => `${pp.category}\n${rG(pp.event)}`))).size) return null;
```

#### 2030. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22148-L22149` → after: `L22553-L22554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22553-L22554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22553-L22554) · [Before (L22148-L22149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22148-L22149)

```diff
-                                       Hx = `${xx.x},${xx.z}`,
-                                       Tx = null !== (vx = Kx.get(Hx)) && void 0 !== vx ? vx : {
+                                       gp = `${pp.x},${pp.z}`,
+                                       Ip = null !== (zp = Zp.get(gp)) && void 0 !== zp ? zp : {
```

#### 2031. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22155` → after: `L22560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22560) · [Before (L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22155)

```diff
-                                         y: null !== (Bx = xx.y) && void 0 !== Bx ? Bx : 0,
+                                         y: null !== (Op = pp.y) && void 0 !== Op ? Op : 0,
```

#### 2032. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22159` → after: `L22564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22564) · [Before (L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22159)

```diff
-                                     if (Tx.count += Ex, Tx.sumX += (null !== (ox = xx.centreX) && void 0 !== ox ? ox : xx.x + rx) * Ex, Tx.sumZ += (null !== (fx = xx.centreZ) && void 0 !== fx ? fx : xx.z + rx) * Ex, Ex > Tx.yCount) Tx.y = null !== (cx = xx.y) && void 0 !== cx ? c … [truncated]
+                                     if (Ip.count += op, Ip.sumX += (null !== (Dp = pp.centreX) && void 0 !== Dp ? Dp : pp.x + Tp) * op, Ip.sumZ += (null !== (ap = pp.centreZ) && void 0 !== ap ? ap : pp.z + Tp) * op, op > Ip.yCount) Ip.y = null !== (Bp = pp.y) && void 0 !== Bp ? B … [truncated]
```

#### 2033. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22199` → after: `L22604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22604) · [Before (L22199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22199)

```diff
-                                 return Ex ? Hu(xx) : `x ${Math.round(xx.centreX)}, z ${Math.round(xx.centreZ)}`
+                                 return op ? gV(pp) : `x ${Math.round(pp.centreX)}, z ${Math.round(pp.centreZ)}`
```

#### 2034. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22204` → after: `L22609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22609) · [Before (L22204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22204)

```diff
-                                 return Ex === Hx ? `${Ex}` : `${Ex} to ${Hx}`
+                                 return op === gp ? `${op}` : `${op} to ${gp}`
```

#### 2035. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22206` → after: `L22611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22611) · [Before (L22206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22206)

```diff
-                               return `x ${Kx(Hx.map((xx=>Math.round(xx.centreX))))}, z ${Kx(Hx.map((xx=>Math.round(xx.centreZ))))}`
+                               return `x ${Zp(gp.map((pp=>Math.round(pp.centreX))))}, z ${Zp(gp.map((pp=>Math.round(pp.centreZ))))}`
```

#### 2036. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22215` → after: `L22620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22620) · [Before (L22215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22215)

```diff
-                               }, vx = Ex.reduce(((xx, Ex) => rx(Ex) < rx(xx) ? Ex : xx));
+                               }, zp = op.reduce(((pp, op) => Tp(op) < Tp(pp) ? op : pp));
```

#### 2037. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22227` → after: `L22632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22632) · [Before (L22227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22227)

```diff
-                                   for (const Kx of Ex) null !== Kx.event && Kx.words.includes(xx) && Hx.set(`${Kx.category}\n${Yy(Kx.event)}`, xx)
+                                   for (const Zp of op) null !== Zp.event && Zp.words.includes(pp) && gp.set(`${Zp.category}\n${rG(Zp.event)}`, pp)
```

#### 2038. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22267` → after: `L22672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22672) · [Before (L22267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22267)

```diff
-                                 const Tx = 0 === Ex.length ? fx : function(xx, Ex, Hx, Kx) {
+                                 const Ip = 0 === op.length ? ap : function(pp, op, gp, Zp) {
```

#### 2039. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22307` → after: `L22712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22712) · [Before (L22307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22307)

```diff
-                                               ox = xx.slice(0, Gx) + tx.slice(null !== (Px = null === Bx || void 0 === Bx ? void 0 : Bx[0].length) && void 0 !== Px ? Px : 0);
+                                               Dp = pp.slice(0, dp) + Rp.slice(null !== (jp = null === Op || void 0 === Op ? void 0 : Op[0].length) && void 0 !== jp ? jp : 0);
```

#### 2040. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22312` → after: `L22717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22717) · [Before (L22312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22312)

```diff
-                                                 fx = null === Bx || Hx ? "" : rx ? null !== (Zx = Bx[1]) && void 0 !== Zx ? Zx : "" : `${null!==(jx=Bx[1])&&void 0!==jx?jx:""}, where ${Ex.clusterShare}% of \`${Ex.event}\` events happen`;
+                                                 ap = null === Op || gp ? "" : Tp ? null !== (qp = Op[1]) && void 0 !== qp ? qp : "" : `${null!==(Cp=Op[1])&&void 0!==Cp?Cp:""}, where ${op.clusterShare}% of \`${op.event}\` events happen`;
```

#### 2041. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22324-L22325` → after: `L22729-L22730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22729-L22730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22729-L22730) · [Before (L22324-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22324-L22325)

```diff
-                                             bx = null !== (ox = null === Ax || void 0 === Ax ? void 0 : Ax[1]) && void 0 !== ox ? ox : null === (fx = oy.exec(Rx)) || void 0 === fx ? void 0 : fx[1],
-                                             Qx = null !== (cx = null === (Tx = Ry.exec(tx.slice(null !== (px = null === Ax || void 0 === Ax ? void 0 : Ax[0].length) && void 0 !== px ? px : 0))) || void 0 === Tx ? void 0 : Tx[1]) && void 0 !== cx ? cx : "",
+                                             Ap = null !== (Dp = null === Fp || void 0 === Fp ? void 0 : Fp[1]) && void 0 !== Dp ? Dp : null === (ap = BG.exec(Sp)) || void 0 === ap ? void 0 : ap[1],
+                                             yp = null !== (Bp = null === (Ip = FG.exec(Rp.slice(null !== (lp = null === Fp || void 0 === Fp ? void 0 : Fp[0].length) && void 0 !== lp ? lp : 0))) || void 0 === Ip ? void 0 : Ip[1]) && void 0 !== Bp ? Bp : "",
```

#### 2042. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22330` → after: `L22735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22735) · [Before (L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22330)

```diff
-                                               return Ay(xx, Gx, ux + (null !== (Ex = null === Ax || void 0 === Ax ? void 0 : Ax[0].length) && void 0 !== Ex ? Ex : 0), nx, Kx)
+                                               return yG(pp, dp, Vp + (null !== (op = null === Fp || void 0 === Fp ? void 0 : Fp[0].length) && void 0 !== op ? op : 0), sp, Zp)
```

#### 2043. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22364` → after: `L22769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22769) · [Before (L22364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22364)

```diff
-                                             to: ` at ${Gy(Bx,!1)}`,
+                                             to: ` at ${vG(Op,!1)}`,
```

#### 2044. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22440` → after: `L22845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22845) · [Before (L22440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22440)

```diff
-                                     return null === Ex ? null : "-" === xx.text ? -Ex : Ex
+                                     return null === op ? null : "-" === pp.text ? -op : op
```

#### 2045. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22456` → after: `L22861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22861) · [Before (L22456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22456)

```diff
-                                     xx = Ex ? xx / vx : xx * vx
+                                     pp = op ? pp / zp : pp * zp
```

#### 2046. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22467` → after: `L22872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22872) · [Before (L22467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22467)

```diff
-                                     xx = Ex ? xx - rx : xx + rx
+                                     pp = op ? pp - Tp : pp + Tp
```

#### 2047. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22472` → after: `L22877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22877) · [Before (L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22472)

```diff
-                               return null !== ox && Hx === Ex.length && Number.isFinite(ox) ? ox : null
+                               return null !== Dp && gp === op.length && Number.isFinite(Dp) ? Dp : null
```

#### 2048. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22478` → after: `L22883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22883) · [Before (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22478)

```diff
-                             const wy = `\\b(${sp})\\b`,
+                             const kG = `\\b(${fl})\\b`,
```

#### 2049. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22480-L22481` → after: `L22885-L22886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22885-L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22885-L22886) · [Before (L22480-L22481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22480-L22481)

```diff
-                               Fy = new RegExp(`${wy}${`((?:(?!\\b(?:${sp})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${Dy}\\s+to\\s+|${Dy}\\s*(?:\u2192|->)\\s*)${Dy}`, "gi"),
-                               Xy = new RegExp(`${wy}[*_]*\\s+${Dy}\\s+to\\s+${Dy}`, "gi"),
+                               nG = new RegExp(`${kG}${`((?:(?!\\b(?:${fl})\\b|\\.\\s|[!?;\\n]).){0,80}?)`}(?:\\bfrom\\s+${MG}\\s+to\\s+|${MG}\\s*(?:\u2192|->)\\s*)${MG}`, "gi"),
+                               XG = new RegExp(`${kG}[*_]*\\s+${MG}\\s+to\\s+${MG}`, "gi"),
```

#### 2050. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22498` → after: `L22903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22903) · [Before (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22498)

```diff
-                                 if ((null !== (Ex = xx.slice(0, fx).match(/`/g)) && void 0 !== Ex ? Ex : []).length % 2 === 1) return ox;
+                                 if ((null !== (op = pp.slice(0, ap).match(/`/g)) && void 0 !== op ? op : []).length % 2 === 1) return Dp;
```

#### 2051. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22500` → after: `L22905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22905) · [Before (L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22500)

```diff
-                                 return null === Tx || Tx === ox ? ox : (Kx++, Tx)
+                                 return null === Ip || Ip === Dp ? Dp : (Zp++, Ip)
```

#### 2052. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22521` → after: `L22926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22926) · [Before (L22521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22521)

```diff
-                                 for (const Kx of null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.constants) && void 0 !== Hx ? Hx : []) {
+                                 for (const Zp of null !== (gp = null === pp || void 0 === pp ? void 0 : pp.constants) && void 0 !== gp ? gp : []) {
```

#### 2053. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22534` → after: `L22939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22939) · [Before (L22534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22534)

```diff
-                                     const [Hx, Kx, rx, vx, Bx, ox] = xx, fx = null !== vx && void 0 !== vx ? vx : Bx;
+                                     const [gp, Zp, Tp, zp, Op, Dp] = pp, ap = null !== zp && void 0 !== zp ? zp : Op;
```

#### 2054. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22546` → after: `L22951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22951) · [Before (L22546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22546)

```diff
-                                       cx = gy.test(fx) ? null !== (Kx = Hx.get(fx)) && void 0 !== Kx ? Kx : null : Qy(Bx),
+                                       Bp = WG.test(ap) ? null !== (Zp = gp.get(ap)) && void 0 !== Zp ? Zp : null : JG(Op),
```

#### 2055. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22553` → after: `L22958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22958) · [Before (L22553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22553)

```diff
-                                 markdown: 0 === rx ? xx : vx.join("\n"),
+                                 markdown: 0 === Tp ? pp : zp.join("\n"),
```

#### 2056. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22569` → after: `L22974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22974) · [Before (L22569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22569)

```diff
-                                 return ey(xx) && (null !== (Ex = xx.match(/\p{L}/gu)) && void 0 !== Ex ? Ex : []).length >= 4
+                                 return QG(pp) && (null !== (op = pp.match(/\p{L}/gu)) && void 0 !== op ? op : []).length >= 4
```

#### 2057. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22575` → after: `L22980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22980) · [Before (L22575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22575)

```diff
-                                   return xx.length < My ? null : `${xx.replace(/\.+$/,"")}\u2026`
+                                   return pp.length < YG ? null : `${pp.replace(/\.+$/,"")}\u2026`
```

#### 2058. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22580` → after: `L22985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22985) · [Before (L22580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22580)

```diff
-                                 return `${(rx>Uy/2?Kx.slice(0,rx):Kx).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                                 return `${(Tp>HG/2?Zp.slice(0,Tp):Zp).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2059. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22583` → after: `L22988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R22988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L22988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L22988) · [Before (L22583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22583)

```diff
-                                 words: `"${Ex}"`,
+                                 words: `"${op}"`,
```

#### 2060. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22601` → after: `L23006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23006) · [Before (L22601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22601)

```diff
-                                   return null !== (Ex = xx.messages) && void 0 !== Ex ? Ex : xx.playerText.map((xx => ({
+                                   return null !== (op = pp.messages) && void 0 !== op ? op : pp.playerText.map((pp => ({
```

#### 2061. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22625` → after: `L23030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23030) · [Before (L22625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22625)

```diff
-                               const rx = Ly(null !== (Ex = xx.messages) && void 0 !== Ex ? Ex : [], (xx => {
+                               const Tp = hG(null !== (op = pp.messages) && void 0 !== op ? op : [], (pp => {
```

#### 2062. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22636` → after: `L23041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23041) · [Before (L22636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22636)

```diff
-                               const Hx = Ly(null !== (Ex = xx.messages) && void 0 !== Ex ? Ex : [], (xx => {
+                               const gp = hG(null !== (op = pp.messages) && void 0 !== op ? op : [], (pp => {
```

#### 2063. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22649` → after: `L23054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23054) · [Before (L22649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22649)

```diff
-                               const Hx = Ly(null !== (Ex = xx.messages) && void 0 !== Ex ? Ex : [], (xx => {
+                               const gp = hG(null !== (op = pp.messages) && void 0 !== op ? op : [], (pp => {
```

#### 2064. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22666` → after: `L23071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23071) · [Before (L22666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22666)

```diff
-                                     values: (null !== (Ex = xx[2]) && void 0 !== Ex ? Ex : "").split(/,\s*/).filter((xx => "" !== xx.trim()))
+                                     values: (null !== (op = pp[2]) && void 0 !== op ? op : "").split(/,\s*/).filter((pp => "" !== pp.trim()))
```

#### 2065. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22670` → after: `L23075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23075) · [Before (L22670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22670)

```diff
-                               return Hx.length > 0 ? Hx : xx.events
+                               return gp.length > 0 ? gp : pp.events
```

#### 2066. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22689` → after: `L23094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23094) · [Before (L22689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22689)

```diff
-                                   return 0 === Hx.length ? null : Hx.length < xx.length ? `${Hx.join(", ")}, \u2026` : Hx.join(", ")
+                                   return 0 === gp.length ? null : gp.length < pp.length ? `${gp.join(", ")}, \u2026` : gp.join(", ")
```

#### 2067. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22692` → after: `L23097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23097) · [Before (L22692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22692)

```diff
-                                 words: `(${Kx})`,
+                                 words: `(${Zp})`,
```

#### 2068. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22719` → after: `L23124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23124) · [Before (L22719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22719)

```diff
-                                 words: `${Kx.replace(/(^|\s)([a-z])/g,((xx,Ex,Hx)=>Ex+Hx.toUpperCase()))}${/\bboss$/.test(Kx)?"":" boss"}`,
+                                 words: `${Zp.replace(/(^|\s)([a-z])/g,((pp,op,gp)=>op+gp.toUpperCase()))}${/\bboss$/.test(Zp)?"":" boss"}`,
```

#### 2069. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22728` → after: `L23133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23133) · [Before (L22728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22728)

```diff
-                               vU = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${rU}?|(?:ROUND|MATCH|GAME)${rU}|TIME_?LIMIT${rU}?)$`),
+                               Dw = new RegExp(`(?:^|[._])(?:(?:ROUND|MATCH|GAME)_?(?:TIME|LENGTH|DURATION)${Ow}?|(?:ROUND|MATCH|GAME)${Ow}|TIME_?LIMIT${Ow}?)$`),
```

#### 2070. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22737` → after: `L23142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23142) · [Before (L22737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22737)

```diff
-                                 vx = /MS\b|MILLI/.test(rx) || /\*\s*1000\b/.test(Ex) ? Kx / 1e3 : /SEC/.test(rx) ? Kx : /MIN/.test(rx) ? 60 * Kx : null;
+                                 zp = /MS\b|MILLI/.test(Tp) || /\*\s*1000\b/.test(op) ? Zp / 1e3 : /SEC/.test(Tp) ? Zp : /MIN/.test(Tp) ? 60 * Zp : null;
```

#### 2071. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22739` → after: `L23144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23144) · [Before (L22739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22739)

```diff
-                               if (vx < 60) return `${vx} second${1===vx?"":"s"}`;
+                               if (zp < 60) return `${zp} second${1===zp?"":"s"}`;
```

#### 2072. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22741` → after: `L23146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23146) · [Before (L22741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22741)

```diff
-                               return Number.isInteger(2 * Bx) ? `${Bx} minute${1===Bx?"":"s"}` : null
+                               return Number.isInteger(2 * Op) ? `${Op} minute${1===Op?"":"s"}` : null
```

#### 2073. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22759` → after: `L23164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23164) · [Before (L22759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22759)

```diff
-                                 words: `\`${Kx} = ${rx}\``,
+                                 words: `\`${Zp} = ${Tp}\``,
```

#### 2074. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22803-L22804` → after: `L23208-L23209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23208-L23209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23208-L23209) · [Before (L22803-L22804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22803-L22804)

```diff
-                                   hx = `${px?"Your":"your"} ${cx} ${Hx.words}`
-                                 } else if ("boss" === Ex) hx = `${fx} ${cx}${Hx.words}`;
+                                   bp = `${lp?"Your":"your"} ${Bp} ${gp.words}`
+                                 } else if ("boss" === op) bp = `${ap} ${Bp}${gp.words}`;
```

#### 2075. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22807` → after: `L23212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23212) · [Before (L22807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22807)

```diff
-                                   const Ex = null !== (rx = Hx.length) && void 0 !== rx ? rx : null,
+                                   const op = null !== (Tp = gp.length) && void 0 !== Tp ? Tp : null,
```

#### 2076. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22809-L22812` → after: `L23214-L23217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23214-L23217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23214-L23217) · [Before (L22809-L22812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22809-L22812)

```diff
-                                     vx = null !== Kx && (0, Wv.f)(xx, new RegExp(`${Kx.replace(".","\\.")}(?![\\d.])`), (0, Wv.n)("\\d.")).length > 0;
-                                   hx = `${fx} ${cx} (${null===Ex||vx?Hx.words:`${Hx.words.slice(0,-1)} // ${Ex}\``})`
-                                 } else hx = `${px?"Your":"your"} ${cx} (${Hx.words})`;
-                                 return `${xx.slice(0,Bx)}${hx}${xx.slice(ox)}`
+                                     zp = null !== Zp && (0, fz.f)(pp, new RegExp(`${Zp.replace(".","\\.")}(?![\\d.])`), (0, fz.h)("\\d.")).length > 0;
+                                   bp = `${ap} ${Bp} (${null===op||zp?gp.words:`${gp.words.slice(0,-1)} // ${op}\``})`
+                                 } else bp = `${lp?"Your":"your"} ${Bp} (${gp.words})`;
+                                 return `${pp.slice(0,Op)}${bp}${pp.slice(Dp)}`
```

#### 2077. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22884` → after: `L23289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23289) · [Before (L22884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22884)

```diff
-                               return xx.length > YU ? `${KB(xx,YU-1).trimEnd()}\u2026` : xx
+                               return pp.length > rw ? `${OO(pp,rw-1).trimEnd()}\u2026` : pp
```

#### 2078. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22889` → after: `L23294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23294) · [Before (L22889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22889)

```diff
-                               const vx = null !== (Hx = xx.messages) && void 0 !== Hx ? Hx : [],
+                               const zp = null !== (gp = pp.messages) && void 0 !== gp ? gp : [],
```

#### 2079. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22893` → after: `L23298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23298) · [Before (L22893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22893)

```diff
-                                   return void 0 === xx ? null : null !== (Ex = null === (Hx = /\bapi\.(\w+)/.exec(xx)) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : null
+                                   return void 0 === pp ? null : null !== (op = null === (gp = /\bapi\.(\w+)/.exec(pp)) || void 0 === gp ? void 0 : gp[1]) && void 0 !== op ? op : null
```

#### 2080. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22895` → after: `L23300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23300) · [Before (L22895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22895)

```diff
-                               return null !== (Kx = null !== (rx = ox.find((xx => /\bwelcome\b/i.test(xx.text)))) && void 0 !== rx ? rx : ox[0]) && void 0 !== Kx ? Kx : null
+                               return null !== (Zp = null !== (Tp = Dp.find((pp => /\bwelcome\b/i.test(pp.text)))) && void 0 !== Tp ? Tp : Dp[0]) && void 0 !== Zp ? Zp : null
```

#### 2081. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22923` → after: `L23328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23328) · [Before (L22923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22923)

```diff
-                                   ox = null === Bx ? Ex : Ex.slice(Bx[0].length);
+                                   Dp = null === Op ? op : op.slice(Op[0].length);
```

#### 2082. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22925` → after: `L23330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23330) · [Before (L22925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22925)

```diff
-                                   wU.test(ox) || !Kx.isAddStep(ox) ? vx.push(Ex) : rx || (vx.push(`${Bx[1]}${Kx.change}`), rx = !0);
+                                   kw.test(Dp) || !Zp.isAddStep(Dp) ? zp.push(op) : Tp || (zp.push(`${Op[1]}${Zp.change}`), Tp = !0);
```

#### 2083. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22928` → after: `L23333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23333) · [Before (L22928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22928)

```diff
-                                 const fx = (0, Wv.w)(ox, /\s+(?=[A-Z`"])/g, (0, Wv.u)(".!?")).flatMap((xx => !Kx.isAddSentence(xx) || wU.test(xx) ? [xx] : rx ? [] : (rx = !0, [Kx.change])));
+                                 const ap = (0, fz.v)(Dp, /\s+(?=[A-Z`"])/g, (0, fz.q)(".!?")).flatMap((pp => !Zp.isAddSentence(pp) || kw.test(pp) ? [pp] : Tp ? [] : (Tp = !0, [Zp.change])));
```

#### 2084. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22940` → after: `L23345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23345) · [Before (L22940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22940)

```diff
-                               vx[cx] = `${zd.exec(vx[cx])[1]}replace the line \`${Kx.replacedLine}\``;
+                               zp[Bp] = `${hr.exec(zp[Bp])[1]}replace the line \`${Zp.replacedLine}\``;
```

#### 2085. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22950-L22951` → after: `L23355-L23356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23355-L23356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23355-L23356) · [Before (L22950-L22951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22950-L22951)

```diff
-                                   const ox = (null !== (Hx = Tx.get(rx)) && void 0 !== Hx ? Hx : 0) + 1;
-                                   return Tx.set(rx, ox), `${Kx[1]}${ox}${Kx[3]}${xx.slice(Kx[0].length)}`
+                                   const Dp = (null !== (gp = Ip.get(Tp)) && void 0 !== gp ? gp : 0) + 1;
+                                   return Ip.set(Tp, Dp), `${Zp[1]}${Dp}${Zp[3]}${pp.slice(Zp[0].length)}`
```

#### 2086. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22975-L22977` → after: `L23380-L23382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23380-L23382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23380-L23382) · [Before (L22975-L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22975-L22977)

```diff
-                               lU = new RegExp(`^,?\\s*(?:that|which)\\s+(${IU})(?:s|es)?\\b\\s*`, "i"),
-                               yU = new RegExp(`^,?\\s*(${IU.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
-                               UU = new RegExp(`^,?\\s*to\\s+(${IU})\\b\\s*`, "i");
+                               Pw = new RegExp(`^,?\\s*(?:that|which)\\s+(${ww})(?:s|es)?\\b\\s*`, "i"),
+                               Hw = new RegExp(`^,?\\s*(${ww.replace(/e\|/g,"|").replace(/e$/,"")})ing\\b\\s*`, "i"),
+                               uw = new RegExp(`^,?\\s*to\\s+(${ww})\\b\\s*`, "i");
```

#### 2087. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L22991` → after: `L23396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23396) · [Before (L22991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L22991)

```diff
-                                   rx = null !== (Hx = VU[Kx]) && void 0 !== Hx ? Hx : VU[`${Kx}e`];
+                                   Tp = null !== (gp = Gw[Zp]) && void 0 !== gp ? gp : Gw[`${Zp}e`];
```

#### 2088. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23024` → after: `L23429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23429) · [Before (L23024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23024)

```diff
-                                 ox = null !== (Ex = null === (Hx = SU.exec(Bx)) || void 0 === Hx ? void 0 : Hx[0]) && void 0 !== Ex ? Ex : "",
+                                 Dp = null !== (op = null === (gp = dw.exec(Op)) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : "",
```

#### 2089. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23026` → after: `L23431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23431) · [Before (L23026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23026)

```diff
-                                 cx = null !== (Kx = null === (rx = dU.exec(fx)) || void 0 === rx ? void 0 : rx[0]) && void 0 !== Kx ? Kx : "";
+                                 Bp = null !== (Zp = null === (Tp = Vw.exec(ap)) || void 0 === Tp ? void 0 : Tp[0]) && void 0 !== Zp ? Zp : "";
```

#### 2090. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23028` → after: `L23433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23433) · [Before (L23028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23028)

```diff
-                                 head: `${vx[0]}${ox}`,
+                                 head: `${zp[0]}${Dp}`,
```

#### 2091. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23039` → after: `L23444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23444) · [Before (L23039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23039)

```diff
-                               if (null === vx || qU.test(null !== (Hx = vx[1]) && void 0 !== Hx ? Hx : "")) return null;
+                               if (null === zp || mw.test(null !== (gp = zp[1]) && void 0 !== gp ? gp : "")) return null;
```

#### 2092. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23043` → after: `L23448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23448) · [Before (L23043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23043)

```diff
-                               Bx = Bx.slice(null !== (Kx = null === ox || void 0 === ox ? void 0 : ox[0].length) && void 0 !== Kx ? Kx : 0);
+                               Op = Op.slice(null !== (Zp = null === Dp || void 0 === Dp ? void 0 : Dp[0].length) && void 0 !== Zp ? Zp : 0);
```

#### 2093. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23046` → after: `L23451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23451) · [Before (L23046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23046)

```diff
-                               if (null === fx) return /\bwelcome\b/i.test(null !== (cx = vx[1]) && void 0 !== cx ? cx : "") ? "drop" : null;
+                               if (null === ap) return /\bwelcome\b/i.test(null !== (Bp = zp[1]) && void 0 !== Bp ? Bp : "") ? "drop" : null;
```

#### 2094. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23048-L23049` → after: `L23453-L23454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23453-L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23453-L23454) · [Before (L23048-L23049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23048-L23049)

```diff
-                                 px = `change your welcome message ("${aU(Ex.text)}") so it also ${fx.verb} ${fx.after}`;
-                               return `${rx.head}${Tx}${""===Tx&&/^[A-Z]/.test(rx.text)?`C${px.slice(1)}`:px}`
+                                 lp = `change your welcome message ("${Rw(op.text)}") so it also ${ap.verb} ${ap.after}`;
+                               return `${Tp.head}${Ip}${""===Ip&&/^[A-Z]/.test(Tp.text)?`C${lp.slice(1)}`:lp}`
```

#### 2095. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23066` → after: `L23471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23471) · [Before (L23066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23066)

```diff
-                               const fx = (null !== (Kx = null !== (rx = null !== (vx = ox[1]) && void 0 !== vx ? vx : ox[2]) && void 0 !== rx ? rx : ox[3]) && void 0 !== Kx ? Kx : ox[4]).trim(),
+                               const ap = (null !== (Zp = null !== (Tp = null !== (zp = Dp[1]) && void 0 !== zp ? zp : Dp[2]) && void 0 !== Tp ? Tp : Dp[3]) && void 0 !== Zp ? Zp : Dp[4]).trim(),
```

#### 2096. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23077` → after: `L23482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23482) · [Before (L23077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23077)

```diff
-                               return null === px ? "drop" : `${Bx.head}Your shop already has "${fx}": make it ${WU[px[1].toLowerCase()]}${Tx.slice(px[0].length)}`
+                               return null === lp ? "drop" : `${Op.head}Your shop already has "${ap}": make it ${fw[lp[1].toLowerCase()]}${Ip.slice(lp[0].length)}`
```

#### 2097. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23088-L23089` → after: `L23493-L23494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23493-L23494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23493-L23494) · [Before (L23088-L23089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23088-L23089)

```diff
-                               const fx = GU(null !== (Hx = null !== (Kx = null !== (rx = ox[1]) && void 0 !== rx ? rx : ox[2]) && void 0 !== Kx ? Kx : ox[3]) && void 0 !== Hx ? Hx : ox[4]),
-                                 cx = (null !== (vx = Ex.calls) && void 0 !== vx ? vx : []).flatMap((xx => {
+                               const ap = vw(null !== (gp = null !== (Zp = null !== (Tp = Dp[1]) && void 0 !== Tp ? Tp : Dp[2]) && void 0 !== Zp ? Zp : Dp[3]) && void 0 !== gp ? gp : Dp[4]),
+                                 Bp = (null !== (zp = op.calls) && void 0 !== zp ? zp : []).flatMap((pp => {
```

#### 2098. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23091` → after: `L23496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23496) · [Before (L23091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23091)

```diff
-                                   return "giveItem" === xx.name && GU(null !== (Ex = xx.strings[0]) && void 0 !== Ex ? Ex : "") === fx ? [Zc(xx.where)] : []
+                                   return "giveItem" === pp.name && vw(null !== (op = pp.strings[0]) && void 0 !== op ? op : "") === ap ? [jB(pp.where)] : []
```

#### 2099. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23098` → after: `L23503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23503) · [Before (L23098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23098)

```diff
-                               return cx.length > 0 && (0 === Tx.size ? !px : [...Tx].every((xx => cx.includes(xx))))
+                               return Bp.length > 0 && (0 === Ip.size ? !lp : [...Ip].every((pp => Bp.includes(pp))))
```

#### 2100. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23107` → after: `L23512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23512) · [Before (L23107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23107)

```diff
-                               const ox = (null !== (Hx = Ex.calls) && void 0 !== Hx ? Hx : []).filter((xx => xx.strings.some((xx => /leaderboard/i.test(xx)))));
+                               const Dp = (null !== (gp = op.calls) && void 0 !== gp ? gp : []).filter((pp => pp.strings.some((pp => /leaderboard/i.test(pp)))));
```

#### 2101. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23111-L23112` → after: `L23516-L23517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23516-L23517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23516-L23517) · [Before (L23111-L23112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23111-L23112)

```diff
-                                 return /\bkills?\s*:/i.test(null !== (Ex = xx.line) && void 0 !== Ex ? Ex : "")
-                               })) || (null !== (fx = Ex.messages) && void 0 !== fx ? fx : []).some((xx => {
+                                 return /\bkills?\s*:/i.test(null !== (op = pp.line) && void 0 !== op ? op : "")
+                               })) || (null !== (ap = op.messages) && void 0 !== ap ? ap : []).some((pp => {
```

#### 2102. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23121` → after: `L23526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23526) · [Before (L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23121)

```diff
-                                 return (null !== (Ex = xx.line) && void 0 !== Ex ? Ex : "").toLowerCase().includes(cx)
+                                 return (null !== (op = pp.line) && void 0 !== op ? op : "").toLowerCase().includes(Bp)
```

#### 2103. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23158` → after: `L23563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23563) · [Before (L23158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23158)

```diff
-                                     Gx = bU.test(`${Yx}\n${Sx}`) || "" !== dx && dx === nU(jx.text),
+                                     dp = sw.test(`${ip}\n${Up}`) || "" !== rp && rp === Lw(Cp.text),
```

#### 2104. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23161` → after: `L23566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23566) · [Before (L23161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23161)

```diff
-                                   const ax = Gx ? Zx.trim() : /[.!?]$/.test(jx.text.trim()) ? `${jx.text.trim()} ${ux}` : `${jx.text.trim()}. ${ux}`,
+                                   const vp = dp ? qp.trim() : /[.!?]$/.test(Cp.text.trim()) ? `${Cp.text.trim()} ${Vp}` : `${Cp.text.trim()}. ${Vp}`,
```

#### 2105. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23165-L23166` → after: `L23570-L23571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23570-L23571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23570-L23571) · [Before (L23165-L23166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23165-L23166)

```diff
-                                     bx = `${jx.line.slice(0,tx.start)}${rB(ax,tx.quote)}${jx.line.slice(tx.end)}`,
-                                     Qx = `Change your welcome message ("${aU(jx.text)}") to "${ax}".`,
+                                     Ap = `${Cp.line.slice(0,Rp.start)}${DO(vp,Rp.quote)}${Cp.line.slice(Rp.end)}`,
+                                     yp = `Change your welcome message ("${Rw(Cp.text)}") to "${vp}".`,
```

#### 2106. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23174` → after: `L23579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23579) · [Before (L23174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23174)

```diff
-                                     newCode: [`${Ax}${bx}`],
+                                     newCode: [`${Fp}${Ap}`],
```

#### 2107. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23197` → after: `L23602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23602) · [Before (L23197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23197)

```diff
-                                 if (gf.test(xx) && (hx = !hx), !hx && /^##\s/.test(xx) && (Tx = dx, px = /track|measure/i.test(xx)), null !== ox && dx === ox.start) cx.set(Tx, (null !== (jx = cx.get(Tx)) && void 0 !== jx ? jx : 0) + 1);
+                                 if (Xa.test(pp) && (bp = !bp), !bp && /^##\s/.test(pp) && (Ip = rp, lp = /track|measure/i.test(pp)), null !== Dp && rp === Dp.start) Bp.set(Ip, (null !== (Cp = Bp.get(Ip)) && void 0 !== Cp ? Cp : 0) + 1);
```

#### 2108. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23203` → after: `L23608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23608) · [Before (L23203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23203)

```diff
-                                 if (cx.set(Tx, (null !== (Px = cx.get(Tx)) && void 0 !== Px ? Px : 0) + 1), null !== ox && dx > ox.start && dx < ox.end && /^\s*\d+[.)]/.test(xx)) {
+                                 if (Bp.set(Ip, (null !== (jp = Bp.get(Ip)) && void 0 !== jp ? jp : 0) + 1), null !== Dp && rp > Dp.start && rp < Dp.end && /^\s*\d+[.)]/.test(pp)) {
```

#### 2109. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23210-L23211` → after: `L23615-L23616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23615-L23616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23615-L23616) · [Before (L23210-L23211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23210-L23211)

```diff
-                                   Gx = null !== (Zx = null !== vx && void 0 !== vx ? vx : Yx) && void 0 !== Zx ? Zx : null === Sx ? null : "drop",
-                                   ux = null !== vx ? "drop" === vx ? "welcomeDropped" : "welcomeIdea" : null !== Yx ? "drop" === Yx ? "shopDropped" : "shopItem" : null !== Sx && void 0 !== Sx ? Sx : "givenDropped";
+                                   dp = null !== (qp = null !== zp && void 0 !== zp ? zp : ip) && void 0 !== qp ? qp : null === Up ? null : "drop",
+                                   Vp = null !== zp ? "drop" === zp ? "welcomeDropped" : "welcomeIdea" : null !== ip ? "drop" === ip ? "shopDropped" : "shopItem" : null !== Up && void 0 !== Up ? Up : "givenDropped";
```

#### 2110. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23223` → after: `L23628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23628) · [Before (L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23223)

```diff
-                                 if ("drop" === dx.to) Yx.set(dx.section, (null !== (Sx = Yx.get(dx.section)) && void 0 !== Sx ? Sx : 0) + 1)
+                                 if ("drop" === rp.to) ip.set(rp.section, (null !== (Up = ip.get(rp.section)) && void 0 !== Up ? Up : 0) + 1)
```

#### 2111. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23276` → after: `L23681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23681) · [Before (L23276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23276)

```diff
-                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${Hx}(?![\\p{L}\\p{N}])`, "iu").test(xx)
+                               return new RegExp(`(?:^|[^\\p{L}\\p{N}])${gp}(?![\\p{L}\\p{N}])`, "iu").test(pp)
```

#### 2112. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23289-L23290` → after: `L23694-L23695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23694-L23695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23694-L23695) · [Before (L23289-L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23289-L23290)

```diff
-                                   for (const [Bx] of(0, Wv.f)(xx, /\/[a-z][\w-]*/gi, (0, Wv.n)("\\w/"))) Kx.push(Bx);
-                                 const rx = (null !== (Hx = Ex.calls) && void 0 !== Hx ? Hx : []).flatMap((xx => /^createShopItem/.test(xx.name) && void 0 !== xx.strings[0] ? [xx.strings[0]] : [])),
+                                   for (const [Op] of(0, fz.f)(pp, /\/[a-z][\w-]*/gi, (0, fz.h)("\\w/"))) Zp.push(Op);
+                                 const Tp = (null !== (gp = op.calls) && void 0 !== gp ? gp : []).flatMap((pp => /^createShopItem/.test(pp.name) && void 0 !== pp.strings[0] ? [pp.strings[0]] : [])),
```

#### 2113. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23304` → after: `L23709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23709) · [Before (L23304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23304)

```diff
-                               return xx.length > Bk ? `${xx.slice(0,Bk-1).trimEnd()}\u2026` : xx
+                               return pp.length > BP ? `${pp.slice(0,BP-1).trimEnd()}\u2026` : pp
```

#### 2114. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23308` → after: `L23713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23713) · [Before (L23308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23308)

```diff
-                               return /[.!?]$/.test(xx.trim()) ? xx.trim() : `${xx.trim()}.`
+                               return /[.!?]$/.test(pp.trim()) ? pp.trim() : `${pp.trim()}.`
```

#### 2115. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23321-L23323` → after: `L23726-L23728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23726-L23728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23726-L23728) · [Before (L23321-L23323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23321-L23323)

```diff
-                                     Bx = vx[1][0] === vx[1][0].toUpperCase() ? `${Kx[0].toUpperCase()}${Kx.slice(1)}` : Kx,
-                                     ox = `${null!==(Hx=vx[2])&&void 0!==Hx?Hx:""}${vx[3]}`;
-                                   return `${xx.slice(0,vx.index)}${Bx} "${Ex}" to your ${ox}${xx.slice(vx.index+vx[0].length)}`
+                                     Op = zp[1][0] === zp[1][0].toUpperCase() ? `${Zp[0].toUpperCase()}${Zp.slice(1)}` : Zp,
+                                     Dp = `${null!==(gp=zp[2])&&void 0!==gp?gp:""}${zp[3]}`;
+                                   return `${pp.slice(0,zp.index)}${Op} "${op}" to your ${Dp}${pp.slice(zp.index+zp[0].length)}`
```

#### 2116. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23350` → after: `L23755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23755) · [Before (L23350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23350)

```diff
-                                 const ox = (null !== (Kx = Ex.messages) && void 0 !== Kx ? Kx : []).filter((xx => void 0 !== xx.line && null !== jk(xx.line, xx.text) && !xx.text.includes("\u2026"))),
+                                 const Dp = (null !== (Zp = op.messages) && void 0 !== Zp ? Zp : []).filter((pp => void 0 !== pp.line && null !== UP(pp.line, pp.text) && !pp.text.includes("\u2026"))),
```

#### 2117. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23355` → after: `L23760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23760) · [Before (L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23355)

```diff
-                                   return null !== (cx = ox.find((Ex => Ex.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === xx))) && void 0 !== cx ? cx : null
+                                   return null !== (Bp = Dp.find((op => op.line.trim().replace(/;\s*$/, "").replace(/\s+/g, "") === pp))) && void 0 !== Bp ? Bp : null
```

#### 2118. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23359` → after: `L23764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23764) · [Before (L23359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23359)

```diff
-                                 const px = ox.filter((xx => Zc(xx.where) === Tx && new RegExp(`\\bapi\\.${Hx}\\s*\\(`).test(xx.line))),
+                                 const lp = Dp.filter((pp => jB(pp.where) === Ip && new RegExp(`\\bapi\\.${gp}\\s*\\(`).test(pp.line))),
```

#### 2119. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23367` → after: `L23772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23772) · [Before (L23367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23367)

```diff
-                               if (0 === Gx.length || !ck.test(`${Sx}\n${dx}`)) return null;
+                               if (0 === dp.length || !lP.test(`${Up}\n${rp}`)) return null;
```

#### 2120. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23372` → after: `L23777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23777) · [Before (L23372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23372)

```diff
-                                   if (null === Hx) return `${Gk(xx)} ${Gk(Ex)}`;
+                                   if (null === gp) return `${vP(pp)} ${vP(op)}`;
```

#### 2121. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23374` → after: `L23779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23779) · [Before (L23374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23374)

```diff
-                                   return "" === Kx ? `${Hx[1]} ${Gk(Ex)}` : `${Hx[1]} ${Gk(Ex)} ${Kx}`
+                                   return "" === Zp ? `${gp[1]} ${vP(op)}` : `${gp[1]} ${vP(op)} ${Zp}`
```

#### 2122. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23378-L23379` → after: `L23783-L23784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23783-L23784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23783-L23784) · [Before (L23378-L23379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23378-L23379)

```diff
-                                 Ax = `${Yx.line.slice(0,Rx.start)}${rB(ax,Rx.quote)}${Yx.line.slice(Rx.end)}`,
-                                 bx = `Change your ${/\bwelcome\b/i.test(Yx.text)?`welcome message ("${dk(Yx.text)}")`:`"${dk(Yx.text)}" message in ${Zc(Yx.where)}`} so it also says "${ux}".`,
+                                 Fp = `${ip.line.slice(0,Sp.start)}${DO(vp,Sp.quote)}${ip.line.slice(Sp.end)}`,
+                                 Ap = `Change your ${/\bwelcome\b/i.test(ip.text)?`welcome message ("${VP(ip.text)}")`:`"${VP(ip.text)}" message in ${jB(ip.where)}`} so it also says "${Vp}".`,
```

#### 2123. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23388` → after: `L23793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23793) · [Before (L23388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23388)

```diff
-                                 newCode: [`${tx}${Ax}`],
+                                 newCode: [`${Rp}${Fp}`],
```

#### 2124. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23396` → after: `L23801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23801) · [Before (L23396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23396)

```diff
-                                 null !== Ex && null !== Kx && (xx[wx] = `${Ex[0]}${Kx[1]}${bx}`)
+                                 null !== op && null !== Zp && (pp[Jp] = `${op[0]}${Zp[1]}${Ap}`)
```

#### 2125. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23414` → after: `L23819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23819) · [Before (L23414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23414)

```diff
-                               const [, rx, vx, Bx, ox, fx] = Kx, cx = (null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : []).find((xx => Zk(xx.text) === Zk(ox)));
+                               const [, Tp, zp, Op, Dp, ap] = Zp, Bp = (null !== (gp = op.messages) && void 0 !== gp ? gp : []).find((pp => iP(pp.text) === iP(Dp)));
```

#### 2126. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23419` → after: `L23824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23824) · [Before (L23419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23419)

```diff
-                                 to: `${rx}${vx}hange your "${ox}" message in ${Zc(cx.where)} so it also says "${Bx}"${fx}`,
+                                 to: `${Tp}${zp}hange your "${Dp}" message in ${jB(Bp.where)} so it also says "${Op}"${ap}`,
```

#### 2127. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23425` → after: `L23830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23830) · [Before (L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23425)

```diff
-                               Qk = new RegExp(`\\b(?:the|your)\\s+(${[...Ak,...bk].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
+                               JP = new RegExp(`\\b(?:the|your)\\s+(${[...yP,...sP].join("|")})\\s+(?:(?:\`[^\`\\n]+\`|[A-Za-z-]+)\\s+){0,2}?(?:message|line)\\b`, "gi"),
```

#### 2128. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23454` → after: `L23859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23859) · [Before (L23454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23454)

```diff
-                               const Kx = null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.messageOrders) && void 0 !== Hx ? Hx : [];
+                               const Zp = null !== (gp = null === op || void 0 === op ? void 0 : op.messageOrders) && void 0 !== gp ? gp : [];
```

#### 2129. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23522` → after: `L23927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23927) · [Before (L23522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23522)

```diff
-                               return `(?:\\b${xx}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${xx}s?\\b)`
+                               return `(?:\\b${pp}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${pp}s?\\b)`
```

#### 2130. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23567-L23569` → after: `L23972-L23974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23972-L23974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23972-L23974) · [Before (L23567-L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23567-L23569)

```diff
-                                 Bx = `[\\w'\u2019-]+${vx}`,
-                                 ox = `(?:['\u2019]s)?${vx}(?:${Bx}){0,${yk}}?`,
-                                 fx = new RegExp(`(?:^|[^\\w-])${Kx}(?![\\w-])${ox}${rx}|${rx}${ox}(?:${Bx})?${Kx}(?![\\w-])`, "i");
+                                 Op = `[\\w'\u2019-]+${zp}`,
+                                 Dp = `(?:['\u2019]s)?${zp}(?:${Op}){0,${PP}}?`,
+                                 ap = new RegExp(`(?:^|[^\\w-])${Zp}(?![\\w-])${Dp}${Tp}|${Tp}${Dp}(?:${Op})?${Zp}(?![\\w-])`, "i");
```

#### 2131. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23574-L23575` → after: `L23979-L23980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23979-L23980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23979-L23980) · [Before (L23574-L23575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23574-L23575)

```diff
-                               const Hx = new RegExp(`\\b(${Ex})\\s+\\d+`, "i").exec(xx);
-                               return null === Hx ? Ex : Hx[1]
+                               const gp = new RegExp(`\\b(${op})\\s+\\d+`, "i").exec(pp);
+                               return null === gp ? op : gp[1]
```

#### 2132. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23580` → after: `L23985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R23985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L23985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L23985) · [Before (L23580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23580)

```diff
-                               return (null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.ordinals) && void 0 !== Ex ? Ex : []).filter((xx => /^[a-z]{3,20}$/.test(xx.thing)))
+                               return (null !== (op = null === pp || void 0 === pp ? void 0 : pp.ordinals) && void 0 !== op ? op : []).filter((pp => /^[a-z]{3,20}$/.test(pp.thing)))
```

#### 2133. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23598` → after: `L24003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24003) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23598)

```diff
-                                 const Ex = `${fx.unit}\n${fx.n}`;
+                                 const op = `${ap.unit}\n${ap.n}`;
```

#### 2134. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23601-L23603` → after: `L24006-L24008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24006-L24008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24006-L24008) · [Before (L23601-L23603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23601-L23603)

```diff
-                                   cx = new RegExp(`(?:^|[^\\w-])${Ik}\\s+(?:the|your)\\s+${Vk}$`, "i"),
-                                   Tx = new RegExp(`${Kx}(?![\\w-])`, "gi"),
-                                   px = "final" === fx.thing ? ` (${Lk(xx,fx.unit)} ${fx.n})` : ` ${"round"===fx.unit?"in":"on"} ${Lk(xx,fx.unit)} ${fx.n}`,
+                                   Bp = new RegExp(`(?:^|[^\\w-])${GP}\\s+(?:the|your)\\s+${cP}$`, "i"),
+                                   Ip = new RegExp(`${Zp}(?![\\w-])`, "gi"),
+                                   lp = "final" === ap.thing ? ` (${hP(pp,ap.unit)} ${ap.n})` : ` ${"round"===ap.unit?"in":"on"} ${hP(pp,ap.unit)} ${ap.n}`,
```

#### 2135. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23605-L23606` → after: `L24010-L24011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24010-L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24010-L24011) · [Before (L23605-L23606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23605-L23606)

```diff
-                                   Px = new RegExp(`(?:^|[^\\d.,])${fx.n}(?!\\d|[.,]\\d)`),
-                                   Zx = Jk(rx, vx, Tx, (0, Wv.n)("\\w-"));
+                                   jp = new RegExp(`(?:^|[^\\d.,])${ap.n}(?!\\d|[.,]\\d)`),
+                                   qp = xP(Tp, zp, Ip, (0, fz.h)("\\w-"));
```

#### 2136. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23613` → after: `L24018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24018) · [Before (L23613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23613)

```diff
-                                 Hx.has(jx) || !cx.test(dx.slice(0, Yx)) || /^(?:['\u2019]s\b|-)/.test(dx.slice(Gx)) || Px.test(dx.slice(ux, ax)) || hx.test(dx.slice(Gx, ax)) || !lk.test(dx.slice(Gx)) || (rx[jx] = `${dx.slice(0,Gx)}${px}${dx.slice(Gx)}`, Bx.push({
+                                 gp.has(Cp) || !Bp.test(rp.slice(0, ip)) || /^(?:['\u2019]s\b|-)/.test(rp.slice(dp)) || jp.test(rp.slice(Vp, vp)) || bp.test(rp.slice(dp, vp)) || !wP.test(rp.slice(dp)) || (Tp[Cp] = `${rp.slice(0,dp)}${lp}${rp.slice(dp)}`, Op.push({
```

#### 2137. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23615` → after: `L24020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24020) · [Before (L23615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23615)

```diff
-                                   text: `${dx.slice(Yx,Gx)}${px}`
+                                   text: `${rp.slice(ip,dp)}${lp}`
```

#### 2138. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23619` → after: `L24024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24024) · [Before (L23619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23619)

```diff
-                                 markdown: 0 === Bx.length ? xx : rx.join("\n"),
+                                 markdown: 0 === Op.length ? pp : Tp.join("\n"),
```

#### 2139. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23658` → after: `L24063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24063) · [Before (L23658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23658)

```diff
-                                 sections: xx.sections.map(((xx, Ex) => Tx[Ex + 1] === xx.markdown ? xx : {
+                                 sections: pp.sections.map(((pp, op) => Ip[op + 1] === pp.markdown ? pp : {
```

#### 2140. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23668` → after: `L24073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24073) · [Before (L23668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23668)

```diff
-                                 rx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.ordinals) && void 0 !== Hx ? Hx : [],
+                                 Tp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.ordinals) && void 0 !== gp ? gp : [],
```

#### 2141. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23674` → after: `L24079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24079) · [Before (L23674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23674)

```diff
-                                   return `${Ex}\n${Hx}`
+                                   return `${op}\n${gp}`
```

#### 2142. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23688` → after: `L24093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24093) · [Before (L23688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23688)

```diff
-                                 })).filter((xx => "final" !== xx)), Tx = cx.includes("boss") ? "boss" : null !== (Bx = cx[0]) && void 0 !== Bx ? Bx : null;
+                                 })).filter((pp => "final" !== pp)), Ip = Bp.includes("boss") ? "boss" : null !== (Op = Bp[0]) && void 0 !== Op ? Op : null;
```

#### 2143. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23697` → after: `L24102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24102) · [Before (L23697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23697)

```diff
-                                   const Hx = fx ? `${Ex("your last")} ${xx}, ${Ex("with the")} ${Tx}` : `${Ex("your")} ${Tx} ${xx}`;
+                                   const gp = ap ? `${op("your last")} ${pp}, ${op("with the")} ${Ip}` : `${op("your")} ${Ip} ${pp}`;
```

#### 2144. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23703-L23704` → after: `L24108-L24109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24108-L24109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24108-L24109) · [Before (L23703-L23704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23703-L23704)

```diff
-                                   paren: `${Ex("your last")} ${xx}`,
-                                   inline: `${Ex("your last")} ${xx}`
+                                   paren: `${op("your last")} ${pp}`,
+                                   inline: `${op("your last")} ${pp}`
```

#### 2145. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23712-L23713` → after: `L24117-L24118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24117-L24118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24117-L24118) · [Before (L23712-L23713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23712-L23713)

```diff
-                               return 0 === Ex.size ? [...xx] : xx.map((xx => "string" !== typeof xx ? xx : xx.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((xx, Kx, rx, vx) => {
-                                 const Bx = `${Kx.toLowerCase()}\n${rx}`,
+                               return 0 === op.size ? [...pp] : pp.map((pp => "string" !== typeof pp ? pp : pp.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((pp, Zp, Tp, zp) => {
+                                 const Op = `${Zp.toLowerCase()}\n${Tp}`,
```

#### 2146. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23715` → after: `L24120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24120) · [Before (L23715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23715)

```diff
-                                 return void 0 === ox || Hx.has(Bx) || null !== vx && void 0 !== vx && vx.includes("\u2192") ? xx : (Hx.add(Bx), void 0 === vx ? `${Kx} ${rx} (${ox.paren})` : `${Kx} ${rx}, ${ox.inline}${vx}`)
+                                 return void 0 === Dp || gp.has(Op) || null !== zp && void 0 !== zp && zp.includes("\u2192") ? pp : (gp.add(Op), void 0 === zp ? `${Zp} ${Tp} (${Dp.paren})` : `${Zp} ${Tp}, ${Dp.inline}${zp}`)
```

#### 2147. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23750` → after: `L24155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24155) · [Before (L23750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23750)

```diff
-                                 keep: (0, Wv.j)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+                                 keep: (0, fz.g)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2148. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23811` → after: `L24216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24216) · [Before (L23811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23811)

```diff
-                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${Hx}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${Hx}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(xx.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+                               return new RegExp(`\\b(?:from|is|currently|now)\\s+${gp}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${gp}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(pp.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2149. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23816` → after: `L24221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24221) · [Before (L23816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23816)

```diff
-                               return new RegExp(`(?:^|\\W)${Nv(Ex)}(?![\\w])`).test(xx)
+                               return new RegExp(`(?:^|\\W)${pO(op)}(?![\\w])`).test(pp)
```

#### 2150. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23852` → after: `L24257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24257) · [Before (L23852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23852)

```diff
-                                 } = cx[0], hx = Tx.split(".").pop(), Px = /(?:ms|millis?)$/i.test(hx) || /\*\s*1000$/.test(px) ? oU(/ms$/i.test(hx) ? hx : `${hx}_MS`, px.trim()) : null, Zx = null === Px ? null : /^[\d.]+/.exec(Px)[0];
+                                 } = Bp[0], bp = Ip.split(".").pop(), jp = /(?:ms|millis?)$/i.test(bp) || /\*\s*1000$/.test(lp) ? Bw(/ms$/i.test(bp) ? bp : `${bp}_MS`, lp.trim()) : null, qp = null === jp ? null : /^[\d.]+/.exec(jp)[0];
```

#### 2151. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23863` → after: `L24268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24268) · [Before (L23863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23863)

```diff
-                                     return `${xx} (\`${Tx}${vx?"":` = ${px.trim()}${null===Px?"":` // ${Px}`}`}\`)`
+                                     return `${pp} (\`${Ip}${zp?"":` = ${lp.trim()}${null===jp?"":` // ${jp}`}`}\`)`
```

#### 2152. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23874` → after: `L24279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24279) · [Before (L23874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23874)

```diff
-                                 const Kx = null !== (Hx = xx.calls) && void 0 !== Hx ? Hx : null;
+                                 const Zp = null !== (gp = pp.calls) && void 0 !== gp ? gp : null;
```

#### 2153. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23946` → after: `L24351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24351) · [Before (L23946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23946)

```diff
-                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${xx}\\b(?!\\s*-)`, "i"),
+                                   phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${pp}\\b(?!\\s*-)`, "i"),
```

#### 2154. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23956` → after: `L24361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24361) · [Before (L23956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23956)

```diff
-                                     return [/^[A-Z]/.test(Kx) ? `${cx[0].toUpperCase()}${cx.slice(1)}` : cx, ...rx, vx].join(" ")
+                                     return [/^[A-Z]/.test(Zp) ? `${Bp[0].toUpperCase()}${Bp.slice(1)}` : Bp, ...Tp, zp].join(" ")
```

#### 2155. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23978` → after: `L24383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24383) · [Before (L23978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23978)

```diff
-                                   return [`\`${Ex}\``, `${Ex}:`, `"${Ex}"`, `${Ex} event`]
+                                   return [`\`${op}\``, `${op}:`, `"${op}"`, `${op} event`]
```

#### 2156. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23986` → after: `L24391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24391) · [Before (L23986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23986)

```diff
-                                 rewrite: xx => `${xx} (logged as \`${Bx}\`)`
+                                 rewrite: pp => `${pp} (logged as \`${Op}\`)`
```

#### 2157. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L23994` → after: `L24399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24399) · [Before (L23994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L23994)

```diff
-                                 rewrite: xx => `${xx} (logged as \`${ox}\`)`
+                                 rewrite: pp => `${pp} (logged as \`${Dp}\`)`
```

#### 2158. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24014` → after: `L24419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24419) · [Before (L24014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24014)

```diff
-                                     return Ex.includes(Kx) ? `${Hx} (logged as \`${xx}: ${Kx}\`)` : null
+                                     return op.includes(Zp) ? `${gp} (logged as \`${pp}: ${Zp}\`)` : null
```

#### 2159. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24032` → after: `L24437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24437) · [Before (L24032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24032)

```diff
-                                 if (null !== ox && ox !== Kx[0]) return `${xx.slice(0,rx)}${ox}${xx.slice(vx)}`
+                                 if (null !== Dp && Dp !== Zp[0]) return `${pp.slice(0,Tp)}${Dp}${pp.slice(zp)}`
```

#### 2160. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24083-L24087` → after: `L24488-L24492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24488-L24492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24488-L24492) · [Before (L24083-L24087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24083-L24087)

```diff
-                               YM = new RegExp(String.raw`(${jM})\s*,\s*(${jM})\s*,\s*(${jM})(?![\w.])`, "g"),
-                               SM = (0, Wv.n)("\\w."),
-                               dM = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${jM}|x)(\s*,\s*)(${jM}|y)(\s*,\s*)(${jM}|z)(\s*\]?\s*\))`, "g"),
-                               GM = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${jM}|x)(\s*,\s*)(${jM}|y)(\s*,\s*)(${jM}|z)(\s*\]?\s*,)`, "g"),
-                               uM = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${jM})\s*,\s*(${jM})\s*,\s*(${jM})\s*\]`),
+                               rH = new RegExp(String.raw`(${UH})\s*,\s*(${UH})\s*,\s*(${UH})(?![\w.])`, "g"),
+                               dH = (0, fz.h)("\\w."),
+                               VH = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${UH}|x)(\s*,\s*)(${UH}|y)(\s*,\s*)(${UH}|z)(\s*\]?\s*\))`, "g"),
+                               vH = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${UH}|x)(\s*,\s*)(${UH}|y)(\s*,\s*)(${UH}|z)(\s*\]?\s*,)`, "g"),
+                               SH = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${UH})\s*,\s*(${UH})\s*,\s*(${UH})\s*\]`),
```

#### 2161. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24119` → after: `L24524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24524) · [Before (L24119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24119)

```diff
-                                     const vx = null !== (rx = Hx.get(xx)) && void 0 !== rx ? rx : new Map;
+                                     const zp = null !== (Tp = gp.get(pp)) && void 0 !== Tp ? Tp : new Map;
```

#### 2162. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24134` → after: `L24539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24539) · [Before (L24134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24134)

```diff
-                                   for (const vx of [...xx.callbacks, ...null !== (Hx = xx.functions) && void 0 !== Hx ? Hx : []]) {
+                                   for (const zp of [...pp.callbacks, ...null !== (gp = pp.functions) && void 0 !== gp ? gp : []]) {
```

#### 2163. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24157` → after: `L24562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24562) · [Before (L24157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24157)

```diff
-                                     of [...null !== (Kx = xx.messages) && void 0 !== Kx ? Kx : [], ...null !== (rx = xx.calls) && void 0 !== rx ? rx : []]) {
+                                     of [...null !== (Zp = pp.messages) && void 0 !== Zp ? Zp : [], ...null !== (Tp = pp.calls) && void 0 !== Tp ? Tp : []]) {
```

#### 2164. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24166` → after: `L24571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24571) · [Before (L24166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24166)

```diff
-                                     text: `${vx.name} = ${vx.value}`,
+                                     text: `${zp.name} = ${zp.value}`,
```

#### 2165. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24182` → after: `L24587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24587) · [Before (L24182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24182)

```diff
-                                     test: `${null!==Bx&&void 0!==Bx?Bx:""} ${rx.slice(0,xx.index)}`,
+                                     test: `${null!==Op&&void 0!==Op?Op:""} ${Tp.slice(0,pp.index)}`,
```

#### 2166. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24186` → after: `L24591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24591) · [Before (L24186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24186)

```diff
-                                     test: `${null!==Bx&&void 0!==Bx?Bx:""} ${Hx[1]}`,
+                                     test: `${null!==Op&&void 0!==Op?Op:""} ${gp[1]}`,
```

#### 2167. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24192` → after: `L24597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24597) · [Before (L24192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24192)

```diff
-                                 Kx(cx ? FM(fx.test, !1) : null !== Tx && void 0 !== Tx ? Tx : FM(vx, !1), fx.position, vx)
+                                 Zp(Bp ? nH(ap.test, !1) : null !== Ip && void 0 !== Ip ? Ip : nH(zp, !1), ap.position, zp)
```

#### 2168. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24210-L24212` → after: `L24615-L24617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24615-L24617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24615-L24617) · [Before (L24210-L24212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24210-L24212)

```diff
-                                     if (null === xx || "" === xx[1] || !new RegExp(`^${jM}$`).test(Bx)) continue;
-                                     const ox = null !== (Kx = Ex.get(xx[1])) && void 0 !== Kx ? Kx : {};
-                                     ox[xx[2].toLowerCase()] = Bx, Ex.set(xx[1], ox), Hx.set(xx[1], [...null !== (rx = Hx.get(xx[1])) && void 0 !== rx ? rx : [], vx])
+                                     if (null === pp || "" === pp[1] || !new RegExp(`^${UH}$`).test(Op)) continue;
+                                     const Dp = null !== (Zp = op.get(pp[1])) && void 0 !== Zp ? Zp : {};
+                                     Dp[pp[2].toLowerCase()] = Op, op.set(pp[1], Dp), gp.set(pp[1], [...null !== (Tp = gp.get(pp[1])) && void 0 !== Tp ? Tp : [], zp])
```

#### 2169. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24245-L24247` → after: `L24650-L24652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24650-L24652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24650-L24652) · [Before (L24245-L24247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24245-L24247)

```diff
-                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${xx}\b|\{[^}]*\b${xx}\b|${xx}\b)|\(([^()]*\b)?${xx}\b[^()]*\)\s*=>`).test(Ex)) return !0;
-                               const fx = new Set(null !== (rx = Hx.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== rx ? rx : []),
-                                 cx = [...null !== (vx = Kx.messages) && void 0 !== vx ? vx : [], ...null !== (Bx = Kx.calls) && void 0 !== Bx ? Bx : []].flatMap((xx => {
+                               if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${pp}\b|\{[^}]*\b${pp}\b|${pp}\b)|\(([^()]*\b)?${pp}\b[^()]*\)\s*=>`).test(op)) return !0;
+                               const ap = new Set(null !== (Tp = gp.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== Tp ? Tp : []),
+                                 Bp = [...null !== (zp = Zp.messages) && void 0 !== zp ? zp : [], ...null !== (Op = Zp.calls) && void 0 !== Op ? Op : []].flatMap((pp => {
```

#### 2170. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24254` → after: `L24659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24659) · [Before (L24254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24254)

```diff
-                               return [...Kx.callbacks, ...null !== (ox = Kx.functions) && void 0 !== ox ? ox : []].some((Ex => {
+                               return [...Zp.callbacks, ...null !== (Dp = Zp.functions) && void 0 !== Dp ? Dp : []].some((op => {
```

#### 2171. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24256` → after: `L24661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24661) · [Before (L24256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24256)

```diff
-                                 return (fx.has(Ex.name) || cx.includes(Ex.name)) && ((null !== (Hx = Ex.params) && void 0 !== Hx ? Hx : []).includes(xx) || (null !== (Kx = null === (rx = Ex.body) || void 0 === rx ? void 0 : rx.locals) && void 0 !== Kx ? Kx : []).includes(xx))
+                                 return (ap.has(op.name) || Bp.includes(op.name)) && ((null !== (gp = op.params) && void 0 !== gp ? gp : []).includes(pp) || (null !== (Zp = null === (Tp = op.body) || void 0 === Tp ? void 0 : Tp.locals) && void 0 !== Zp ? Zp : []).includes(pp))
```

#### 2172. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24284` → after: `L24689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24689) · [Before (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24284)

```diff
-                                 const Hx = [...xx.matchAll(new RegExp(String.raw`\b${vy}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((xx => {
+                                 const gp = [...pp.matchAll(new RegExp(String.raw`\b${DG}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((pp => {
```

#### 2173. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24312` → after: `L24717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24717) · [Before (L24312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24312)

```diff
-                               for (const Sx of null !== (Zx = null === rx || void 0 === rx ? void 0 : rx.codeLines) && void 0 !== Zx ? Zx : []) {
+                               for (const Up of null !== (qp = null === Tp || void 0 === Tp ? void 0 : Tp.codeLines) && void 0 !== qp ? qp : []) {
```

#### 2174. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24333-L24336` → after: `L24738-L24741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24738-L24741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24738-L24741) · [Before (L24333-L24336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24333-L24336)

```diff
-                               const rx = new RegExp(String.raw`\bthe\s+(?:${Kx.join("|")})\b`, "gi");
-                               return xx.replace(Ex ? DM : wM, (xx => xx.replace(rx, (xx => {
-                                 const Ex = `the ${Hx}`;
-                                 return xx === xx.toUpperCase() ? Ex.toUpperCase() : /^The/.test(xx) ? `T${Ex.slice(1)}` : Ex
+                               const Tp = new RegExp(String.raw`\bthe\s+(?:${Zp.join("|")})\b`, "gi");
+                               return pp.replace(op ? MH : kH, (pp => pp.replace(Tp, (pp => {
+                                 const op = `the ${gp}`;
+                                 return pp === pp.toUpperCase() ? op.toUpperCase() : /^The/.test(pp) ? `T${op.slice(1)}` : op
```

#### 2175. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24370` → after: `L24775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24775) · [Before (L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24370)

```diff
-                                 jx = lM(hx.code, null !== (rx = hx.where) && void 0 !== rx ? rx : "", Px, Ex, Hx, Kx, vx);
+                                 Cp = wH(bp.code, null !== (Tp = bp.where) && void 0 !== Tp ? Tp : "", jp, op, gp, Zp, zp);
```

#### 2176. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24376` → after: `L24781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24781) · [Before (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24376)

```diff
-                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(Ex=arguments.length<=2?void 0:arguments[2])&&void 0!==Ex?Ex:""}${Hx}${arguments.length<=4?void 0:arguments[4]}${Kx}${arguments.length<=6?void 0:arguments[6]}${rx}${arguments.length<=8?vo … [truncated]
+                                   return `${arguments.length<=1?void 0:arguments[1]}${null!==(op=arguments.length<=2?void 0:arguments[2])&&void 0!==op?op:""}${gp}${arguments.length<=4?void 0:arguments[4]}${Zp}${arguments.length<=6?void 0:arguments[6]}${Tp}${arguments.length<=8?vo … [truncated]
```

#### 2177. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24397` → after: `L24802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24802) · [Before (L24397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24397)

```diff
-                                 const xx = [...Ex.playerText, ...(null !== (Sx = Ex.messages) && void 0 !== Sx ? Sx : []).map((xx => {
+                                 const pp = [...op.playerText, ...(null !== (Up = op.messages) && void 0 !== Up ? Up : []).map((pp => {
```

#### 2178. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24402-L24403` → after: `L24807-L24808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24807-L24808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24807-L24808) · [Before (L24402-L24403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24402-L24403)

```diff
-                                   })), null !== (dx = null === Hx || void 0 === Hx ? void 0 : Hx.gameText) && void 0 !== dx ? dx : ""].join("\n"),
-                                   Kx = ["exit", "finish line", "finish"].filter((Ex => !new RegExp(`\\b${Ex.split(" ")[0]}`, "i").test(xx)));
+                                   })), null !== (rp = null === gp || void 0 === gp ? void 0 : gp.gameText) && void 0 !== rp ? rp : ""].join("\n"),
+                                   Zp = ["exit", "finish line", "finish"].filter((op => !new RegExp(`\\b${op.split(" ")[0]}`, "i").test(pp)));
```

#### 2179. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24413` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24818) · [Before (L24413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24413)

```diff
-                               return 0 === Zx.length ? Bx : {
+                               return 0 === qp.length ? Op : {
```

#### 2180. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24418` → after: `L24823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24823) · [Before (L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24418)

```diff
-                             const kM = (0, Wv.n)("\\w");
+                             const uH = (0, fz.h)("\\w");
```

#### 2181. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24434` → after: `L24839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24839) · [Before (L24434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24434)

```diff
-                                 ox = null !== Bx && Bx.length >= 3 && !/^-?\d+$/.test(Bx) ? Bx : null,
+                                 Dp = null !== Op && Op.length >= 3 && !/^-?\d+$/.test(Op) ? Op : null,
```

#### 2182. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24436-L24438` → after: `L24841-L24843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24841-L24843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24841-L24843) · [Before (L24436-L24438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24436-L24438)

```diff
-                                 cx = null !== (Ex = null === (Hx = /(?:^|\s|:)(-?\d+)$/.exec(xx)) || void 0 === Hx ? void 0 : Hx[1]) && void 0 !== Ex ? Ex : null,
-                                 Tx = null === cx ? "" : `|([A-Za-z][\\w-]*)\\s+${Nv(cx)}(?![\\w]|\\.\\d)`,
-                                 px = `(${fx.join("|")})(?![\\w])${Tx}`,
+                                 Bp = null !== (op = null === (gp = /(?:^|\s|:)(-?\d+)$/.exec(pp)) || void 0 === gp ? void 0 : gp[1]) && void 0 !== op ? op : null,
+                                 Ip = null === Bp ? "" : `|([A-Za-z][\\w-]*)\\s+${pO(Bp)}(?![\\w]|\\.\\d)`,
+                                 lp = `(${ap.join("|")})(?![\\w])${Ip}`,
```

#### 2183. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24444-L24445` → after: `L24849-L24850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24849-L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24849-L24850) · [Before (L24444-L24445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24444-L24445)

```diff
-                                   atStart: new RegExp(`^(?:${px})`, "i"),
-                                   anywhere: new RegExp(`(?:${px})`, "gi")
+                                   atStart: new RegExp(`^(?:${lp})`, "i"),
+                                   anywhere: new RegExp(`(?:${lp})`, "gi")
```

#### 2184. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24508` → after: `L24913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24913) · [Before (L24508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24508)

```diff
-                               for (const Hx of (0, Wv.f)(xx, sM, (0, Wv.n)("\\w.,"))) {
+                               for (const gp of (0, fz.f)(pp, ou, (0, fz.h)("\\w.,"))) {
```

#### 2185. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24545` → after: `L24950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24950) · [Before (L24545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24545)

```diff
-                               }(Ex, xx)))))) && void 0 !== rx ? rx : null : 1 === Hx.length && BJ.test(Ex) ? Hx[0] : null
+                               }(op, pp)))))) && void 0 !== Tp ? Tp : null : 1 === gp.length && au.test(op) ? gp[0] : null
```

#### 2186. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24578` → after: `L24983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24983) · [Before (L24578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24578)

```diff
-                               return null !== Ex.word && null !== xx.number && OM(Ex.word, xx) ? `${Ex.word} ${xx.number}` : Ex.isValue && null !== xx.value ? xx.value : xx.plain
+                               return null !== op.word && null !== pp.number && tH(op.word, pp) ? `${op.word} ${pp.number}` : op.isValue && null !== pp.value ? pp.value : pp.plain
```

#### 2187. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24591` → after: `L24996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R24996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L24996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L24996) · [Before (L24591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24591)

```diff
-                               const Bx = null === Ex.to.number ? null : new RegExp(`^${Nv(Ex.to.number)}(?![\\w]|\\.\\d)`).exec(rx);
+                               const Op = null === op.to.number ? null : new RegExp(`^${pO(op.to.number)}(?![\\w]|\\.\\d)`).exec(Tp);
```

#### 2188. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24645` → after: `L25050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25050) · [Before (L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24645)

```diff
-                                   Xx = null !== (fx = null !== (cx = oJ(Fx, ux, Dx)) && void 0 !== cx ? cx : oJ(Fx, ux, aJ(Dx, Qx))) && void 0 !== fx ? fx : nx && 1 === Dx.length && 0 === KJ(Fx).length ? Dx[0] : null;
+                                   Mp = null !== (ap = null !== (Bp = Bu(kp, Vp, Lp)) && void 0 !== Bp ? Bp : Bu(kp, Vp, Ru(Lp, yp))) && void 0 !== ap ? ap : sp && 1 === Lp.length && 0 === zu(kp).length ? Lp[0] : null;
```

#### 2189. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24655-L24656` → after: `L25060-L25061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25060-L25061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25060-L25061) · [Before (L24655-L24656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24655-L24656)

```diff
-                                 })), Vx = SJ(YJ(null === Zx || void 0 === Zx ? void 0 : Zx.toLowerCase(), jx, Yx), Kx), Ix = dx + Px.indexOf(Yx) - (null !== (Tx = null === Rx || void 0 === Rx || null === (px = Rx[1]) || void 0 === px ? void 0 : px.length) && void 0 !== Tx ? Tx :  … [truncated]
-                                 let lx = `${Vx} `,
+                                 })), mp = du(ru(null === qp || void 0 === qp ? void 0 : qp.toLowerCase(), Cp, ip), Zp), Wp = rp + jp.indexOf(ip) - (null !== (Ip = null === Sp || void 0 === Sp || null === (lp = Sp[1]) || void 0 === lp ? void 0 : lp.length) && void 0 !== Ip ? Ip :  … [truncated]
+                                 let cp = `${mp} `,
```

#### 2190. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24659` → after: `L25064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25064) · [Before (L24659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24659)

```diff
-                                 if (null !== gx) lx = `${Vx} ${gx.text} after ${bx.slice(0,qx.length)}`, yx = Gx + Ax.length + qx.length + gx.length, Ux = yx;
+                                 if (null !== Xp) cp = `${mp} ${Xp.text} after ${Ap.slice(0,np.length)}`, Gp = dp + Fp.length + np.length + Xp.length, wp = Gp;
```

#### 2191. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24666` → after: `L25071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25071) · [Before (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24666)

```diff
-                                     lx = `${Vx} ${Ex.slice(Hx[0].length,Hx[0].length+Kx.length)} after ${xx}`, yx = Gx + xx.length + Hx[0].length + Kx.length, Ux = yx
+                                     cp = `${mp} ${op.slice(gp[0].length,gp[0].length+Zp.length)} after ${pp}`, Gp = dp + pp.length + gp[0].length + Zp.length, wp = Gp
```

#### 2192. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24669` → after: `L25074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25074) · [Before (L24669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24669)

```diff
-                                     lx = `${Vx} ${/^[a-z][a-z_]*$/.test(xx)&&new RegExp(`\\bthe\\s+${Nv(xx)}\\b`,"i").test(Fx)?"the ":""}${xx} after `, yx = Gx
+                                     cp = `${mp} ${/^[a-z][a-z_]*$/.test(pp)&&new RegExp(`\\bthe\\s+${pO(pp)}\\b`,"i").test(kp)?"the ":""}${pp} after `, Gp = dp
```

#### 2193. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24695` → after: `L25100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25100) · [Before (L24695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24695)

```diff
-                                     Rx = null === Gx ? oJ(Yx, dx, ux) : null !== (fx = Ex.find((xx => ax.some((Ex => vJ(Ex, xx)))))) && void 0 !== fx ? fx : null;
+                                     Sp = null === dp ? Bu(ip, rp, Vp) : null !== (ap = op.find((pp => vp.some((op => Du(op, pp)))))) && void 0 !== ap ? ap : null;
```

#### 2194. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24698-L24700` → after: `L25103-L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25103-L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25103-L25105) · [Before (L24698-L24700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24698-L24700)

```diff
-                                     Ax = /[_:]/.test(Rx.to.plain) ? `\`${Rx.step.to}\`` : Rx.to.plain,
-                                     bx = `${SJ(YJ(void 0,void 0,Px),Kx)} ${null===tx?Ax:dJ(Rx.to,tx)}`,
-                                     Qx = Zx - (null !== (cx = null === Gx || void 0 === Gx || null === (Tx = Gx[1]) || void 0 === Tx ? void 0 : Tx.length) && void 0 !== cx ? cx : 0);
+                                     Fp = /[_:]/.test(Sp.to.plain) ? `\`${Sp.step.to}\`` : Sp.to.plain,
+                                     Ap = `${du(ru(void 0,void 0,jp),Zp)} ${null===Rp?Fp:Vu(Sp.to,Rp)}`,
+                                     yp = qp - (null !== (Bp = null === dp || void 0 === dp || null === (Ip = dp[1]) || void 0 === Ip ? void 0 : Ip.length) && void 0 !== Bp ? Bp : 0);
```

#### 2195. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24737` → after: `L25142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25142) · [Before (L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24737)

```diff
-                                     px = bJ.test((0, Wv.v)((0, Wv.v)(fx, rx.to.anywhere, kM, MM), rx.from.anywhere, kM, MM));
+                                     lp = su.test((0, fz.t)((0, fz.t)(ap, Tp.to.anywhere, uH, YH), Tp.from.anywhere, uH, YH));
```

#### 2196. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24764` → after: `L25169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25169) · [Before (L24764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24764)

```diff
-                               return `${(Hx>DJ/2?Ex.slice(0,Hx):Ex).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+                               return `${(gp>Mu/2?op.slice(0,gp):op).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2197. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24788` → after: `L25193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25193) · [Before (L24788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24788)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${qJ}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${mu}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:ne … [truncated]
```

#### 2198. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24800` → after: `L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25205) · [Before (L24800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24800)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${XJ}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${qJ}(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${Xu}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${mu}(?!\w)\s*`, "i"),
```

#### 2199. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24812` → after: `L25217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25217) · [Before (L24812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24812)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${XJ}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${XJ}dies?)(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Xu}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${Xu}dies?)(?!\w)\s*`, "i"),
```

#### 2200. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24825` → after: `L25230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25230) · [Before (L24825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24825)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${XJ}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${Xu}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2201. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24837` → after: `L25242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25242) · [Before (L24837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24837)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${XJ}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Xu}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2202. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24849` → after: `L25254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25254) · [Before (L24849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24849)

```diff
-                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${XJ}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+                               ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${Xu}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2203. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24859` → after: `L25264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25264) · [Before (L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24859)

```diff
-                               return /[|&?=<>!,]/.test(Ex) ? `(${Ex})` : Ex
+                               return /[|&?=<>!,]/.test(op) ? `(${op})` : op
```

#### 2204. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24865` → after: `L25270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25270) · [Before (L24865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24865)

```diff
-                               return null !== (Ex = null !== (Hx = null === (Kx = /^(.+)\.toString\(\)$/.exec(vx)) || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Hx ? Hx : null === (rx = /^String\((.+)\)$/.exec(vx)) || void 0 === rx ? void 0 : rx[1]) && void 0 !== Ex ? Ex : xx
+                               return null !== (op = null !== (gp = null === (Zp = /^(.+)\.toString\(\)$/.exec(zp)) || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== gp ? gp : null === (Tp = /^String\((.+)\)$/.exec(zp)) || void 0 === Tp ? void 0 : Tp[1]) && void 0 !== op ? op : pp
```

#### 2205. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24875` → after: `L25280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25280) · [Before (L24875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24875)

```diff
-                                 return "literal" in Hx && new RegExp(String.raw`\b${Ex}\s*[:#]?\s*$`, "i").test(Hx.literal) && void 0 !== rx && "code" in rx
+                                 return "literal" in gp && new RegExp(String.raw`\b${op}\s*[:#]?\s*$`, "i").test(gp.literal) && void 0 !== Tp && "code" in Tp
```

#### 2206. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24900` → after: `L25305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25305) · [Before (L24900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24900)

```diff
-                               if (ey(rx) && /\p{L}{2}/u.test(rx)) return `"${gJ(rx)}"`;
+                               if (QG(Tp) && /\p{L}{2}/u.test(Tp)) return `"${Wu(Tp)}"`;
```

#### 2207. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24904` → after: `L25309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25309) · [Before (L24904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24904)

```diff
-                               }(vx) ? `\`${vx}\`` : null
+                               }(zp) ? `\`${zp}\`` : null
```

#### 2208. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24909` → after: `L25314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25314) · [Before (L24909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24909)

```diff
-                               const rx = (null !== (Kx = xx.messages) && void 0 !== Kx ? Kx : []).filter((xx => Ex.isMessage(xx) && (null === Hx || VJ(xx.where).includes(Hx)))),
+                               const Tp = (null !== (Zp = pp.messages) && void 0 !== Zp ? Zp : []).filter((pp => op.isMessage(pp) && (null === gp || cu(pp.where).includes(gp)))),
```

#### 2209. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24931` → after: `L25336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25336) · [Before (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24931)

```diff
-                                               '"' === Bx || "'" === Bx ? Kx = Bx : "([{".includes(Bx) ? Hx++ : ")]}".includes(Bx) ? Hx-- : "+" === Bx && 0 === Hx && (Ex.push(xx.slice(rx, vx).trim()), rx = vx + 1)
+                                               '"' === Op || "'" === Op ? Zp = Op : "([{".includes(Op) ? gp++ : ")]}".includes(Op) ? gp-- : "+" === Op && 0 === gp && (op.push(pp.slice(Tp, zp).trim()), Tp = zp + 1)
```

#### 2210. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24934` → after: `L25339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25339) · [Before (L24934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24934)

```diff
-                                           return Ex.push(xx.slice(rx).trim()), Ex.every((xx => "" !== xx)) ? Ex : null
+                                           return op.push(pp.slice(Tp).trim()), op.every((pp => "" !== pp)) ? op : null
```

#### 2211. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24942-L24943` → after: `L25347-L25348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25347-L25348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25347-L25348) · [Before (L24942-L24943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24942-L24943)

```diff
-                                         }))) && void 0 !== Ex ? Ex : null
-                                       }(null !== (Hx = null === Kx || void 0 === Kx ? void 0 : Kx[1]) && void 0 !== Hx ? Hx : Ex);
+                                         }))) && void 0 !== op ? op : null
+                                       }(null !== (gp = null === Zp || void 0 === Zp ? void 0 : Zp[1]) && void 0 !== gp ? gp : op);
```

#### 2212. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24955` → after: `L25360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25360) · [Before (L24955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24955)

```diff
-                                   } = Bx[0], Tx = Kx.indexOf(ox, rx[0].length), px = null !== (Ex = null === (Hx = /["']/.exec(ox)) || void 0 === Hx ? void 0 : Hx[0]) && void 0 !== Ex ? Ex : '"';
+                                   } = Op[0], Ip = Zp.indexOf(Dp, Tp[0].length), lp = null !== (op = null === (gp = /["']/.exec(Dp)) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : '"';
```

#### 2213. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24974` → after: `L25379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25379) · [Before (L24974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24974)

```diff
-                               return new Set([...xx.callbacks, ...null !== (Ex = xx.functions) && void 0 !== Ex ? Ex : []].map((xx => {
+                               return new Set([...pp.callbacks, ...null !== (op = pp.functions) && void 0 !== op ? op : []].map((pp => {
```

#### 2214. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L24989` → after: `L25394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25394) · [Before (L24989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L24989)

```diff
-                               if (null === Kx || null === rx || qU.test(null !== (Hx = rx[1]) && void 0 !== Hx ? Hx : "") || iJ.test(Kx.text)) return null;
+                               if (null === Zp || null === Tp || mw.test(null !== (gp = Tp[1]) && void 0 !== gp ? gp : "") || fu.test(Zp.text)) return null;
```

#### 2215. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25004` → after: `L25409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25409) · [Before (L25004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25004)

```diff
-                                   const rx = null !== (Ex = null === (Hx = xx.ideaPlace) || void 0 === Hx ? void 0 : Hx.exec(Bx)) && void 0 !== Ex ? Ex : null;
+                                   const Tp = null !== (op = null === (gp = pp.ideaPlace) || void 0 === gp ? void 0 : gp.exec(Op)) && void 0 !== op ? op : null;
```

#### 2216. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25007` → after: `L25412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25412) · [Before (L25007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25007)

```diff
-                                     number: null !== (Kx = rx[1]) && void 0 !== Kx ? Kx : null,
+                                     number: null !== (Zp = Tp[1]) && void 0 !== Zp ? Zp : null,
```

#### 2217. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25025-L25027` → after: `L25430-L25432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25430-L25432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25430-L25432) · [Before (L25025-L25027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25025-L25027)

```diff
-                               const jx = null === hx ? "" : `at ${px.numberWord} ${hx} `,
-                                 Yx = `hange your ${px.noun} message (${Zx}) so ${jx}it also ${cx.verb} ${cx.after}`;
-                               return `${Kx.head}${/^[A-Z]/.test(Kx.text)?"C":"c"}${Yx}`
+                               const Cp = null === bp ? "" : `at ${lp.numberWord} ${bp} `,
+                                 ip = `hange your ${lp.noun} message (${qp}) so ${Cp}it also ${Bp.verb} ${Bp.after}`;
+                               return `${Zp.head}${/^[A-Z]/.test(Zp.text)?"C":"c"}${ip}`
```

#### 2218. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25087` → after: `L25492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25492) · [Before (L25087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25087)

```diff
-                                     player: "broadcastMessage" === vx[3] ? null : null !== (Ex = Bx[0]) && void 0 !== Ex ? Ex : null,
+                                     player: "broadcastMessage" === zp[3] ? null : null !== (op = Op[0]) && void 0 !== op ? op : null,
```

#### 2219. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25089` → after: `L25494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25494) · [Before (L25089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25089)

```diff
-                                     condition: null !== (Hx = vx[2]) && void 0 !== Hx ? Hx : null,
+                                     condition: null !== (gp = zp[2]) && void 0 !== gp ? gp : null,
```

#### 2220. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25098-L25099` → after: `L25503-L25504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25503-L25504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25503-L25504) · [Before (L25098-L25099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25098-L25099)

```diff
-                                   const Kx = null === xx.mention ? "join" === xx.kind && "onPlayerJoin" === jx : xx.mention.test(Yx),
-                                     rx = (null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : []).filter((Ex => xx.isMessage(Ex) && VJ(Ex.where).includes(jx)));
+                                   const Zp = null === pp.mention ? "join" === pp.kind && "onPlayerJoin" === Cp : pp.mention.test(ip),
+                                     Tp = (null !== (gp = op.messages) && void 0 !== gp ? gp : []).filter((op => pp.isMessage(op) && cu(op.where).includes(Cp)));
```

#### 2221. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25123-L25124` → after: `L25528-L25529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25528-L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25528-L25529) · [Before (L25123-L25124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25123-L25124)

```diff
-                                 bx = null !== Gx.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${Gx.numberWord}s?\b`, "i").test(Yx),
-                                 Qx = null === Gx.numberWord || bx ? new Set : new Set(EB(Yx).filter((xx => !/\d\s*%/.test(xx))).flatMap((xx => [...xx.matchAll(new RegExp(String.raw`\b${Gx.numberWord}\s*:?\s*(\d{1,3})\b${qJ}`, "gi"))].map((xx => xx[1])))));
+                                 Ap = null !== dp.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${dp.numberWord}s?\b`, "i").test(ip),
+                                 yp = null === dp.numberWord || Ap ? new Set : new Set(TO(ip).filter((pp => !/\d\s*%/.test(pp))).flatMap((pp => [...pp.matchAll(new RegExp(String.raw`\b${dp.numberWord}\s*:?\s*(\d{1,3})\b${mu}`, "gi"))].map((pp => pp[1])))));
```

#### 2222. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25126` → after: `L25531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25531) · [Before (L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25126)

```diff
-                               const nx = null !== (Hx = null === Ax || void 0 === Ax ? void 0 : Ax[2]) && void 0 !== Hx ? Hx : 1 === Qx.size ? [...Qx][0] : null;
+                               const sp = null !== (gp = null === Fp || void 0 === Fp ? void 0 : Fp[2]) && void 0 !== gp ? gp : 1 === yp.size ? [...yp][0] : null;
```

#### 2223. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25135` → after: `L25540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25540) · [Before (L25135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25135)

```diff
-                               })) && xe.test(xx), qx = null !== (Kx = Gx.mention) && void 0 !== Kx ? Kx : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+                               })) && gY.test(pp), np = null !== (Zp = dp.mention) && void 0 !== Zp ? Zp : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2224. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25139-L25141` → after: `L25544-L25546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25544-L25546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25544-L25546) · [Before (L25139-L25141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25139-L25141)

```diff
-                                     Hx = null === Ex ? xx : xx.slice(Ex[0].length),
-                                     Kx = (null === Ex ? (0, Wv.w)(Hx, /\s+(?=[A-Z`"])/g, (0, Wv.u)(".!?")) : [Hx]).some((xx => {
-                                       const Ex = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(xx) ? `${gx} ${xx}` : xx;
+                                     gp = null === op ? pp : pp.slice(op[0].length),
+                                     Zp = (null === op ? (0, fz.v)(gp, /\s+(?=[A-Z`"])/g, (0, fz.q)(".!?")) : [gp]).some((pp => {
+                                       const op = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(pp) ? `${Xp} ${pp}` : pp;
```

#### 2225. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25155` → after: `L25560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25560) · [Before (L25155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25155)

```diff
-                                       literal: `${Kx}${/[.!?]$/.test(Kx)||""===Kx?" ":". "}${Ex}`
+                                       literal: `${Zp}${/[.!?]$/.test(Zp)||""===Zp?" ":". "}${op}`
```

#### 2226. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25159` → after: `L25564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25564) · [Before (L25159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25159)

```diff
-                                     literal: `. ${Ex}`
+                                     literal: `. ${op}`
```

#### 2227. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25172-L25173` → after: `L25577-L25578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25577-L25578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25577-L25578) · [Before (L25172-L25173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25172-L25173)

```diff
-                                 Ux = `${Dx.line.slice(0,Dx.start)}${Dx.isList?`[${yx}]`:yx}${Dx.line.slice(Dx.end)}`,
-                                 kx = null === nx ? Px.map((xx => xx === Zx.line ? `${Zx.indent}${Ux}` : xx)) : [`${Zx.indent}if (${null!==(rx=null===(vx=Zx.condition)||void 0===vx?void 0:vx.trim())&&void 0!==rx?rx:`${yJ(UJ(tx))} === ${nx}`}) ${Ux}`, `${Zx.indent}else ${Dx.line}`] … [truncated]
+                                 wp = `${Lp.line.slice(0,Lp.start)}${Lp.isList?`[${Gp}]`:Gp}${Lp.line.slice(Lp.end)}`,
+                                 Pp = null === sp ? jp.map((pp => pp === qp.line ? `${qp.indent}${wp}` : pp)) : [`${qp.indent}if (${null!==(Tp=null===(zp=qp.condition)||void 0===zp?void 0:zp.trim())&&void 0!==Tp?Tp:`${Pu(Hu(Rp))} === ${sp}`}) ${wp}`, `${qp.indent}else ${Lp.line}`] … [truncated]
```

#### 2228. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25175` → after: `L25580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25580) · [Before (L25175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25175)

```diff
-                                 Jx = Vx ? `Change your ${Gx.noun} message (${wx}) to "${Zx.words}"${Mx}` : `Change your ${Gx.noun} message (${wx}) so ${null===nx?"":`at ${Gx.numberWord} ${nx} `}it also says "${Zx.words}"${Mx}`,
+                                 Yp = mp ? `Change your ${dp.noun} message (${Jp}) to "${qp.words}"${Hp}` : `Change your ${dp.noun} message (${Jp}) so ${null===sp?"":`at ${dp.numberWord} ${sp} `}it also says "${qp.words}"${Hp}`,
```

#### 2229. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25194` → after: `L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25599) · [Before (L25194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25194)

```diff
-                               const Kx = null !== (Hx = null === Ex || void 0 === Ex ? void 0 : Ex.messages) && void 0 !== Hx ? Hx : [];
+                               const Zp = null !== (gp = null === op || void 0 === op ? void 0 : op.messages) && void 0 !== gp ? gp : [];
```

#### 2230. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25219` → after: `L25624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25624) · [Before (L25219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25219)

```diff
-                                 return Be(null !== rx && void 0 !== rx ? rx : vx, void 0 === Bx ? fx ? "players coming back" : "keeping players" : fx ? "how many players come back" : "how many players stay")
+                                 return aY(null !== Tp && void 0 !== Tp ? Tp : zp, void 0 === Op ? ap ? "players coming back" : "keeping players" : ap ? "how many players come back" : "how many players stay")
```

#### 2231. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25233-L25234` → after: `L25638-L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25638-L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25638-L25639) · [Before (L25233-L25234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25233-L25234)

```diff
-                                   const rx = null !== (Hx = xx.match(Te)) && void 0 !== Hx ? Hx : [],
-                                     vx = null !== (Kx = Ex.match(Te)) && void 0 !== Kx ? Kx : [],
+                                   const Tp = null !== (gp = pp.match(bY)) && void 0 !== gp ? gp : [],
+                                     zp = null !== (Zp = op.match(bY)) && void 0 !== Zp ? Zp : [],
```

#### 2232. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25247` → after: `L25652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25652) · [Before (L25247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25247)

```diff
-                                   return "" === fx ? ox : [...ox, fx]
+                                   return "" === ap ? Dp : [...Dp, ap]
```

#### 2233. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25272` → after: `L25677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25677) · [Before (L25272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25272)

```diff
-                                   rx.set(Tx.name, (null !== (vx = rx.get(Tx.name)) && void 0 !== vx ? vx : 0) + 1)
+                                   Tp.set(Ip.name, (null !== (zp = Tp.get(Ip.name)) && void 0 !== zp ? zp : 0) + 1)
```

#### 2234. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25280-L25281` → after: `L25685-L25686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25685-L25686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25685-L25686) · [Before (L25280-L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25280-L25281)

```diff
-                                     hx = null !== (Bx = Tx.usedIn) && void 0 !== Bx ? Bx : "",
-                                     Px = void 0 === vx ? null : null !== (ox = Jh(vx)) && void 0 !== ox ? ox : null;
+                                     bp = null !== (Op = Ip.usedIn) && void 0 !== Op ? Op : "",
+                                     jp = void 0 === zp ? null : null !== (Dp = Pb(zp)) && void 0 !== Dp ? Dp : null;
```

#### 2235. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25288` → after: `L25693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25693) · [Before (L25288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25288)

```diff
-                                     value: null !== (fx = null === vx || void 0 === vx ? void 0 : vx.value) && void 0 !== fx ? fx : xx,
+                                     value: null !== (ap = null === zp || void 0 === zp ? void 0 : zp.value) && void 0 !== ap ? ap : pp,
```

#### 2236. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25290` → after: `L25695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25695) · [Before (L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25290)

```diff
-                                     codeKind: null === jx ? Px : null,
+                                     codeKind: null === Cp ? jp : null,
```

#### 2237. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25292` → after: `L25697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25697) · [Before (L25292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25292)

```diff
-                                     hazard: null !== (cx = null === jx || void 0 === jx ? void 0 : jx.hazard) && void 0 !== cx ? cx : null,
+                                     hazard: null !== (Bp = null === Cp || void 0 === Cp ? void 0 : Cp.hazard) && void 0 !== Bp ? Bp : null,
```

#### 2238. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25300` → after: `L25705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25705) · [Before (L25300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25300)

```diff
-                               }(vx), jx), dx = GP(Zw(vx), jx), Gx = null !== (Hx = null === Bx || void 0 === Bx ? void 0 : Bx.places) && void 0 !== Hx ? Hx : ce, ux = null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.grounds) && void 0 !== Kx ? Kx : null, ax = (() => {
+                               }(zp), Cp), rp = Uj(lJ(zp), Cp), dp = null !== (gp = null === Op || void 0 === Op ? void 0 : Op.places) && void 0 !== gp ? gp : lY, Vp = null !== (Zp = null === ap || void 0 === ap ? void 0 : ap.grounds) && void 0 !== Zp ? Zp : null, vp = (() => {
```

#### 2239. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25321` → after: `L25726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25726) · [Before (L25321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25321)

```diff
-                                         const Ex = (null !== (rx = Kx.get(xx.name)) && void 0 !== rx ? rx : []).filter((xx => JSON.stringify(xx.selection) !== JSON.stringify(Yx.selection)));
+                                         const op = (null !== (Tp = Zp.get(pp.name)) && void 0 !== Tp ? Tp : []).filter((pp => JSON.stringify(pp.selection) !== JSON.stringify(ip.selection)));
```

#### 2240. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25333` → after: `L25738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25738) · [Before (L25333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25333)

```diff
-                                     const [Bx, [ox]] = vx[0], fx = new RegExp(`${Nv(Bx)}(?![\\w$])`);
+                                     const [Op, [Dp]] = zp[0], ap = new RegExp(`${pO(Op)}(?![\\w$])`);
```

#### 2241. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25347` → after: `L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25752) · [Before (L25347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25347)

```diff
-                                       if (cx || !Tx || /^\s*[#|]/.test(Sx) || zd.test(Sx) || 0 === (0, Wv.f)(Sx.replace(/\[\[[^\]\n]+\]\]/g, " "), fx, Wv.p).length) continue;
+                                       if (Bp || !Ip || /^\s*[#|]/.test(Up) || hr.test(Up) || 0 === (0, fz.f)(Up.replace(/\[\[[^\]\n]+\]\]/g, " "), ap, fz.l).length) continue;
```

#### 2242. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25352` → after: `L25757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25757) · [Before (L25352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25352)

```diff
-                                       const Ex = null !== (hx = null === (Px = Wd.exec(Sx)) || void 0 === Px ? void 0 : Px[0].length) && void 0 !== hx ? hx : 0,
+                                       const op = null !== (bp = null === (jp = Er.exec(Up)) || void 0 === jp ? void 0 : jp[0].length) && void 0 !== bp ? bp : 0,
```

#### 2243. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25360` → after: `L25765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25765) · [Before (L25360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25360)

```diff
-                                         vx = rx + (null !== (Zx = null === (jx = nn.exec(Sx.slice(rx))) || void 0 === jx ? void 0 : jx[0].length) && void 0 !== Zx ? Zx : 0),
+                                         zp = Tp + (null !== (qp = null === (Cp = ys.exec(Up.slice(Tp))) || void 0 === Cp ? void 0 : Cp[0].length) && void 0 !== qp ? qp : 0),
```

#### 2244. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25362-L25363` → after: `L25767-L25768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25767-L25768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25767-L25768) · [Before (L25362-L25363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25362-L25363)

```diff
-                                         dx = `${wn(ox)} [[Heatmap]].`;
-                                       return px[Yx] = `${Sx.slice(0,vx)}${Bx} ${dx}${Sx.slice(vx)}`, {
+                                         rp = `${ss(Dp)} [[Heatmap]].`;
+                                       return lp[ip] = `${Up.slice(0,zp)}${Op} ${rp}${Up.slice(zp)}`, {
```

#### 2245. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25379` → after: `L25784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25784) · [Before (L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25379)

```diff
-                                   }(fx.markdown, [...null !== hx && void 0 !== hx ? hx : [], ...null !== Px && void 0 !== Px ? Px : []], vx);
+                                   }(ap.markdown, [...null !== bp && void 0 !== bp ? bp : [], ...null !== jp && void 0 !== jp ? jp : []], zp);
```

#### 2246. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25387-L25389` → after: `L25792-L25794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25792-L25794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25792-L25794) · [Before (L25387-L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25387-L25389)

```diff
-                                 const xx = [...(null !== px && void 0 !== px ? px : []).flatMap((xx => [xx.reason, xx.typical])), ...ax.repairs.map((xx => xx.to))];
-                                 return hd(cx, null === Tx ? xx : [Tx.change, ...xx])
-                               })(), tx = new Set((null !== px && void 0 !== px ? px : []).flatMap((xx => "good" === xx.verdict ? [xx.key] : []))), Ax = LY(ox), bx = function(xx, Ex) {
+                                 const pp = [...(null !== lp && void 0 !== lp ? lp : []).flatMap((pp => [pp.reason, pp.typical])), ...vp.repairs.map((pp => pp.to))];
+                                 return br(Bp, null === Ip ? pp : [Ip.change, ...pp])
+                               })(), Rp = new Set((null !== lp && void 0 !== lp ? lp : []).flatMap((pp => "good" === pp.verdict ? [pp.key] : []))), Fp = xi(Dp), Ap = function(pp, op) {
```

#### 2247. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25397-L25398` → after: `L25802-L25803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25802-L25803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25802-L25803) · [Before (L25397-L25398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25397-L25398)

```diff
-                                     return `${Ex} ${Hx}`
-                                   })), ...(null !== (Hx = Ex.calls) && void 0 !== Hx ? Hx : []).flatMap((xx => {
+                                     return `${op} ${gp}`
+                                   })), ...(null !== (gp = op.calls) && void 0 !== gp ? gp : []).flatMap((pp => {
```

#### 2248. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25403` → after: `L25808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25808) · [Before (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25403)

```diff
-                                   })), ...(null !== (Kx = Ex.messages) && void 0 !== Kx ? Kx : []).map((xx => {
+                                   })), ...(null !== (Zp = op.messages) && void 0 !== Zp ? Zp : []).map((pp => {
```

#### 2249. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25414-L25415` → after: `L25819-L25820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25819-L25820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25819-L25820) · [Before (L25414-L25415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25414-L25415)

```diff
-                                     return [Ex, ...Hx, null !== Kx && void 0 !== Kx ? Kx : ""]
-                                   })), ...(null !== (rx = Ex.functions) && void 0 !== rx ? rx : []).map((xx => {
+                                     return [op, ...gp, null !== Zp && void 0 !== Zp ? Zp : ""]
+                                   })), ...(null !== (Tp = op.functions) && void 0 !== Tp ? Tp : []).map((pp => {
```

#### 2250. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25423` → after: `L25828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25828) · [Before (L25423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25423)

```diff
-                                   text: `${xx.gameText}\n${vx.toLowerCase()}${Bx===vx?"":`\n${Bx.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
+                                   text: `${pp.gameText}\n${zp.toLowerCase()}${Op===zp?"":`\n${Op.toLowerCase()}`}`.replace(/([a-z\d])[\u2019'](?=[a-z])/g, "$1"),
```

#### 2251. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25426` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25831) · [Before (L25426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25426)

```diff
-                               }(ux, vx), Qx = ax.markdown, nx = null === fx ? Qx : II(Qx, fx, tx, "young" === ox, Rx).markdown, wx = Ax ? CQ(nx, (Dx = Bx, null === Dx ? [] : [...Dx.flowSteps, ...Dx.progressSteps].flatMap((xx => {
+                               }(Vp, zp), yp = vp.markdown, sp = null === ap ? yp : GW(yp, ap, Rp, "young" === Dp, Sp).markdown, Jp = Fp ? fy(sp, (Lp = Op, null === Lp ? [] : [...Lp.flowSteps, ...Lp.progressSteps].flatMap((pp => {
```

#### 2252. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25445` → after: `L25850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25850) · [Before (L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25445)

```diff
-                                     markdown: 0 === rx.length ? xx : vx,
+                                     markdown: 0 === Tp.length ? pp : zp,
```

#### 2253. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25474` → after: `L25879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25879) · [Before (L25474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25474)

```diff
-                                     return `${xx.slice(0,rx.end)}${Bx}${xx.slice(vx)}`
+                                     return `${pp.slice(0,Tp.end)}${Op}${pp.slice(zp)}`
```

#### 2254. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25512` → after: `L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25917) · [Before (L25512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25512)

```diff
-                                     markdown: 0 === Ex.length ? xx : Hx,
+                                     markdown: 0 === op.length ? pp : gp,
```

#### 2255. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25529` → after: `L25934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25934) · [Before (L25529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25529)

```diff
-                                       const Ex = `the ${xx}`;
+                                       const op = `the ${pp}`;
```

#### 2256. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25540` → after: `L25945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25945) · [Before (L25540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25540)

```diff
-                                     of Hx) rx = (0, Wv.v)(rx, new RegExp(`(${Nv(vx)})(?![\\w-])`, "gi"), (0, Wv.n)("\\w-"), (xx => {
+                                     of gp) Tp = (0, fz.t)(Tp, new RegExp(`(${pO(zp)})(?![\\w-])`, "gi"), (0, fz.h)("\\w-"), (pp => {
```

#### 2257. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25542` → after: `L25947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25947) · [Before (L25542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25542)

```diff
-                                     return /^T/.test(Ex) ? `T${Bx.slice(1)}` : Bx
+                                     return /^T/.test(op) ? `T${Op.slice(1)}` : Op
```

#### 2258. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25549` → after: `L25954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25954) · [Before (L25549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25549)

```diff
-                                 Ix = [...null !== hx && void 0 !== hx ? hx : [], ...null !== Px && void 0 !== Px ? Px : []].flatMap((xx => "deaths" === xx.kind ? [xx.square] : [])),
+                                 Wp = [...null !== bp && void 0 !== bp ? bp : [], ...null !== jp && void 0 !== jp ? jp : []].flatMap((pp => "deaths" === pp.kind ? [pp.square] : [])),
```

#### 2259. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25554` → after: `L25959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25959) · [Before (L25554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25554)

```diff
-                                     Ap: []
+                                     Ol: []
```

#### 2260. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25580` → after: `L25985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25985) · [Before (L25580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25580)

```diff
-                                     Ap: []
+                                     Ol: []
```

#### 2261. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25583` → after: `L25988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R25988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L25988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L25988) · [Before (L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25583)

```diff
-                                     Ap: Kx
+                                     Ol: Zp
```

#### 2262. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25607` → after: `L26012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26012) · [Before (L25607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25607)

```diff
-                                     ox = `${null!==Hx&&void 0!==Hx?Hx:""}\n${Bx}\n${Bx.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+                                     Dp = `${null!==gp&&void 0!==gp?gp:""}\n${Op}\n${Op.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2263. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25616` → after: `L26021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26021) · [Before (L25616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25616)

```diff
-                                 }(yx, vx, null !== (rx = null === bx || void 0 === bx ? void 0 : bx.text) && void 0 !== rx ? rx : null, Ux).markdown,
+                                 }(Gp, zp, null !== (Tp = null === Ap || void 0 === Ap ? void 0 : Ap.text) && void 0 !== Tp ? Tp : null, wp).markdown,
```

#### 2264. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25620` → after: `L26025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26025) · [Before (L25620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25620)

```diff
-                                       if (null === Ex || void 0 === Ex || xx.length > zv || 0 === (null !== (Hx = Ex.messages) && void 0 !== Hx ? Hx : []).length) return {
+                                       if (null === op || void 0 === op || pp.length > Nz || 0 === (null !== (gp = op.messages) && void 0 !== gp ? gp : []).length) return {
```

#### 2265. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25670` → after: `L26075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26075) · [Before (L25670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25670)

```diff
-                                         if (null !== xx && nf(xx.text)) rx = null !== (fx = Hx.get("fixFirst")) && void 0 !== fx ? fx : [], Hx.set("fixFirst", rx), rx.push(px);
+                                         if (null !== pp && sa(pp.text)) Tp = null !== (ap = gp.get("fixFirst")) && void 0 !== ap ? ap : [], gp.set("fixFirst", Tp), Tp.push(lp);
```

#### 2266. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25673` → after: `L26078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26078) · [Before (L25673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25673)

```diff
-                                           vx ??= xx.style, If(xx.text) === wf(Px, !0).toLowerCase() && Kx.add(Px), rx = null !== (cx = Hx.get(Px)) && void 0 !== cx ? cx : [], Hx.set(Px, rx), rx.length > 0 && rx.push(Uf)
+                                           zp ??= pp.style, Wa(pp.text) === Ja(jp, !0).toLowerCase() && Zp.add(jp), Tp = null !== (Bp = gp.get(jp)) && void 0 !== Bp ? Bp : [], gp.set(jp, Tp), Tp.length > 0 && Tp.push(wa)
```

#### 2267. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25692` → after: `L26097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26097) · [Before (L25692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25692)

```diff
-                                     rx = null === Kx || null === vx ? Kx : {
+                                     Tp = null === Zp || null === zp ? Zp : {
```

#### 2268. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25755` → after: `L26160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26160) · [Before (L25755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25755)

```diff
-                                       return null === xx || 0 === Hx.length ? xx : {
+                                       return null === pp || 0 === gp.length ? pp : {
```

#### 2269. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25759` → after: `L26164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26164) · [Before (L25759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25759)

```diff
-                                     }(null !== (xx = null === fx || void 0 === fx ? void 0 : fx.grounds) && void 0 !== xx ? xx : null, ax.repairs),
+                                     }(null !== (pp = null === ap || void 0 === ap ? void 0 : ap.grounds) && void 0 !== pp ? pp : null, vp.repairs),
```

#### 2270. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25793` → after: `L26198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26198) · [Before (L25793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25793)

```diff
-                                         Hx = null === Bx ? Ex : qG(Ex, Bx, Rx).markdown;
+                                         gp = null === Op ? op : nd(op, Op, Sp).markdown;
```

#### 2271. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25850` → after: `L26255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26255) · [Before (L25850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25850)

```diff
-                                         markdown: 0 === Kx.length ? xx : rx.join("\n"),
+                                         markdown: 0 === Zp.length ? pp : Tp.join("\n"),
```

#### 2272. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25860` → after: `L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26265) · [Before (L25860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25860)

```diff
-                                     layout: 0 === Ex ? Mx : {
+                                     layout: 0 === op ? Hp : {
```

#### 2273. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25895` → after: `L26300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26300) · [Before (L25895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25895)

```diff
-                                 Cx = null === Rx || null === Lx || null === zx || zx === Lx ? Rx : hd(Rx, pe(Lx, zx));
+                                 Np = null === Sp || null === Ep || null === fp || fp === Ep ? Sp : br(Sp, jY(Ep, fp));
```

#### 2274. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25939` → after: `L26344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26344) · [Before (L25939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25939)

```diff
-                               return new RegExp(`(?:^|[^\\w$])${Nv(Ex)}(?![\\w$])`, "i").test(xx)
+                               return new RegExp(`(?:^|[^\\w$])${pO(op)}(?![\\w$])`, "i").test(pp)
```

#### 2275. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25947` → after: `L26352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26352) · [Before (L25947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25947)

```diff
-                               return (0, Wv.f)(xx, /[A-Za-z_$][\w$]*(?![\w$])/g, Wv.p).map((xx => {
+                               return (0, fz.f)(pp, /[A-Za-z_$][\w$]*(?![\w$])/g, fz.l).map((pp => {
```

#### 2276. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25956` → after: `L26361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26361) · [Before (L25956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25956)

```diff
-                                 Kx = null !== (Ex = new RegExp(String.raw`^\s*${Hx}\s*===?\s*(-?\d+)\s*$`).exec(xx)) && void 0 !== Ex ? Ex : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${Hx}\s*$`).exec(xx);
+                                 Zp = null !== (op = new RegExp(String.raw`^\s*${gp}\s*===?\s*(-?\d+)\s*$`).exec(pp)) && void 0 !== op ? op : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${gp}\s*$`).exec(pp);
```

#### 2277. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25967` → after: `L26372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26372) · [Before (L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25967)

```diff
-                               const Kx = new Set([...Ex.callbacks, ...null !== (Hx = Ex.functions) && void 0 !== Hx ? Hx : []].map((xx => {
+                               const Zp = new Set([...op.callbacks, ...null !== (gp = op.functions) && void 0 !== gp ? gp : []].map((pp => {
```

#### 2278. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25985` → after: `L26390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26390) · [Before (L25985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25985)

```diff
-                                     const vx = new RegExp(`^${Nv(Ex)} (\\d{1,4})$`).exec(xx);
+                                     const zp = new RegExp(`^${pO(op)} (\\d{1,4})$`).exec(pp);
```

#### 2279. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L25992` → after: `L26397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26397) · [Before (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L25992)

```diff
-                                     else if (xx.startsWith(`${Ex}: `) && xx.length > Ex.length + 2) {
+                                     else if (pp.startsWith(`${op}: `) && pp.length > op.length + 2) {
```

#### 2280. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26024` → after: `L26429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26429) · [Before (L26024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26024)

```diff
-                               const Bx = Ve(rx, `${Hx}\n${Ex}`, Kx)[0],
+                               const Op = cY(Tp, `${gp}\n${op}`, Zp)[0],
```

#### 2281. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26032` → after: `L26437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26437) · [Before (L26032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26032)

```diff
-                                   const Kx = [...Ex.callbacks, ...null !== (Hx = Ex.functions) && void 0 !== Hx ? Hx : []].filter((Ex => Ex.name === xx));
+                                   const Zp = [...op.callbacks, ...null !== (gp = op.functions) && void 0 !== gp ? gp : []].filter((op => op.name === pp));
```

#### 2282. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26060` → after: `L26465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26465) · [Before (L26060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26060)

```diff
-                                   const cx = null !== (Kx = null === (rx = xx.valueExpression) || void 0 === rx ? void 0 : rx.trim()) && void 0 !== Kx ? Kx : null;
+                                   const Bp = null !== (Zp = null === (Tp = pp.valueExpression) || void 0 === Tp ? void 0 : Tp.trim()) && void 0 !== Zp ? Zp : null;
```

#### 2283. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26066` → after: `L26471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26471) · [Before (L26066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26066)

```diff
-                                         rx = Yx === ue[0] || Yx === ue[3] || Kx !== Hx || /^[A-Za-z_$][\w$.]*$/.test(null !== Hx && void 0 !== Hx ? Hx : "");
+                                         Tp = ip === SY[0] || ip === SY[3] || Zp !== gp || /^[A-Za-z_$][\w$.]*$/.test(null !== gp && void 0 !== gp ? gp : "");
```

#### 2284. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26068` → after: `L26473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26473) · [Before (L26068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26068)

```diff
-                                         fx = `${Kx} === ${Number(Ex)}`;
+                                         ap = `${Zp} === ${Number(op)}`;
```

#### 2285. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26073-L26074` → after: `L26478-L26479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26478-L26479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26478-L26479) · [Before (L26073-L26074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26073-L26074)

```diff
-                                     px = null === Tx ? null : null !== (vx = null !== (Bx = null !== (ox = Tx[1]) && void 0 !== ox ? ox : Tx[2]) && void 0 !== Bx ? Bx : Tx[3]) && void 0 !== vx ? vx : null,
-                                     hx = null !== px && void 0 !== px ? px : xx.numberExpression,
+                                     lp = null === Ip ? null : null !== (zp = null !== (Op = null !== (Dp = Ip[1]) && void 0 !== Dp ? Dp : Ip[2]) && void 0 !== Op ? Op : Ip[3]) && void 0 !== zp ? zp : null,
+                                     bp = null !== lp && void 0 !== lp ? lp : pp.numberExpression,
```

#### 2286. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26081-L26082` → after: `L26486-L26487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26486-L26487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26486-L26487) · [Before (L26081-L26082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26081-L26082)

```diff
-                                       Kx = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${Nv(xx)}(?![\\w$])`).test(cx);
-                                     Xe(cx).includes(xx) && Hx >= 0 && (null !== px || !Kx) && (fx = `${xx} === ${Hx}`)
+                                       Zp = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${pO(pp)}(?![\\w$])`).test(Bp);
+                                     XY(Bp).includes(pp) && gp >= 0 && (null !== lp || !Zp) && (ap = `${pp} === ${gp}`)
```

#### 2287. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26085` → after: `L26490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26490) · [Before (L26085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26085)

```diff
-                                   return null !== fx && Xe(fx).every((xx => jx.has(xx))) ? fx : null
+                                   return null !== ap && XY(ap).every((pp => Cp.has(pp))) ? ap : null
```

#### 2288. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26100` → after: `L26505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26505) · [Before (L26100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26100)

```diff
-                               const tx = (null !== (vx = Kx.messages) && void 0 !== vx ? vx : []).filter((xx => {
+                               const Rp = (null !== (zp = Zp.messages) && void 0 !== zp ? zp : []).filter((pp => {
```

#### 2289. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26104` → after: `L26509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26509) · [Before (L26104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26104)

```diff
-                                 Ax = 1 !== tx.length || Ze.test(`${Hx}\n${Ex}`) ? ox : tx[0].at;
+                                 Fp = 1 !== Rp.length || iY.test(`${gp}\n${op}`) ? Dp : Rp[0].at;
```

#### 2290. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26136` → after: `L26541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26541) · [Before (L26136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26136)

```diff
-                                 for (const ox of (0, Wv.f)(xx, eS, Wv.p)) zS(ox[0], Ex, Hx, Kx) || (ox.index > Bx && vx.push({
+                                 for (const Dp of (0, fz.f)(pp, YU, fz.l)) eU(Dp[0], op, gp, Zp) || (Dp.index > Op && zp.push({
```

#### 2291. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26146` → after: `L26551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26551) · [Before (L26146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26146)

```diff
-                                 title: !0 === xx.isApiCall ? ox : Bx("Not found in your code"),
+                                 title: !0 === pp.isApiCall ? Dp : Op("Not found in your code"),
```

#### 2292. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26148` → after: `L26553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26553) · [Before (L26148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26148)

```diff
-                               }, `${Ex}-name-${Hx}`) : xx.text))
+                               }, `${op}-name-${gp}`) : pp.text))
```

#### 2293. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26175` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26580) · [Before (L26175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26175)

```diff
-                               }, `${Hx}-number-${Ex}`)] : Ue(xx.text, `${Hx}-${Ex}`, Kx)))
+                               }, `${gp}-number-${op}`)] : HY(pp.text, `${gp}-${op}`, Zp)))
```

#### 2294. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26179` → after: `L26584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26584) · [Before (L26179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26179)

```diff
-                               return null === xx.suggestion ? Ex("Not a Bloxd item") : `${Ex("Not a Bloxd item")}: ${Ex("Bloxd writes it")} "${xx.suggestion}"`
+                               return null === pp.suggestion ? op("Not a Bloxd item") : `${op("Not a Bloxd item")}: ${op("Bloxd writes it")} "${pp.suggestion}"`
```

#### 2295. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26190` → after: `L26595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26595) · [Before (L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26190)

```diff
-                               for (const cx of Bx) ox.push(...Ue(xx.slice(fx, cx.start), `${Ex}-${fx}`, Hx, Kx)), ox.push((0, Dx.jsx)("span", {
+                               for (const Bp of Op) Dp.push(...HY(pp.slice(ap, Bp.start), `${op}-${ap}`, gp, Zp)), Dp.push((0, Lp.jsx)("span", {
```

#### 2296. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26194-L26195` → after: `L26599-L26600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26599-L26600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26599-L26600) · [Before (L26194-L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26194-L26195)

```diff
-                               }, `${Ex}-item-${cx.start}`)), fx = cx.end;
-                               return ox.push(...Ue(xx.slice(fx), `${Ex}-${fx}`, Hx, Kx)), ox
+                               }, `${op}-item-${Bp.start}`)), ap = Bp.end;
+                               return Dp.push(...HY(pp.slice(ap), `${op}-${ap}`, gp, Zp)), Dp
```

#### 2297. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26210` → after: `L26615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26615) · [Before (L26210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26210)

```diff
-                                 hx <= vx || (vx > ox && Bx.push(...ke(xx.slice(ox, vx), Ex + xx.slice(0, ox), `${Kx}-${ox}`, rx)), Bx.push((0, Dx.jsx)("span", {
+                                 bp <= zp || (zp > Dp && Op.push(...uY(pp.slice(Dp, zp), op + pp.slice(0, Dp), `${Zp}-${Dp}`, Tp)), Op.push((0, Lp.jsx)("span", {
```

#### 2298. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26214` → after: `L26619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26619) · [Before (L26214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26214)

```diff
-                                 }, `${Kx}-marked-${vx}`)), ox = hx)
+                                 }, `${Zp}-marked-${zp}`)), Dp = bp)
```

#### 2299. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26216` → after: `L26621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26621) · [Before (L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26216)

```diff
-                               return 0 === ox ? ke(xx, Ex, Kx, rx) : (ox < xx.length && Bx.push(...ke(xx.slice(ox), Ex + xx.slice(0, ox), `${Kx}-${ox}`, rx)), Bx)
+                               return 0 === Dp ? uY(pp, op, Zp, Tp) : (Dp < pp.length && Op.push(...uY(pp.slice(Dp), op + pp.slice(0, Dp), `${Zp}-${Dp}`, Tp)), Op)
```

#### 2300. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26227` → after: `L26632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26632) · [Before (L26227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26227)

```diff
-                                 title: `${Hx("What your code says")}: ${Ex.hint}`,
+                                 title: `${gp("What your code says")}: ${op.hint}`,
```

#### 2301. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26241` → after: `L26646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26646) · [Before (L26241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26241)

```diff
-                                 title: `${Hx("Worked out by Studio from your code")}:\n${Ex.hint}`,
+                                 title: `${gp("Worked out by Studio from your code")}:\n${op.hint}`,
```

#### 2302. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26281` → after: `L26686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26686) · [Before (L26281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26281)

```diff
-                                   }, `${Ex}-note-${Bx}`))
+                                   }, `${op}-note-${Op}`))
```

#### 2303. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26287-L26288` → after: `L26692-L26693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26692-L26693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26692-L26693) · [Before (L26287-L26288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26287-L26288)

```diff
-                                     const fx = Math.min(cx, Math.max(Tx, null !== (px = null === (hx = vx[Bx]) || void 0 === hx ? void 0 : hx.end) && void 0 !== px ? px : cx));
-                                     fx > Tx && Kx.push(...ee(xx.slice(Tx, fx), xx.slice(0, Tx), Tx, `${Ex}-${Tx}`, Hx, rx)), Tx = fx, ox(Tx)
+                                     const ap = Math.min(Bp, Math.max(Ip, null !== (lp = null === (bp = zp[Op]) || void 0 === bp ? void 0 : bp.end) && void 0 !== lp ? lp : Bp));
+                                     ap > Ip && Zp.push(...QY(pp.slice(Ip, ap), pp.slice(0, Ip), Ip, `${op}-${Ip}`, gp, Tp)), Ip = ap, Dp(Ip)
```

#### 2304. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26292` → after: `L26697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26697) · [Before (L26292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26292)

```diff
-                               for (const Px of xx.matchAll(uq.h)) {
+                               for (const jp of pp.matchAll(vn.c)) {
```

#### 2305. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26294-L26295` → after: `L26699-L26700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26699-L26700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26699-L26700) · [Before (L26294-L26295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26294-L26295)

```diff
-                                 const [, vx, Bx, Zx, jx, Yx, Sx] = Px, dx = `${Ex}-${Px.index}`, Gx = xx.slice(0, Px.index);
-                                 if (void 0 !== vx) Kx.push((0, uq.k)(vx, Bx));
+                                 const [, zp, Op, qp, Cp, ip, Up] = jp, rp = `${op}-${jp.index}`, dp = pp.slice(0, jp.index);
+                                 if (void 0 !== zp) Zp.push((0, vn.e)(zp, Op));
```

#### 2306. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26299` → after: `L26704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26704) · [Before (L26299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26299)

```diff
-                                     children: ee(null !== (Tx = null !== Zx && void 0 !== Zx ? Zx : jx) && void 0 !== Tx ? Tx : "", Gx, Px.index + 2, dx, Hx, rx)
+                                     children: QY(null !== (Ip = null !== qp && void 0 !== qp ? qp : Cp) && void 0 !== Ip ? Ip : "", dp, jp.index + 2, rp, gp, Tp)
```

#### 2307. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26313` → after: `L26718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26718) · [Before (L26313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26313)

```diff
-                                       children: Je(null !== Sx && void 0 !== Sx ? Sx : "", dx, Hx, "code")
+                                       children: xY(null !== Up && void 0 !== Up ? Up : "", rp, gp, "code")
```

#### 2308. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26315` → after: `L26720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26720) · [Before (L26315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26315)

```diff
-                                     vx = void 0 === xx ? BZ(null !== Sx && void 0 !== Sx ? Sx : "") : null;
+                                     zp = void 0 === pp ? Tq(null !== Up && void 0 !== Up ? Up : "") : null;
```

#### 2309. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26318` → after: `L26723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26723) · [Before (L26318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26318)

```diff
-                                     title: (px = vx, hx = Hx.t, `${hx("World Code has no")} ${px}, ${hx("so this code won't run")}`),
+                                     title: (lp = zp, bp = gp.t, `${bp("World Code has no")} ${lp}, ${bp("so this code won't run")}`),
```

#### 2310. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26320` → after: `L26725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26725) · [Before (L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26320)

```diff
-                                   }, dx) : void 0 === xx ? Ex : (0, Dx.jsx)("span", {
+                                   }, rp) : void 0 === pp ? op : (0, Lp.jsx)("span", {
```

#### 2311. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26345` → after: `L26750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26750) · [Before (L26345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26345)

```diff
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2312. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26348` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26753) · [Before (L26348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26348)

```diff
-                                 }), void 0 === fx ? ox : (0, Dx.jsxs)(Dx.Fragment, {
+                                 }), void 0 === ap ? Dp : (0, Lp.jsxs)(Lp.Fragment, {
```

#### 2313. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26371` → after: `L26776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26776) · [Before (L26371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26371)

```diff
-                               se = new RegExp(`${Ne}([${String.fromCharCode(Ce)}-${String.fromCharCode(63743)}])`, "g");
+                               ox = new RegExp(`${NY}([${String.fromCharCode(px)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2314. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26375` → after: `L26780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26780) · [Before (L26375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26375)

```diff
-                                 Kx = xx.replace(ie, ((xx, Ex) => ze.test(Ex) ? xx : Ex.startsWith("[[") && Ex.endsWith("]]") && null !== nH(Ex.slice(2, -2)) ? Ex : (Hx.push(xx), Ne + String.fromCharCode(Ce + Hx.length - 1)))),
+                                 Zp = pp.replace(fY, ((pp, op) => KY.test(op) ? pp : op.startsWith("[[") && op.endsWith("]]") && null !== kg(op.slice(2, -2)) ? op : (gp.push(pp), NY + String.fromCharCode(px + gp.length - 1)))),
```

#### 2315. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26382` → after: `L26787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26787) · [Before (L26382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26382)

```diff
-                                     "" !== xx && ("text" === (null === Hx || void 0 === Hx ? void 0 : Hx.kind) ? Hx.text += xx : Ex.push({
+                                     "" !== pp && ("text" === (null === gp || void 0 === gp ? void 0 : gp.kind) ? gp.text += pp : op.push({
```

#### 2316. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26400` → after: `L26805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26805) · [Before (L26400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26400)

```diff
-                                     const hx = null !== (vx = null === (Bx = DH.exec(xx.slice(Kx))) || void 0 === Bx ? void 0 : Bx[0]) && void 0 !== vx ? vx : "";
+                                     const bp = null !== (zp = null === (Op = ng.exec(pp.slice(Zp))) || void 0 === Op ? void 0 : Op[0]) && void 0 !== zp ? zp : "";
```

#### 2317. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26424` → after: `L26829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26829) · [Before (L26424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26424)

```diff
-                                   const Px = ch(Number((null !== (hx = null !== rx && void 0 !== rx ? rx : Bx) && void 0 !== hx ? hx : "").replace(/,/g, "")), null !== vx && void 0 !== vx ? vx : ox, Number(fx.replace(/,/g, "")), cx);
+                                   const jp = Db(Number((null !== (bp = null !== Tp && void 0 !== Tp ? Tp : Op) && void 0 !== bp ? bp : "").replace(/,/g, "")), null !== zp && void 0 !== zp ? zp : Dp, Number(ap.replace(/,/g, "")), Bp);
```

#### 2318. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26429` → after: `L26834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26834) · [Before (L26429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26429)

```diff
-                                   return void 0 === Sx ? xx : `${ph(Sx,Ex)}${xx.slice(Ex.length)}`
+                                   return void 0 === Up ? pp : `${Bb(Up,op)}${pp.slice(op.length)}`
```

#### 2319. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26448` → after: `L26853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26853) · [Before (L26448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26448)

```diff
-                               return void 0 === xx[3] || !(0, Wv.b)(xx, "*\\w")
+                               return void 0 === pp[3] || !(0, fz.d)(pp, "*\\w")
```

#### 2320. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26458` → after: `L26863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26863) · [Before (L26458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26458)

```diff
-                                 return (0, Wv.v)(xx, Hm, Km, (xx => {
+                                 return (0, fz.t)(pp, Tx, zx, (pp => {
```

#### 2321. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26464-L26465` → after: `L26869-L26870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26869-L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26869-L26870) · [Before (L26464-L26465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26464-L26465)

```diff
-                                   const Bx = null !== Kx && void 0 !== Kx ? Kx : "*";
-                                   return (null !== rx && void 0 !== rx ? rx : vx).split(/(\[\[[^\]\n]+\]\])/).map(((xx, Ex) => {
+                                   const Op = null !== Zp && void 0 !== Zp ? Zp : "*";
+                                   return (null !== Tp && void 0 !== Tp ? Tp : zp).split(/(\[\[[^\]\n]+\]\])/).map(((pp, op) => {
```

#### 2322. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26469` → after: `L26874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26874) · [Before (L26469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26469)

```diff
-                                     return `${Hx}${Bx}${xx.trim()}${Bx}${Kx}`
+                                     return `${gp}${Op}${pp.trim()}${Op}${Zp}`
```

#### 2323. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26482-L26483` → after: `L26887-L26888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26887-L26888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26887-L26888) · [Before (L26482-L26483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26482-L26483)

```diff
-                                     Px = null === hx || "heatmap" !== xx.link.key ? hx : RB(bB(hx, null === (cx = Hx.checkData) || void 0 === cx ? void 0 : cx.heatmapEvents), px),
-                                     Zx = null !== Px || "heatmap" !== xx.link.key ? Px : UX(nB(ox(Kx), Bx(Kx + 1, vx.length) + rx), {
+                                     jp = null === bp || "heatmap" !== pp.link.key ? bp : AO(JO(bp, null === (Bp = gp.checkData) || void 0 === Bp ? void 0 : Bp.heatmapEvents), lp),
+                                     qp = null !== jp || "heatmap" !== pp.link.key ? jp : cM(kO(Dp(Zp), Op(Zp + 1, zp.length) + Tp), {
```

#### 2324. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26491` → after: `L26896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26896) · [Before (L26491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26491)

```diff
-                                   }, `${Ex}stat-${Kx}`)]
+                                   }, `${op}stat-${Zp}`)]
```

#### 2325. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26493` → after: `L26898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26898) · [Before (L26493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26493)

```diff
-                                 return Oe(xx.text, `${Ex}${Kx}`, Hx)
+                                 return tY(pp.text, `${op}${Zp}`, gp)
```

#### 2326. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26505` → after: `L26910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26910) · [Before (L26505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26505)

```diff
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2327. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26508` → after: `L26913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26913) · [Before (L26508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26508)

```diff
-                                 }), null === Ex ? Hx("Studio has no data on this: a guess") : `${Hx("Only")} ${Ex} ${Hx("players so far: a guess")}`]
+                                 }), null === op ? gp("Studio has no data on this: a guess") : `${gp("Only")} ${op} ${gp("players so far: a guess")}`]
```

#### 2328. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26521-L26522` → after: `L26926-L26927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26926-L26927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26926-L26927) · [Before (L26521-L26522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26521-L26522)

```diff
-                                 title: `${Hx("What your code says")}: ${Ex.hint}`,
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 title: `${gp("What your code says")}: ${op.hint}`,
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2329. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26550` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26955) · [Before (L26550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26550)

```diff
-                                     }), " ", Hx("events"), "" === xx.category ? "" : ` ${Hx("in")} ${xx.category}`, " ", Hx("are at"), " ", xx.text]
+                                     }), " ", gp("events"), "" === pp.category ? "" : ` ${gp("in")} ${pp.category}`, " ", gp("are at"), " ", pp.text]
```

#### 2330. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26557` → after: `L26962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26962) · [Before (L26557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26557)

```diff
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2331. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26579` → after: `L26984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26984) · [Before (L26579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26579)

```diff
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2332. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26582` → after: `L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R26987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L26987) · [Before (L26582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26582)

```diff
-                                 }), Hx ? `${Ex.from} ${Kx("also leads to")} ${Ex.other}, ${Kx("so players who didn't get to")} ${Ex.to} ${Kx("may have gone there instead")}.` : `${Ex.from} ${Kx("also leads on to")} ${Ex.other} (${Ex.otherShare}% ${Kx("of its players")}), ${Kx("so … [truncated]
+                                 }), gp ? `${op.from} ${Zp("also leads to")} ${op.other}, ${Zp("so players who didn't get to")} ${op.to} ${Zp("may have gone there instead")}.` : `${op.from} ${Zp("also leads on to")} ${op.other} (${op.otherShare}% ${Zp("of its players")}), ${Zp("so … [truncated]
```

#### 2333. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26608-L26609` → after: `L27013-L27014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27013-L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27013-L27014) · [Before (L26608-L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26608-L26609)

```diff
-                                       text: "turned" === cx ? `Studio turned this round: in your code ${Tx}.` : `${Kx?"Careful":"Check the direction"}: in your code ${Tx}.`,
-                                       hint: "" === Ex.usedIn ? `its name, ${Ex.name}` : Ex.usedIn
+                                       text: "turned" === Bp ? `Studio turned this round: in your code ${Ip}.` : `${Zp?"Careful":"Check the direction"}: in your code ${Ip}.`,
+                                       hint: "" === op.usedIn ? `its name, ${op.name}` : op.usedIn
```

#### 2334. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26628` → after: `L27033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27033) · [Before (L26628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26628)

```diff
-                                     }, `bump-${rx}`)
+                                     }, `bump-${Tp}`)
```

#### 2335. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26635` → after: `L27040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27040) · [Before (L26635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26635)

```diff
-                                   }, `guess-${Hx}`)
+                                   }, `guess-${gp}`)
```

#### 2336. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26641` → after: `L27046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27046) · [Before (L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26641)

```diff
-                                   }, `place-${Hx}`)
+                                   }, `place-${gp}`)
```

#### 2337. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26648` → after: `L27053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27053) · [Before (L26648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26648)

```diff
-                                   }, `branch-${Hx}`)
+                                   }, `branch-${gp}`)
```

#### 2338. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26654` → after: `L27059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27059) · [Before (L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26654)

```diff
-                                   }, `constant-${Hx}`)
+                                   }, `constant-${gp}`)
```

#### 2339. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26660` → after: `L27065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27065) · [Before (L26660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26660)

```diff
-                                   }, `goal-${Hx}`)
+                                   }, `goal-${gp}`)
```

#### 2340. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26663` → after: `L27068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27068) · [Before (L26663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26663)

```diff
-                               for (const Kx of xx.matchAll(uq.h)) {
+                               for (const Zp of pp.matchAll(vn.c)) {
```

#### 2341. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26678` → after: `L27083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27083) · [Before (L26678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26678)

```diff
-                                 const vx = rm(fx(cx, Kx), `g${Hx}-`, Ex, Em(fx(0, cx)), Em(fx(Kx)));
+                                 const zp = Ox(ap(Bp, Zp), `g${gp}-`, op, Zx(ap(0, Bp)), Zx(ap(Zp)));
```

#### 2342. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26680` → after: `L27085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27085) · [Before (L26680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26680)

```diff
-                               })), ...rm(fx(cx), `g${ox.length}-`, Ex, Em(fx(0, cx)))]
+                               })), ...Ox(ap(Bp), `g${Dp.length}-`, op, Zx(ap(0, Bp)))]
```

#### 2343. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26708` → after: `L27113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27113) · [Before (L26708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26708)

```diff
-                                     const px = (null !== (vx = Ex.calls) && void 0 !== vx ? vx : []).find((xx => {
+                                     const lp = (null !== (zp = op.calls) && void 0 !== zp ? zp : []).find((pp => {
```

#### 2344. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26715` → after: `L27120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27120) · [Before (L26715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26715)

```diff
-                                       line: null !== (Bx = px.line) && void 0 !== Bx ? Bx : null,
+                                       line: null !== (Op = lp.line) && void 0 !== Op ? Op : null,
```

#### 2345. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26752` → after: `L27157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27157) · [Before (L26752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26752)

```diff
-                                   children: [(0, Dx.jsx)(ux.c, {
+                                   children: [(0, Lp.jsx)(Vp.e, {
```

#### 2346. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26785` → after: `L27190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27190) · [Before (L26785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26785)

```diff
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2347. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26803-L26804` → after: `L27208-L27209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27208-L27209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27208-L27209) · [Before (L26803-L26804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26803-L26804)

```diff
-                                 title: null !== (Ex = Hx.line) && void 0 !== Ex ? Ex : `"${Hx.text}"`,
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 title: null !== (op = gp.line) && void 0 !== op ? op : `"${gp.text}"`,
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2348. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26823` → after: `L27228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27228) · [Before (L26823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26823)

```diff
-                                   return `"${Ex}"`
+                                   return `"${op}"`
```

#### 2349. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26834` → after: `L27239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27239) · [Before (L26834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26834)

```diff
-                                 children: [(0, Dx.jsx)(ux.c, {
+                                 children: [(0, Lp.jsx)(Vp.e, {
```

#### 2350. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L26837` → after: `L27242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R27242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/115.js#L27242) · [Before (L26837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/115.js#L26837)

```diff
-                                 }), " ", Hx ? `${Kx("Studio can't find")} ${rx} ${Kx("in your game")}: ${Kx(vx?"use your own place's name":"use one your game has")}.` : `${Kx("Is")} ${rx} ${Kx("in your game? If not, use one that is.")}`]
+                                 }), " ", gp ? `${Zp("Studio can't find")} ${Tp} ${Zp("in your game")}: ${Zp(zp?"use your own place's name":"use one your game has")}.` : `${Zp("Is")} ${Tp} ${Zp("in your game? If not, use one that is.")}`]
```
