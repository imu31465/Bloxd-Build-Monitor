# Changed — Bundle Modifications Report (Part 113 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `113 / 167` (**408** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 112](part-112.md) · [Part 114 →](part-114.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (4908 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 2610. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19499` → after: `L19660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19660) · [Before (L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19499)

```diff
-               EU(UU[sU[7]] += UU[sU[6]] * sU[38], UU[sU[8]] |= UU[sU[7]] << UU[sU[9]], UU[sU[9]] += (UU[sU[7]] & sU[39]) > sU[40] ? sU[41] : sU[42]);
+               Ws(ss[-es[7]] += ss[es[6]] * es[31], ss[es[8]] |= ss[-es[7]] << ss[es[9]], ss[es[9]] += (ss[-es[7]] & es[34]) > es[35] ? es[36] : es[37]);
```

#### 2611. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19501` → after: `L19662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19662) · [Before (L19501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19501)

```diff
-                 EU(UU[sU[10]].push(UU[sU[8]] & sU[11]), UU[sU[8]] >>= sU[3], UU[sU[9]] -= sU[3])
+                 Ws(ss[es[10]].push(ss[es[8]] & es[12]), ss[es[8]] >>= es[11], ss[es[9]] -= es[11])
```

#### 2612. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19503-L19504` → after: `L19664-L19665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19664-L19665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19664-L19665) · [Before (L19503-L19504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19503-L19504)

```diff
-               UU[sU[7]] = -sU[2]
-             } return UU[sU[7]] > -sU[2] && UU[sU[10]].push((UU[sU[8]] | UU[sU[7]] << UU[sU[9]]) & sU[11]), PU(UU[sU[10]])
+               ss[-es[7]] = -es[2]
+             } return ss[-es[7]] > -es[2] && ss[es[10]].push((ss[es[8]] | ss[-es[7]] << ss[es[9]]) & es[12]), Ss(ss[es[10]])
```

#### 2613. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19508-L19509` → after: `L19669-L19670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19669-L19670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19669-L19670) · [Before (L19508-L19509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19508-L19509)

```diff
-     function PU(...UU) {
-       return UU[sU[12]] = sU[2], typeof JU !== sU[18] && JU ? (new JU).decode(new SU(UU[sU[1]])) : typeof ZU !== sU[18] && ZU ? ZU.from(UU[sU[1]]).toString("utf-8") : rU(UU[sU[1]])
+     function Ss(ss) {
+       return typeof Us !== es[16] && Us ? (new Us).decode(new Ts(ss)) : typeof ys !== es[16] && ys ? ys.from(ss).toString("utf-8") : As(ss)
```

#### 2614. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19517-L19518` → after: `L19678-L19679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19678-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19678-L19679) · [Before (L19517-L19518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19517-L19518)

```diff
-     EU(WU = {}, KU = ["`G)Ji*n(0#`Dwrmj9?<ZU*Ra%6QkrzgzLU8*KK00r|,", "ZVH7Nbu[+6^}qiOz%V+;8!d1+m?<!22Q@|_,kVEk1X!k7X+/p1", "|ts;/wt@8ph{/}@ag5^[>BI3ERn192PjU(RGNtE", "yX}v<{_+[", 'dP~,rx"fZCLd(=.kZMXZ', "^5T:9KG{R|0S!u.a1>HLd:*3:+hDcS~F", 'h[`L"D8,[l,bM6C=CcN"f![vkCx_H9{Lu#:v;tB3 … [truncated]
-       EU(UU[sU[12]] = sU[1], UU[sU[16]] = [function() {
+     Ws(Ks = {}, ws = ['6s8(KoY$wq.aec9A.`|(U<6(tVz!"^t', "?eJ1Fo,uKGq8pv^sda<P2{^d=t", ">VqvK.?;Ie#8n^X:QM|11N.i+qH50Mm~xi52uu8~v}wTel):2m6aAJ1x", "}roh8FBUKG>G;vs:SZ<5pO)o2qR(e]5QkV`{;ft8", "g`{N_U%R+qQ=M]m~Ga/(xq8UJCtd;fQ=oeZPN(#9|ec)DjJX;=]", "Gr0:wfOW<}Dw4E}r0Ectr2ZQ5go$1lgT" … [truncated]
+       Ws(ss[es[13]] = es[1], ss[es[10]] = [function() {
```

#### 2615. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19526` → after: `L19687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19687) · [Before (L19526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19526)

```diff
-       }], UU[sU[13]] = sU[59], UU[sU[14]] = []);
+       }], ss[es[2]] = es[17], ss[es[0]] = []);
```

#### 2616. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19528` → after: `L19689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19689) · [Before (L19528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19528)

```diff
-         EU(UU[sU[13]] = Object, UU[sU[14]][sU[24]]("".__proto__.constructor.name))
+         Ws(ss[es[2]] = Object, ss[es[0]][es[24]]("".__proto__.constructor.name))
```

#### 2617. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19530-L19533` → after: `L19691-L19694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19691-L19694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19691-L19694) · [Before (L19530-L19533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19530-L19533)

```diff
-       UU: for (UU[-sU[15]] = sU[1]; UU[-sU[15]] < UU[sU[16]][sU[12]]; UU[-sU[15]]++) try {
-         for (UU[sU[13]] = UU[sU[16]][UU[-sU[15]]](), UU[sU[17]] = sU[1]; UU[sU[17]] < UU[sU[14]][sU[12]]; UU[sU[17]]++)
-           if (typeof UU[sU[13]][UU[sU[14]][UU[sU[17]]]] === sU[18]) continue UU;
-         return UU[sU[13]]
+       ss: for (ss[es[14]] = es[1]; ss[es[14]] < ss[es[10]][es[13]]; ss[es[14]]++) try {
+         for (ss[es[2]] = ss[es[10]][ss[es[14]]](), ss[es[15]] = es[1]; ss[es[15]] < ss[es[0]][es[13]]; ss[es[15]]++)
+           if (typeof ss[es[2]][ss[es[0]][ss[es[15]]]] === es[16]) continue ss;
+         return ss[es[2]]
```

#### 2618. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19535-L19541` → after: `L19696-L19701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19696-L19701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19696-L19701) · [Before (L19535-L19541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19535-L19541)

```diff
-       return UU[sU[13]] || this
-     }() || {}, JU = zU.TextDecoder, SU = zU.Uint8Array, ZU = zU.po, jU = zU.String || String, QU = zU.Array || Array, rU = function(...UU) {
-       return EU(UU[sU[12]] = sU[1], UU[sU[25]] = new QU(128), UU[-sU[26]] = jU[sU[21]] || jU.fromCharCode, UU[-sU[19]] = []),
-         function(uU) {
-           var FU, tU, aU, gU;
-           for (EU(tU = void 0, aU = uU[sU[12]], UU[-sU[19]][sU[12]] = sU[1]), gU = sU[1]; gU < aU;) EU(tU = uU[gU++], tU <= 127 ? FU = tU : tU <= 223 ? FU = (31 & tU) << sU[9] | uU[gU++] & sU[20] : tU <= 239 ? FU = (15 & tU) << sU[23] | (uU[gU++] & sU[20]) << sU[9] | uU[gU++] & s … [truncated]
-           return UU[-sU[19]].join("")
+       return ss[es[2]] || this
+     }() || {}, Us = vs.TextDecoder, Ts = vs.Uint8Array, ys = vs.qE, Zs = vs.String || String, Cs = vs.Array || Array, As = function(...ss) {
+       return Ws(ss[es[13]] = es[1], ss[-es[25]] = new Cs(es[78]), ss[es[26]] = Zs[es[21]] || Zs.fromCharCode, ss[es[0]] = []),
+         function(...ds) {
+           for (Ws(ds[es[13]] = es[2], ds[es[2]] = es[17], ds[-es[18]] = es[17], ds[es[14]] = ds[es[1]][es[13]], ss[es[0]][es[13]] = es[1]), ds[es[15]] = es[1]; ds[es[15]] < ds[es[14]];) Ws(ds[-es[18]] = ds[es[1]][ds[es[15]]++], ds[-es[18]] <= es[76] ? ds[es[2]] = ds[-es[18]] : ds … [truncated]
+           return ss[es[0]].join("")
```

#### 2619. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19543-L19544` → after: `L19703-L19720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19703-L19720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19703-L19720) · [Before (L19543-L19544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19543-L19544)

```diff
-     }()), GU(84) + "C" in hU && function(...UU) {
-       UU[sU[12]] = sU[1]
+     }()), Rs(es[111]) + es[44] in bs && function(...ss) {
+       function ds(...ss) {
+         for (Ws(ss[es[13]] = es[2], ss[es[5]] = 't,u5|#v[0.BOAcp4{aP1~JWl_Z;CwYh?s@k$R>H`Ff}rnUEQMxqe/*7<gDdLXi+o"&(GS=N2%]^T)V8!j63b9ymzKI:', ss[es[0]] = "" + (ss[es[1]] || ""), ss[es[4]] = ss[es[0]].length, ss[es[38]] = [], ss[es[41]] = es[1], ss[es[20]] = es[1], ss[es[40]] = - … [truncated]
+           if (ss[es[36]] = ss[es[5]].indexOf(ss[es[0]][ss[-es[39]]]), ss[es[36]] !== -es[2])
+             if (ss[es[40]] < es[1]) ss[es[40]] = ss[es[36]];
+             else {
+               Ws(ss[es[40]] += ss[es[36]] * es[31], ss[es[41]] |= ss[es[40]] << ss[es[20]], ss[es[20]] += (ss[es[40]] & es[34]) > es[35] ? es[36] : es[37]);
+               do {
+                 Ws(ss[es[38]].push(ss[es[41]] & es[12]), ss[es[41]] >>= es[11], ss[es[20]] -= es[11])
+               } while (ss[es[20]] > es[22]);
+               ss[es[40]] = -es[2]
+             } return ss[es[40]] > -es[2] && ss[es[38]].push((ss[es[41]] | ss[es[40]] << ss[es[20]]) & es[12]), Ss(ss[es[38]])
+       }
+ 
+       function xs(...ss) {
+         return ss[es[13]] = es[2], typeof Ks[ss[es[1]]] === es[16] ? Ks[ss[es[1]]] = ds(ws[ss[es[1]]]) : Ks[ss[es[1]]]
+ ... (2 more added lines; see GitHub link above)
```

#### 2620. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19546-L19552` → after: `L19722-L19736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19722-L19736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19722-L19736) · [Before (L19546-L19552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19546-L19552)

```diff
-       if ([][sU[12]] = sU[1], GU(85) in hU && function(...UU) {
-           function uU() {}
-           UU[sU[12]] = sU[1], EU(UU[sU[30]] = function(...UU) {
-             for (EU(UU[sU[12]] = sU[14], UU[sU[14]] = sU[1], UU[sU[28]] = sU[1], UU[sU[31]] = new uU(sU[1]), UU[sU[8]] = UU[sU[31]], UU[sU[32]] = UU[sU[1]], UU[sU[22]] = UU[sU[2]]); UU[sU[32]] !== sU[33] || UU[sU[22]] !== sU[33];) EU(UU[sU[28]] = (UU[sU[32]] ? UU[sU[32]].val : sU … [truncated]
-             return UU[sU[14]] && (UU[sU[8]].next = new uU(UU[sU[14]])), UU[sU[31]].next
-           }, console.log(UU[sU[30]]))
-         }(), sU[47]) {
+       if ([][es[13]] = es[1], Rs(es[76]) in bs && function(...ss) {
+           var ds;
+           Ws(ss[es[13]] = es[1], ds = function(...ss) {
+             Ws(ss[es[13]] = es[2], this.capacity = ss[es[1]], this.length = es[1], this.map = {}, this.head = es[90], this.tail = es[90])
+           }, ds.prototype.get = function(...ss) {
+             var ds;
+             return Ws(ss[es[13]] = es[2], ds = this.map[ss[es[1]]]), ds ? (this.remove(ds), this.insert(ds.key, ds.val), ds.val) : -es[2]
+           }, ds.prototype.put = function(...ss) {
+             Ws(ss[es[13]] = es[0], this.map[ss[es[1]]] ? (this.remove(this.map[ss[es[1]]]), this.insert(ss[es[1]], ss[es[2]])) : this.length === this.capacity ? (this.remove(this.head), this.insert(ss[es[1]], ss[es[2]])) : (this.insert(ss[es[1]], ss[es[2]]), this.length++))
+           }, ds.prototype.remove = function(...ss) {
+             Ws(ss[es[13]] = es[2], ss[es[5]] = ss[es[1]].prev, ss[es[0]] = ss[es[1]].next), ss[es[0]] && (ss[es[0]].prev = ss[es[5]]), ss[es[5]] && (ss[es[5]].next = ss[es[0]]), this.head === ss[es[1]] && (this.head = ss[es[0]]), this.tail === ss[es[1]] && (this.tail = ss[es[5]]) … [truncated]
+           }, ds.prototype.insert = function(...ss) {
+             Ws(ss[es[13]] = es[0], ss[es[91]] = new List(ss[es[1]], ss[es[2]]), this.tail ? (this.tail.next = ss[es[91]], ss[es[91]].prev = this.tail, this.tail = ss[es[91]]) : (this.tail = ss[es[91]], this.head = ss[es[91]]), this.map[ss[es[1]]] = ss[es[91]])
+           }, console.log(ds))
+         }(), es[104]) {
```

#### 2621. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19554-L19556` → after: `L19738-L19740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19738-L19740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19738-L19740) · [Before (L19554-L19556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19554-L19556)

```diff
-           for (EU(UU[sU[12]] = sU[2], UU[sU[9]] = 'i+KOL1){:AMeuv5zf`Vhl,2=E@DFd"4NTPs|~SnUR3GX76/8<jw?gQaJpyWx[c}HY%mI&B>C(0kt.b9r!^]o#_qZ*;$', UU[-sU[35]] = "" + (UU[sU[1]] || ""), UU[sU[27]] = UU[-sU[35]].length, UU[-sU[43]] = [], UU[sU[32]] = sU[1], UU[-sU[25]] = sU[1], UU[sU … [truncated]
-             if (UU[sU[37]] = UU[sU[9]].indexOf(UU[-sU[35]][UU[sU[36]]]), UU[sU[37]] !== -sU[2])
-               if (UU[sU[22]] < sU[1]) UU[sU[22]] = UU[sU[37]];
+           for (Ws(ss[es[13]] = es[2], ss[es[2]] = 'xcNimIEeQPqtRw!2`s790ZUCbhG},rHB+S4T")vg1_3?M:a*(|K;o6k5dDp8^$Juy%][.l&@A{FO~Yn#/V=>XfW<zjL', ss[es[0]] = "" + (ss[es[1]] || ""), ss[es[93]] = ss[es[0]].length, ss[es[15]] = [], ss[-es[92]] = es[1], ss[es[9]] = es[1], ss[es[22]]  … [truncated]
+             if (ss[es[87]] = ss[es[2]].indexOf(ss[es[0]][ss[es[11]]]), ss[es[87]] !== -es[2])
+               if (ss[es[22]] < es[1]) ss[es[22]] = ss[es[87]];
```

#### 2622. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19558` → after: `L19742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19742) · [Before (L19558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19558)

```diff
-                 EU(UU[sU[22]] += UU[sU[37]] * sU[38], UU[sU[32]] |= UU[sU[22]] << UU[-sU[25]], UU[-sU[25]] += (UU[sU[22]] & sU[39]) > sU[40] ? sU[41] : sU[42]);
+                 Ws(ss[es[22]] += ss[es[87]] * es[31], ss[-es[92]] |= ss[es[22]] << ss[es[9]], ss[es[9]] += (ss[es[22]] & es[34]) > es[35] ? es[36] : es[37]);
```

#### 2623. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19560-L19561` → after: `L19744-L19745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19744-L19745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19744-L19745) · [Before (L19560-L19561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19560-L19561)

```diff
-                   EU(UU[-sU[43]].push(UU[sU[32]] & sU[11]), UU[sU[32]] >>= sU[3], UU[-sU[25]] -= sU[3])
-                 } while (UU[-sU[25]] > sU[22]);
+                   Ws(ss[es[15]].push(ss[-es[92]] & es[12]), ss[-es[92]] >>= es[11], ss[es[9]] -= es[11])
+                 } while (ss[es[9]] > es[22]);
```

#### 2624. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19563` → after: `L19747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19747) · [Before (L19563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19563)

```diff
-               } return UU[sU[22]] > -sU[2] && UU[-sU[43]].push((UU[sU[32]] | UU[sU[22]] << UU[-sU[25]]) & sU[11]), PU(UU[-sU[43]])
+               } return ss[es[22]] > -es[2] && ss[es[15]].push((ss[-es[92]] | ss[es[22]] << ss[es[9]]) & es[12]), Ss(ss[es[15]])
```

#### 2625. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19567` → after: `L19751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19751) · [Before (L19567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19567)

```diff
-           return uU[sU[12]] = sU[2], typeof WU[uU[sU[1]]] === sU[18] ? WU[uU[sU[1]]] = UU(KU[uU[sU[1]]]) : WU[uU[sU[1]]]
+           return ds[es[13]] = es[2], typeof Ks[ds[es[1]]] === es[16] ? Ks[ds[es[1]]] = ss(ws[ds[es[1]]]) : Ks[ds[es[1]]]
```

#### 2626. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19569-L19597` → after: `L19753-L19754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19753-L19754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19753-L19754) · [Before (L19569-L19597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19569-L19597)

```diff
-         let FU = sU[55];
-         EU(setInterval((() => {
-           if (!FU && (0, bU[sU[36]])()) {
-             function UU(...UU) {
-               for (EU(UU[sU[12]] = sU[2], UU[-sU[25]] = 'I8vw#SuP@H)cYL!(E:A"<r9FOD`,^V+hX~l$3?s;QB>KxJTektgC&[/0_]MdG5=1Nojn|ZmbW.*f%}{6iy4aUqzp27R', UU[sU[14]] = "" + (UU[sU[1]] || ""), UU[sU[31]] = UU[sU[14]].length, UU[sU[17]] = [], UU[sU[45]] = sU[1], UU[sU[46]] = sU[1], UU[ … [truncated]
-                 if (UU[sU[36]] = UU[-sU[25]].indexOf(UU[sU[14]][UU[sU[3]]]), UU[sU[36]] !== -sU[2])
-                   if (UU[-sU[44]] < sU[1]) UU[-sU[44]] = UU[sU[36]];
-                   else {
-                     EU(UU[-sU[44]] += UU[sU[36]] * sU[38], UU[sU[45]] |= UU[-sU[44]] << UU[sU[46]], UU[sU[46]] += (UU[-sU[44]] & sU[39]) > sU[40] ? sU[41] : sU[42]);
-                     do {
-                       EU(UU[sU[17]].push(UU[sU[45]] & sU[11]), UU[sU[45]] >>= sU[3], UU[sU[46]] -= sU[3])
-                     } while (UU[sU[46]] > sU[22]);
-                     UU[-sU[44]] = -sU[2]
-                   } return UU[-sU[44]] > -sU[2] && UU[sU[17]].push((UU[sU[45]] | UU[-sU[44]] << UU[sU[46]]) & sU[11]), PU(UU[sU[17]])
-             }
- 
- ... (13 more removed lines; see GitHub link above)
+         let xs = es[114];
+         Ws(setInterval(((...ss) => {
```

#### 2627. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19599-L19602` → after: `L19756-L19759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19756-L19759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19756-L19759) · [Before (L19599-L19602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19599-L19602)

```diff
-             return UU[sU[12]] = sU[2], typeof WU[UU[sU[1]]] === sU[18] ? WU[UU[sU[1]]] = function(...UU) {
-               for (EU(UU[sU[12]] = sU[2], UU[sU[2]] = 'yDAj<zBnFt]>mi17:#*@hV=g~4s[x{GbJk}NROQYcq0P6.3,(8?2e_`wd5^lW+9H/&T)|!UfvM;CLouaSX"r%IKZp$E', UU[-sU[48]] = "" + (UU[sU[1]] || ""), UU[sU[27]] = UU[-sU[48]].length, UU[sU[52]] = [], UU[sU[32]] = sU[1], UU[-sU[5]] = sU[1], UU[ … [truncated]
-                 if (UU[-sU[50]] = UU[sU[2]].indexOf(UU[-sU[48]][UU[-sU[49]]]), UU[-sU[50]] !== -sU[2])
-                   if (UU[sU[51]] < sU[1]) UU[sU[51]] = UU[-sU[50]];
+             return ss[es[13]] = es[2], typeof Ks[ss[es[1]]] === es[16] ? Ks[ss[es[1]]] = function(...ss) {
+               for (Ws(ss[es[13]] = es[2], ss[es[96]] = 'XBLVDEdTNskrbAapZPJKSfWGUCnRclOhFQYqMHIitegmj2|&0_4+(*^u@>?=v,`"$[/8;9w]<!}7:{x#.~z5)631%yo', ss[es[94]] = "" + (ss[es[1]] || ""), ss[es[4]] = ss[es[94]].length, ss[es[10]] = [], ss[es[8]] = es[1], ss[es[20]] = es[1], ss[-es … [truncated]
+                 if (ss[es[6]] = ss[es[96]].indexOf(ss[es[94]][ss[es[44]]]), ss[es[6]] !== -es[2])
+                   if (ss[-es[95]] < es[1]) ss[-es[95]] = ss[es[6]];
```

#### 2628. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19604` → after: `L19761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19761) · [Before (L19604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19604)

```diff
-                     EU(UU[sU[51]] += UU[-sU[50]] * sU[38], UU[sU[32]] |= UU[sU[51]] << UU[-sU[5]], UU[-sU[5]] += (UU[sU[51]] & sU[39]) > sU[40] ? sU[41] : sU[42]);
+                     Ws(ss[-es[95]] += ss[es[6]] * es[31], ss[es[8]] |= ss[-es[95]] << ss[es[20]], ss[es[20]] += (ss[-es[95]] & es[34]) > es[35] ? es[36] : es[37]);
```

#### 2629. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19606-L19609` → after: `L19763-L19766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19763-L19766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19763-L19766) · [Before (L19606-L19609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19606-L19609)

```diff
-                       EU(UU[sU[52]].push(UU[sU[32]] & sU[11]), UU[sU[32]] >>= sU[3], UU[-sU[5]] -= sU[3])
-                     } while (UU[-sU[5]] > sU[22]);
-                     UU[sU[51]] = -sU[2]
-                   } return UU[sU[51]] > -sU[2] && UU[sU[52]].push((UU[sU[32]] | UU[sU[51]] << UU[-sU[5]]) & sU[11]), PU(UU[sU[52]])
+                       Ws(ss[es[10]].push(ss[es[8]] & es[12]), ss[es[8]] >>= es[11], ss[es[20]] -= es[11])
+                     } while (ss[es[20]] > es[22]);
+                     ss[-es[95]] = -es[2]
+                   } return ss[-es[95]] > -es[2] && ss[es[10]].push((ss[es[8]] | ss[-es[95]] << ss[es[20]]) & es[12]), Ss(ss[es[10]])
```

#### 2630. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19612` → after: `L19769-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19769-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19769-L19787) · [Before (L19612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19612)

```diff
-           UU[sU[12]] = sU[1], uU(103) in hU && function(...UU) {
+           if (ss[es[13]] = es[1], ds(es[78]) + "P" in bs && function(...ss) {
+               function ds(...ss) {
+                 return ss[es[13]] = es[2], ss[es[1]][es[2]] * es[98] + (ss[es[1]][es[1]] < es[1] ? es[97] | ss[es[1]][es[1]] : ss[es[1]][es[1]])
+               }
+ 
+               function xs(...ss) {
+                 switch (ss[es[13]] = es[2], ((ss[es[1]] & es[97]) !== es[1]) * es[2] + (ss[es[1]] < es[1]) * es[0]) {
+                   case es[1]:
+                     return [ss[es[1]] % es[97], Math.trunc(ss[es[1]] / es[98])];
+                   case es[2]:
+                     return [ss[es[1]] % es[97] - es[97], Math.trunc(ss[es[1]] / es[98]) + es[2]];
+                   case es[0]:
+                     return [((ss[es[1]] + es[97]) % es[97] + es[97]) % es[97], Math.round(ss[es[1]] / es[98])];
+                   case es[14]:
+                     return [ss[es[1]] % es[97], Math.trunc(ss[es[1]] / es[98])]
+                 }
+ ... (3 more added lines; see GitHub link above)
```

#### 2631. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19614-L19616` → after: `L19789-L19791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19789-L19791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19789-L19791) · [Before (L19614-L19616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19614-L19616)

```diff
-               for (EU(UU[sU[12]] = sU[2], UU[sU[2]] = 'zZQVk3jhF/unyD%K,o~HvYUCB7WMx+qT6PEb{^c$ea`g?O*;>="G.&#4tl_pr1|Ns!]R8fLSi:w)5m092(}<d@AIX[J', UU[sU[27]] = "" + (UU[sU[1]] || ""), UU[sU[53]] = UU[sU[27]].length, UU[sU[17]] = [], UU[-sU[54]] = sU[1], UU[sU[9]] = sU[1], UU[sU … [truncated]
-                 if (UU[sU[49]] = UU[sU[2]].indexOf(UU[sU[27]][UU[sU[3]]]), UU[sU[49]] !== -sU[2])
-                   if (UU[sU[22]] < sU[1]) UU[sU[22]] = UU[sU[49]];
+               for (Ws(ss[es[13]] = es[2], ss[es[2]] = '7lh@.cGWp;?ubT)1,A{S~}V9%Y[!8#6Hv3kaQj$PM|><qnwg5]:O_IXrdt0J"Ds=L`Ux*2BZfNymFC4K&/i+R(zeo^E', ss[es[0]] = "" + (ss[es[1]] || ""), ss[es[101]] = ss[es[0]].length, ss[es[10]] = [], ss[es[8]] = es[1], ss[es[86]] = es[1], ss[es[2 … [truncated]
+                 if (ss[es[102]] = ss[es[2]].indexOf(ss[es[0]][ss[-es[101]]]), ss[es[102]] !== -es[2])
+                   if (ss[es[22]] < es[1]) ss[es[22]] = ss[es[102]];
```

#### 2632. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19618` → after: `L19793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19793) · [Before (L19618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19618)

```diff
-                     EU(UU[sU[22]] += UU[sU[49]] * sU[38], UU[-sU[54]] |= UU[sU[22]] << UU[sU[9]], UU[sU[9]] += (UU[sU[22]] & sU[39]) > sU[40] ? sU[41] : sU[42]);
+                     Ws(ss[es[22]] += ss[es[102]] * es[31], ss[es[8]] |= ss[es[22]] << ss[es[86]], ss[es[86]] += (ss[es[22]] & es[34]) > es[35] ? es[36] : es[37]);
```

#### 2633. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19620-L19621` → after: `L19795-L19796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19795-L19796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19795-L19796) · [Before (L19620-L19621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19620-L19621)

```diff
-                       EU(UU[sU[17]].push(UU[-sU[54]] & sU[11]), UU[-sU[54]] >>= sU[3], UU[sU[9]] -= sU[3])
-                     } while (UU[sU[9]] > sU[22]);
+                       Ws(ss[es[10]].push(ss[es[8]] & es[12]), ss[es[8]] >>= es[11], ss[es[86]] -= es[11])
+                     } while (ss[es[86]] > es[22]);
```

#### 2634. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19623` → after: `L19798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19798) · [Before (L19623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19623)

```diff
-                   } return UU[sU[22]] > -sU[2] && UU[sU[17]].push((UU[-sU[54]] | UU[sU[22]] << UU[sU[9]]) & sU[11]), PU(UU[sU[17]])
+                   } return ss[es[22]] > -es[2] && ss[es[10]].push((ss[es[8]] | ss[es[22]] << ss[es[86]]) & es[12]), Ss(ss[es[10]])
```

#### 2635. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19627` → after: `L19802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19802) · [Before (L19627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19627)

```diff
-               return UU[sU[12]] = sU[2], typeof WU[UU[sU[1]]] === sU[18] ? WU[UU[sU[1]]] = FU(KU[UU[sU[1]]]) : WU[UU[sU[1]]]
+               return ss[es[13]] = es[2], typeof Ks[ss[es[1]]] === es[16] ? Ks[ss[es[1]]] = fs(ws[ss[es[1]]]) : Ks[ss[es[1]]]
```

#### 2636. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19662-L19669` → after: `L19805-L19841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19805-L19841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19805-L19841) · [Before (L19662-L19669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19662-L19669)

```diff
-         function uU(...uU) {
-           return uU[sU[12]] = sU[2], typeof WU[uU[sU[1]]] === sU[18] ? WU[uU[sU[1]]] = UU(KU[uU[sU[1]]]) : WU[uU[sU[1]]]
-         }
-         let FU = sU[55];
-         EU(setInterval((() => {
-           if (!FU && (0, bU[sU[36]])()) {
-             let UU = sU[59];
-             EU(FU = sU[47], (0, qU[GU(106)])(CU.oj, UU))
+             function Gs(...ss) {
+               function ds(...ss) {
+                 return ss[es[13]] = es[2], typeof Ks[ss[es[1]]] === es[16] ? Ks[ss[es[1]]] = function(...ss) {
+                   for (Ws(ss[es[13]] = es[2], ss[es[5]] = 'T2L6]O8W3;xN17{9fX|[:ZoYw5`H}%!FPv$?rt(u)pI>Uj+b*@~,<Md#l/Az"&0Ee^nqBa.G=4y_iCDVJhcSKRgQmsk', ss[es[43]] = "" + (ss[es[1]] || ""), ss[es[4]] = ss[es[43]].length, ss[-es[103]] = [], ss[es[8]] = es[1], ss[es[20]] = es[1], s … [truncated]
+                     if (ss[es[52]] = ss[es[5]].indexOf(ss[es[43]][ss[es[44]]]), ss[es[52]] !== -es[2])
+                       if (ss[es[22]] < es[1]) ss[es[22]] = ss[es[52]];
+                       else {
+                         Ws(ss[es[22]] += ss[es[52]] * es[31], ss[es[8]] |= ss[es[22]] << ss[es[20]], ss[es[20]] += (ss[es[22]] & es[34]) > es[35] ? es[36] : es[37]);
+                         do {
+                           Ws(ss[-es[103]].push(ss[es[8]] & es[12]), ss[es[8]] >>= es[11], ss[es[20]] -= es[11])
+                         } while (ss[es[20]] > es[22]);
+                         ss[es[22]] = -es[2]
+                       } return ss[es[22]] > -es[2] && ss[-es[103]].push((ss[es[8]] | ss[es[22]] << ss[es[20]]) & es[12]), Ss(ss[-es[103]])
+                 }(ws[ss[es[1]]]) : Ks[ss[es[1]]]
+               }
+               ss[es[13]] = es[1];
+ ... (21 more added lines; see GitHub link above)
```

#### 2637. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19671-L19672` → after: `L19843-L19890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19843-L19890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19843-L19890) · [Before (L19671-L19672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19671-L19672)

```diff
-         }), 9521), (0, qU[uU(107) + uU(108)])((() => {
-           FU = sU[55]
+         }), 9039), (0, Os[ds(139) + ds(140)])(((...ss) => {
+           ss[es[13]] = es[1],
+             function(...ss) {
+               return ss[es[13]] = es[2], typeof Ks[ss[es[1]]] === es[16] ? Ks[ss[es[1]]] = function(...ss) {
+                 for (Ws(ss[es[13]] = es[2], ss[es[2]] = 'AkLnBYVEWOIQdRGPMKfgCcsHehUDJNZXqrilatSFTojmbp}7y<?;0{`#&)~!u1(*[@="$/3>|%5+9]z_x2:^4v6.8,w', ss[-es[105]] = "" + (ss[es[1]] || ""), ss[es[14]] = ss[-es[105]].length, ss[-es[110]] = [], ss[-es[109]] = es[1], ss[es[9]] = es[ … [truncated]
+                   if (ss[es[107]] = ss[es[2]].indexOf(ss[-es[105]][ss[es[106]]]), ss[es[107]] !== -es[2])
+                     if (ss[-es[108]] < es[1]) ss[-es[108]] = ss[es[107]];
+                     else {
+                       Ws(ss[-es[108]] += ss[es[107]] * es[31], ss[-es[109]] |= ss[-es[108]] << ss[es[9]], ss[es[9]] += (ss[-es[108]] & es[34]) > es[35] ? es[36] : es[37]);
+                       do {
+                         Ws(ss[-es[110]].push(ss[-es[109]] & es[12]), ss[-es[109]] >>= es[11], ss[es[9]] -= es[11])
+                       } while (ss[es[9]] > es[22]);
+                       ss[-es[108]] = -es[2]
+                     } return ss[-es[108]] > -es[2] && ss[-es[110]].push((ss[-es[109]] | ss[-es[108]] << ss[es[9]]) & es[12]), Ss(ss[-es[110]])
+               }(ws[ss[es[1]]]) : Ks[ss[es[1]]]
+             }(es[51]) in bs && function(...ss) {
+ ... (32 more added lines; see GitHub link above)
```

#### 2638. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19676-L19688` → after: `L19894-L19906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19894-L19906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19894-L19906) · [Before (L19676-L19688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19676-L19688)

```diff
-     var yU, cU, zU, JU, SU, ZU, jU, QU, rU, IU = FU(41464),
-       kU = FU(41471),
-       BU = FU(40646),
-       MU = FU(40652),
-       XU = FU(40637),
-       RU = FU(41777),
-       fU = FU(5144),
-       lU = FU(5147),
-       OU = FU(40551),
-       TU = FU(40504),
-       HU = FU(40577),
-       mU = FU(40563);
-     class wU extends IU.e {
+     var cs, Hs, vs, Us, Ts, ys, Zs, Cs, As, zs = xs(41368),
+       as = xs(41372),
+       ls = xs(40517),
+       os = xs(40522),
+       ms = xs(40505),
+       Is = xs(41706),
+       Qs = xs(5046),
+       ks = xs(5051),
+       Ps = xs(40422),
+       ns = xs(40380),
+       Ms = xs(40451),
+       ts = xs(40434);
+     class hs extends zs.b {
```

#### 2639. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19693` → after: `L19911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19911) · [Before (L19693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19693)

```diff
-           de: FU,
+           Dw: xs,
```

#### 2640. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19700` → after: `L19918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19918) · [Before (L19700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19700)

```diff
-           } = aU[gU], pU = fU.e.getTexture(`${uU}${gU}_Atlas`, lU.j.LIFEFORM_ATLAS).url, {
+           } = Bs[Gs], Ys = Qs.c.getTexture(`${ds}${Gs}_Atlas`, ks.j.LIFEFORM_ATLAS).url, {
```

#### 2641. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19702-L19704` → after: `L19920-L19922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19920-L19922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19920-L19922) · [Before (L19702-L19704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19702-L19704)

```diff
-           } = (0, OU.d)({
-             name: `${uU}${gU}SpriteSheet`,
-             de: FU,
+           } = (0, Ps.e)({
+             name: `${ds}${Gs}SpriteSheet`,
+             Dw: xs,
```

#### 2642. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19706` → after: `L19924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19924) · [Before (L19706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19706)

```diff
-               transparencyMode: TU.c.MATERIAL_ALPHATEST,
+               transparencyMode: ns.b.MATERIAL_ALPHATEST,
```

#### 2643. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19712` → after: `L19930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19930) · [Before (L19712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19712)

```diff
-                 samplingMode: HU.j.nearestNearestMipLinear,
+                 samplingMode: Ms.i.nearestNearestMipLinear,
```

#### 2644. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19721` → after: `L19939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19939) · [Before (L19721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19721)

```diff
-               (0, kU.b)(uU, UU, 1, 1), (0, mU.t)(uU, BU.b), (0, MU.c)(uU, (0, bU.i)().Io), (0, XU.d)(uU), (0, mU.N)(uU)
+               (0, as.d)(ds, ss, 1, 1), (0, ts.w)(ds, ls.d), (0, os.d)(ds, (0, is.e)().CE), (0, ms.d)(ds), (0, ts.O)(ds)
```

#### 2645. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L19723-L20151` → after: `L19941-L19964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19941-L19964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19941-L19964) · [Before (L19723-L20151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L19723-L20151)

```diff
-             freeze: !0
-           });
-           for (const uU of tU.meshes) this.isPartOfMeshGroup(uU, gU) && (uU.material = nU)
-         }
-       }
-       updateVariation(UU, uU, FU) {
-         const tU = (0, RU.c)(uU, FU);
-         if (!tU) return void console.error(`No texture metadata found for variation "${FU}" of mob type "${uU}"`);
-         const {
-           atlasIdx1: aU,
-           atlasIdx2: gU,
-           atlasIdx3: pU
-         } = tU;
-         this.updateAtlas(UU, {
-           1: aU,
-           2: gU,
- ... (413 more removed lines; see GitHub link above)
+             freeze: !0
+           });
+           for (const ds of fs.meshes) this.isPartOfMeshGroup(ds, Gs) && (ds.material = Xs)
+         }
+       }
+       updateVariation(ss, ds, xs) {
+         const fs = (0, Is.d)(ds, xs);
+         if (!fs) return void console.error(`No texture metadata found for variation "${xs}" of mob type "${ds}"`);
+         const {
+           atlasIdx1: Bs,
+           atlasIdx2: Gs,
+           atlasIdx3: Ys
+         } = fs;
+         this.updateAtlas(ss, {
+           1: Bs,
+           2: Gs,
+ ... (8 more added lines; see GitHub link above)
```

#### 2646. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20153-L20166` → after: `L19966-L19968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19966-L19968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19966-L19968) · [Before (L20153-L20166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20153-L20166)

```diff
-               function KU(...uU) {
-                 if (uu(uU[YU[13]] = YU[1], uU[-YU[27]] = YU[19], uU[YU[2]] = YU[19], uU[YU[103]] = YU[19], uU[-YU[56]] = YU[19], uU[YU[17]] = YU[19]), aU > tU) {
-                   function gU(...UU) {
-                     for (uu(UU[YU[13]] = YU[2], UU[YU[34]] = 'eHNrWXRmbPKqZjo7:![C1I$8*/F2nM3sQ&V~Yy;LdxpaD%hi+c(BEJAkO.9`,u?=0T]St6Gvg@lf}"4^wz_5)<>U#{|', UU[YU[16]] = "" + (UU[YU[1]] || ""), UU[YU[99]] = UU[YU[16]].length, UU[YU[17]] = [], UU[-YU[7]] = YU[1], UU[YU[9]] = YU[1], … [truncated]
-                       if (UU[YU[100]] = UU[YU[34]].indexOf(UU[YU[16]][UU[-YU[98]]]), UU[YU[100]] !== -YU[2])
-                         if (UU[YU[35]] < YU[1]) UU[YU[35]] = UU[YU[100]];
-                         else {
-                           uu(UU[YU[35]] += UU[YU[100]] * YU[36], UU[-YU[7]] |= UU[YU[35]] << UU[YU[9]], UU[YU[9]] += (UU[YU[35]] & YU[39]) > YU[40] ? YU[41] : YU[42]);
-                           do {
-                             uu(UU[YU[17]].push(UU[-YU[7]] & YU[12]), UU[-YU[7]] >>= YU[11], UU[YU[9]] -= YU[11])
-                           } while (UU[YU[9]] > YU[23]);
-                           UU[YU[35]] = -YU[2]
-                         } return UU[YU[35]] > -YU[2] && UU[YU[17]].push((UU[-YU[7]] | UU[YU[35]] << UU[YU[9]]) & YU[12]), DU(UU[YU[17]])
-                   }
+     function sj(...ss) {
+       return ss[Ds[12]] = Ds[0], typeof Us !== Ds[16] && Us ? (new Us).decode(new Ts(ss[Ds[2]])) : typeof ys !== Ds[16] && ys ? ys.from(ss[Ds[2]]).toString("utf-8") : As(ss[Ds[2]])
+     }
```

#### 2647. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20168-L20189` → after: `L19970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19970) · [Before (L20168-L20189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20168-L20189)

```diff
-                   function pU(UU) {
-                     return typeof yU[UU] === YU[18] ? yU[UU] = gU(cU[UU]) : yU[UU]
-                   }
-                   throw Error(pU(166))
-                 }
-                 if (aU == tU) return YU[28];
-                 if (uu(uU[-YU[27]] = FU[aU] & YU[12], aU++), (uU[-YU[27]] & YU[50]) == YU[1]) return uU[-YU[27]];
-                 if ((uU[-YU[27]] & YU[67]) == YU[62]) {
-                   if (uu(uU[YU[2]] = WU(), uU[YU[17]] = (uU[-YU[27]] & YU[51]) << YU[9] | uU[YU[2]]), uU[YU[17]] >= YU[50]) return uU[YU[17]];
-                   {
-                     function nU(...UU) {
-                       for (uu(UU[YU[13]] = YU[2], UU[YU[34]] = '.7u]};kD&4ohQpdC"/2gVcSvN9>B?XEZ,bL~%r[w{!RIOax$|jTnW)HteKYGPAfq51_3@*isMm(#^6=JUFl:y<z`08+', UU[YU[101]] = "" + (UU[YU[1]] || ""), UU[YU[4]] = UU[YU[101]].length, UU[YU[17]] = [], UU[YU[37]] = YU[1], UU[YU[102]] = Y … [truncated]
-                         if (UU[YU[29]] = UU[YU[34]].indexOf(UU[YU[101]][UU[YU[11]]]), UU[YU[29]] !== -YU[2])
-                           if (UU[YU[23]] < YU[1]) UU[YU[23]] = UU[YU[29]];
-                           else {
-                             uu(UU[YU[23]] += UU[YU[29]] * YU[36], UU[YU[37]] |= UU[YU[23]] << UU[YU[102]], UU[YU[102]] += (UU[YU[23]] & YU[39]) > YU[40] ? YU[41] : YU[42]);
- ... (6 more removed lines; see GitHub link above)
+     function jj() {}
```

#### 2648. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20191-L20211` → after: `L19972-L20028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R19972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L19972-L20028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L19972-L20028) · [Before (L20191-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20191-L20211)

```diff
-                     function dU(...UU) {
-                       return UU[YU[13]] = YU[2], typeof yU[UU[YU[1]]] === YU[18] ? yU[UU[YU[1]]] = nU(cU[UU[YU[1]]]) : yU[UU[YU[1]]]
-                     }
-                     throw Error(dU(167))
-                   }
-                 }
-                 if ((uU[-YU[27]] & YU[72]) == YU[67]) {
-                   if (uu(uU[YU[2]] = WU(), uU[YU[103]] = WU(), uU[YU[17]] = (uU[-YU[27]] & YU[52]) << YU[24] | uU[YU[2]] << YU[9] | uU[YU[103]]), uU[YU[17]] >= YU[104]) return NU(uU[YU[17]]), uU[YU[17]];
-                   {
-                     function AU(...UU) {
-                       for (uu(UU[YU[13]] = YU[2], UU[YU[2]] = '1HAVSBWaPnK]JX#L(4usT%t}.e|v286`/={d^hzMcY;)GmC5Db!,0ip:3<qwfkU?9IZ+Er7$Fl&*[g~"O@N>jRoQx_y', UU[YU[16]] = "" + (UU[YU[1]] || ""), UU[YU[94]] = UU[YU[16]].length, UU[YU[15]] = [], UU[YU[105]] = YU[1], UU[YU[9]] = YU[1 … [truncated]
-                         if (UU[YU[61]] = UU[YU[2]].indexOf(UU[YU[16]][UU[YU[3]]]), UU[YU[61]] !== -YU[2])
-                           if (UU[YU[23]] < YU[1]) UU[YU[23]] = UU[YU[61]];
-                           else {
-                             uu(UU[YU[23]] += UU[YU[61]] * YU[36], UU[YU[105]] |= UU[YU[23]] << UU[YU[9]], UU[YU[9]] += (UU[YU[23]] & YU[39]) > YU[40] ? YU[41] : YU[42]);
-                             do {
- ... (5 more removed lines; see GitHub link above)
+     function dj() {
+       dj = function() {}
+     }
+     dj(cs = {}, Hs = ["xSM,5__#m?`6=y8:z=!(|Uj!(?`h8)McX9`,RSUufp*f{0O;v+A3", '6e"6yZ<ZRT?0Y%', "Mf}zYADX(L=^,RSkN%RJ^E$!3", "T_W|>Wq;o5_0l7", "mt]16Z0wIf}b@OR;VP^>o", "B_zHi0Az{5>Q`S:xaaCz!z!m0u[|_%$cUG`>#Kux.w^B=%", 'EQY0e?N1bwxXo]@cfdiJv^}o/w"oU7{L,a:Ys{6<oT)?yR6!aG1$i]4B3,Cy4 … [truncated]
+       dj(ss[Ds[12]] = Ds[2], ss[Ds[14]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], ss[Ds[4]] = Ds[18], ss[Ds[9]] = []);
+       try {
+         dj(ss[Ds[4]] = Object, ss[Ds[9]][Ds[27]]("".__proto__.constructor.name))
+       } catch (Hs) {}
+ ... (41 more added lines; see GitHub link above)
```

#### 2649. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20213-L20221` → after: `L20030-L20032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20030-L20032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20030-L20032) · [Before (L20213-L20221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20213-L20221)

```diff
-                     function oU(...UU) {
-                       return UU[YU[13]] = YU[2], typeof yU[UU[YU[1]]] === YU[18] ? yU[UU[YU[1]]] = AU(cU[UU[YU[1]]]) : yU[UU[YU[1]]]
-                     }
-                     throw Error(oU(168))
-                   }
-                 }
-                 if ((uU[-YU[27]] & YU[106]) == YU[72] && (uu(uU[YU[2]] = WU(), uU[YU[103]] = WU(), uU[-YU[56]] = WU(), uU[YU[17]] = (uU[-YU[27]] & YU[23]) << YU[53] | uU[YU[2]] << YU[24] | uU[YU[103]] << YU[9] | uU[-YU[56]]), uU[YU[17]] >= YU[44] && uU[YU[17]] <= YU[107])) return … [truncated]
-                 throw Error(UU(169))
-               }
+         function ds(...ds) {
+           return ds[Ds[12]] = Ds[0], typeof cs[ds[Ds[2]]] === Ds[16] ? cs[ds[Ds[2]]] = ss(Hs[ds[Ds[2]]]) : cs[ds[Ds[2]]]
+         }
```

#### 2650. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20223-L20244` → after: `L20034-L20051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20034-L20051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20034-L20051) · [Before (L20223-L20244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20223-L20244)

```diff
-               function xU(...UU) {
-                 for (uu(UU[YU[13]] = YU[2], FU = pU(UU[YU[1]]), tU = FU.length, aU = YU[1], UU[YU[108]] = [], UU[YU[0]] = YU[19]);
-                   (UU[YU[0]] = KU()) !== YU[28];) UU[YU[108]].push(UU[YU[0]]);
-                 return nU(UU[YU[108]])
-               }
-               uu(FU = void 0, tU = void 0, aU = void 0), uu(uU.version = UU(170), uU.encode = oU, uU.decode = xU)
-             }(typeof exports === UU(171) + UU(YU[97]) ? this.utf8 = {} : exports)
-           }(), tU = YU[28]
-         })))
-       }
-     })(), (() => {
-       if (YU[30]) {
-         let UU = YU[28];
-         uu(setInterval(((...uU) => {
-           if (uU[YU[13]] = YU[1], VU(YU[115]) in Uu && function(...UU) {
-               uu(UU[YU[13]] = YU[1], UU[YU[34]] = function(uU, FU, tU) {
- ... (6 more removed lines; see GitHub link above)
+         function xs(...ss) {
+           dj(ss[Ds[12]] = Ds[2], ss[-Ds[51]] = function(...ds) {
+             return ds[Ds[12]] = Ds[21], ss[Ds[4]]({}, ds[Ds[2]], ds[Ds[0]])
+           }, ss[Ds[4]] = function(...ds) {
+             if (dj(ds[Ds[12]] = Ds[20], ds[Ds[22]] = {}), ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]] !== Ds[18]) return ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]];
+             if (ds[Ds[0]] === ds[Ds[21]]) return Ds[49];
+             for (ds[Ds[29]] = Ds[2]; ds[Ds[29]] < ds[Ds[0]].length; ds[Ds[29]]++) ds[Ds[22]][ds[Ds[0]][ds[Ds[29]]]] === Ds[18] && (ds[Ds[22]][ds[Ds[0]][ds[Ds[29]]]] = Ds[2]), ds[Ds[22]][ds[Ds[21]][ds[Ds[29]]]] === Ds[18] && (ds[Ds[22]][ds[Ds[21]][ds[Ds[29]]]] = Ds[2]), dj(ds[Ds[2 … [truncated]
+             for (ds[Ds[7]] in ds[Ds[22]])
+               if (ds[Ds[22]][ds[Ds[7]]] !== Ds[2]) return ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]] = Ds[50], Ds[50];
+             for (ds[Ds[8]] = Ds[0]; ds[Ds[8]] < ds[Ds[0]].length; ds[Ds[8]]++)
+               if (ss[Ds[4]](ds[Ds[2]], ds[Ds[0]].substr(Ds[2], ds[Ds[8]]), ds[Ds[21]].substr(Ds[2], ds[Ds[8]])) && ss[Ds[4]](ds[Ds[2]], ds[Ds[0]].substr(ds[Ds[8]]), ds[Ds[21]].substr(ds[Ds[8]])) || ss[Ds[4]](ds[Ds[2]], ds[Ds[0]].substr(Ds[2], ds[Ds[8]]), ds[Ds[21]].substr(ds[Ds[2 … [truncated]
+             return ds[Ds[2]][ds[Ds[0]] + ds[Ds[21]]] = Ds[50], Ds[50]
+           }, console.log(ss[-Ds[51]]))
+         }
+         ds(Ds[34]) in jj && xs();
+         let fs = Ds[50];
+ ... (2 more added lines; see GitHub link above)
```

#### 2651. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20246-L20248` → after: `L20053-L20055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20053-L20055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20053-L20055) · [Before (L20246-L20248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20246-L20248)

```diff
-               for (uu(UU[YU[13]] = YU[2], UU[YU[34]] = '(wzu8RF[*l+<GoXc`/}xJ"6Hh0f4#dZ!^Nkb)$:EVSID;53YWPy.~@CMLrBAv9ta1{%=Q?_Oj,>ep&2nqTm7g|isUK]', UU[YU[0]] = "" + (UU[YU[1]] || ""), UU[YU[4]] = UU[YU[0]].length, UU[YU[17]] = [], UU[YU[55]] = YU[1], UU[YU[110]] = YU[1], UU[YU[ … [truncated]
-                 if (UU[YU[109]] = UU[YU[34]].indexOf(UU[YU[0]][UU[YU[11]]]), UU[YU[109]] !== -YU[2])
-                   if (UU[YU[23]] < YU[1]) UU[YU[23]] = UU[YU[109]];
+               for (dj(ss[Ds[12]] = Ds[0], ss[-Ds[54]] = 'vcDHmqngKdfrC0bOue&+P#Z,F$>Jy2}(j"kX~1BLM4_7!z9=WIYRl<*[h|tA5o36Sas?^/`]EN@TU:wG.{i%px8)Q;V', ss[Ds[29]] = "" + (ss[Ds[2]] || ""), ss[Ds[53]] = ss[Ds[29]].length, ss[Ds[56]] = [], ss[Ds[55]] = Ds[2], ss[Ds[15]] = Ds[2], ss[ … [truncated]
+                 if (ss[Ds[5]] = ss[-Ds[54]].indexOf(ss[Ds[29]][ss[-Ds[52]]]), ss[Ds[5]] !== -Ds[0])
+                   if (ss[Ds[33]] < Ds[2]) ss[Ds[33]] = ss[Ds[5]];
```

#### 2652. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20250` → after: `L20057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20057) · [Before (L20250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20250)

```diff
-                     uu(UU[YU[23]] += UU[YU[109]] * YU[36], UU[YU[55]] |= UU[YU[23]] << UU[YU[110]], UU[YU[110]] += (UU[YU[23]] & YU[39]) > YU[40] ? YU[41] : YU[42]);
+                     dj(ss[Ds[33]] += ss[Ds[5]] * Ds[34], ss[Ds[55]] |= ss[Ds[33]] << ss[Ds[15]], ss[Ds[15]] += (ss[Ds[33]] & Ds[36]) > Ds[37] ? Ds[38] : Ds[39]);
```

#### 2653. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20252-L20255` → after: `L20059-L20066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20059-L20066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20059-L20066) · [Before (L20252-L20255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20252-L20255)

```diff
-                       uu(UU[YU[17]].push(UU[YU[55]] & YU[12]), UU[YU[55]] >>= YU[11], UU[YU[110]] -= YU[11])
-                     } while (UU[YU[110]] > YU[23]);
-                     UU[YU[23]] = -YU[2]
-                   } return UU[YU[23]] > -YU[2] && UU[YU[17]].push((UU[YU[55]] | UU[YU[23]] << UU[YU[110]]) & YU[12]), DU(UU[YU[17]])
+                       dj(ss[Ds[56]].push(ss[Ds[55]] & Ds[11]), ss[Ds[55]] >>= Ds[10], ss[Ds[15]] -= Ds[10])
+                     } while (ss[Ds[15]] > Ds[25]);
+                     ss[Ds[33]] = -Ds[0]
+                   } return ss[Ds[33]] > -Ds[0] && ss[Ds[56]].push((ss[Ds[55]] | ss[Ds[33]] << ss[Ds[15]]) & Ds[11]), sj(ss[Ds[56]])
+             }
+ 
+             function ds(...ds) {
+               return ds[Ds[12]] = Ds[0], typeof cs[ds[Ds[2]]] === Ds[16] ? cs[ds[Ds[2]]] = ss(Hs[ds[Ds[2]]]) : cs[ds[Ds[2]]]
```

#### 2654. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20259` → after: `L20070-L20082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20070-L20082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20070-L20082) · [Before (L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20259)

```diff
-               return UU[YU[13]] = YU[2], typeof yU[UU[YU[1]]] === YU[18] ? yU[UU[YU[1]]] = FU(cU[UU[YU[1]]]) : yU[UU[YU[1]]]
+               dj(ss[Ds[12]] = Ds[2], ss[-Ds[57]] = function(...ds) {
+                 return ds[Ds[12]] = Ds[21], ss[Ds[4]]({}, ds[Ds[2]], ds[Ds[0]])
+               }, ss[Ds[4]] = function(ds, xs, fs) {
+                 var Bs, Gs, Ys, Xs = {};
+                 if (ds[xs + fs] !== Ds[18]) return ds[xs + fs];
+                 if (xs === fs) return Ds[49];
+                 for (Bs = Ds[2]; Bs < xs.length; Bs++) Xs[xs[Bs]] === Ds[18] && (Xs[xs[Bs]] = Ds[2]), Xs[fs[Bs]] === Ds[18] && (Xs[fs[Bs]] = Ds[2]), dj(Xs[xs[Bs]]++, Xs[fs[Bs]]--);
+                 for (Gs in Xs)
+                   if (Xs[Gs] !== Ds[2]) return ds[xs + fs] = Ds[50], Ds[50];
+                 for (Ys = Ds[0]; Ys < xs.length; Ys++)
+                   if (ss[Ds[4]](ds, xs.substr(Ds[2], Ys), fs.substr(Ds[2], Ys)) && ss[Ds[4]](ds, xs.substr(Ys), fs.substr(Ys)) || ss[Ds[4]](ds, xs.substr(Ds[2], Ys), fs.substr(fs.length - Ys)) && ss[Ds[4]](ds, xs.substr(Ys), fs.substr(Ds[2], fs.length - Ys))) return ds[xs + fs] = … [truncated]
+                 return ds[xs + fs] = Ds[50], Ds[50]
+               }, console.log(ss[-Ds[57]]))
```

#### 2655. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20262-L20271` → after: `L20086-L20090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20086-L20090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20086-L20090) · [Before (L20262-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20262-L20271)

```diff
-               [tU(174) + "su"]: tU(175),
-               [tU(176) + "v7"]: tU(177) + tU(178),
-               "1s": tU(179),
-               [tU(YU[112])]: tU(181),
-               [tU(182) + tU(183)]: tU(184) + tU(185),
-               [tU(YU[103])]: tU(187),
-               [tU(YU[70])]: tU(189),
-               [tU(190)]: tU(191),
-               [tU(YU[62])]: tU(193) + tU(194) + "5",
-               [tU(195) + tU(YU[100])]: tU(YU[116]) + tU(YU[20]) + YU[16]
+               [ds(93)]: ds(94) + "1e",
+               [ds(95) + ds(96)]: ds(97) + "n",
+               [ds(98)]: ds(99) + ds(100),
+               [ds(101)]: ds(102),
+               [ds(103) + "3i"]: ds(104)
```

#### 2656. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20273` → after: `L20092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20092) · [Before (L20273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20273)

```diff
-             uu(UU = YU[30], (YU[1], qU[tU(199)])(CU.sj, aU))
+             dj(fs = Ds[49], (Ds[2], Os[ds(105)])(ps.rj, Bs))
```

#### 2657. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20275-L20276` → after: `L20094-L20095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20094-L20095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20094-L20095) · [Before (L20275-L20276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20275-L20276)

```diff
-         }), 12693), (YU[1], qU[VU(YU[101]) + VU(201)])(((...uU) => {
-           uU[YU[13]] = YU[1],
+         }), 6372), (Ds[2], Os[ds(106) + ds(107)])(((...ss) => {
+           ss[Ds[12]] = Ds[2],
```

#### 2658. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20278-L20281` → after: `L20097-L20102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20097-L20102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20097-L20102) · [Before (L20278-L20281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20278-L20281)

```diff
-               return UU[YU[13]] = YU[2], typeof yU[UU[YU[1]]] === YU[18] ? yU[UU[YU[1]]] = function(...UU) {
-                 for (uu(UU[YU[13]] = YU[2], UU[YU[111]] = 'vAx:@BG)UgCmVbj;^fuz1(O2h_6Ll{|QPy[&*DwKE?4dY0$3#NiH%,k}eMF.+5p8~rT>qoc!I9a/tRJX"7`W]sSZ<=n', UU[YU[0]] = "" + (UU[YU[1]] || ""), UU[YU[114]] = UU[YU[0]].length, UU[YU[17]] = [], UU[YU[112]] = YU[1], UU[YU[38]] = YU[1], U … [truncated]
-                   if (UU[-YU[115]] = UU[YU[111]].indexOf(UU[YU[0]][UU[YU[3]]]), UU[-YU[115]] !== -YU[2])
-                     if (UU[-YU[113]] < YU[1]) UU[-YU[113]] = UU[-YU[115]];
+               return ss[Ds[12]] = Ds[0], typeof cs[ss[Ds[2]]] === Ds[16] ? cs[ss[Ds[2]]] = function(ss) {
+                 var ds, xs, fs, Bs, Gs, Ys, Xs;
+                 for (dj(ds = "" + (ss || ""), xs = ds.length, fs = [], Bs = Ds[2], Gs = Ds[2], Ys = -Ds[0]), Xs = Ds[2]; Xs < xs; Xs++) {
+                   var rs = '|.1)4:6^@]>z&kx0}9G*tZF5+J=RTd;u%IOp7"(b~fsDHCm2V<WX{BPM3!$Svwnhy/L#iAl`?_gKEe,UcoNr[aQ8Yqj'.indexOf(ds[Xs]);
+                   if (rs !== -Ds[0])
+                     if (Ys < Ds[2]) Ys = rs;
```

#### 2659. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20283` → after: `L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20104) · [Before (L20283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20283)

```diff
-                       uu(UU[-YU[113]] += UU[-YU[115]] * YU[36], UU[YU[112]] |= UU[-YU[113]] << UU[YU[38]], UU[YU[38]] += (UU[-YU[113]] & YU[39]) > YU[40] ? YU[41] : YU[42]);
+                       dj(Ys += rs * Ds[34], Bs |= Ys << Gs, Gs += (Ys & Ds[36]) > Ds[37] ? Ds[38] : Ds[39]);
```

#### 2660. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20285-L20296` → after: `L20106-L20127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20106-L20127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20106-L20127) · [Before (L20285-L20296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20285-L20296)

```diff
-                         uu(UU[YU[17]].push(UU[YU[112]] & YU[12]), UU[YU[112]] >>= YU[11], UU[YU[38]] -= YU[11])
-                       } while (UU[YU[38]] > YU[23]);
-                       UU[-YU[113]] = -YU[2]
-                     } return UU[-YU[113]] > -YU[2] && UU[YU[17]].push((UU[YU[112]] | UU[-YU[113]] << UU[YU[38]]) & YU[12]), DU(UU[YU[17]])
-               }(cU[UU[YU[1]]]) : yU[UU[YU[1]]]
-             }(202) in Uu && function(...UU) {
-               function uU() {}
-               UU[YU[13]] = YU[1], uu(UU[YU[16]] = function(...UU) {
-                 for (uu(UU[YU[13]] = YU[0], UU[YU[0]] = YU[1], UU[YU[16]] = YU[1], UU[YU[117]] = new uU(YU[1]), UU[YU[116]] = UU[YU[117]], UU[YU[59]] = UU[YU[1]], UU[YU[38]] = UU[YU[2]]); UU[YU[59]] !== YU[118] || UU[YU[38]] !== YU[118];) uu(UU[YU[16]] = (UU[YU[59]] ? UU[YU[59]]. … [truncated]
-                 return UU[YU[0]] && (UU[YU[116]].next = new uU(UU[YU[0]])), UU[YU[117]].next
-               }, console.log(UU[YU[16]]))
-             }(), UU = YU[28]
+                         dj(fs.push(Bs & Ds[11]), Bs >>= Ds[10], Gs -= Ds[10])
+                       } while (Gs > Ds[25]);
+                       Ys = -Ds[0]
+                     }
+                 }
+                 return Ys > -Ds[0] && fs.push((Bs | Ys << Gs) & Ds[11]), sj(fs)
+               }(Hs[ss[Ds[2]]]) : cs[ss[Ds[2]]]
+             }(108) + "Y" in jj && function(...ss) {
+               dj(ss[Ds[12]] = Ds[2], ss[Ds[4]] = function(...ss) {
+                 for (dj(ss[Ds[12]] = Ds[0], ss[-Ds[37]] = ss[Ds[2]].length, ss[Ds[59]] = [], ss[-Ds[54]] = Ds[2], ss[Ds[19]] = Ds[2], ss[Ds[2]].sort(((ss, ds) => ss - ds))), ss[Ds[58]] = Ds[2]; ss[Ds[58]] < ss[-Ds[37]]; ss[Ds[58]]++)
+                   if (!(ss[Ds[58]] > Ds[2] && ss[Ds[2]][ss[Ds[58]]] === ss[Ds[2]][ss[Ds[58]] - Ds[0]]))
+                     for (dj(ss[-Ds[54]] = ss[Ds[58]] + Ds[0], ss[Ds[19]] = ss[-Ds[37]] - Ds[0]); ss[-Ds[54]] < ss[Ds[19]];)
+                       if (ss[Ds[2]][ss[Ds[58]]] + ss[Ds[2]][ss[-Ds[54]]] + ss[Ds[2]][ss[Ds[19]]] < Ds[2]) ss[-Ds[54]]++;
+                       else if (ss[Ds[2]][ss[Ds[58]]] + ss[Ds[2]][ss[-Ds[54]]] + ss[Ds[2]][ss[Ds[19]]] > Ds[2]) ss[Ds[19]]--;
+                 else {
+                   for (ss[Ds[59]].push([ss[Ds[2]][ss[Ds[58]]], ss[Ds[2]][ss[-Ds[54]]], ss[Ds[2]][ss[Ds[19]]]]); ss[-Ds[54]] < ss[Ds[19]] && ss[Ds[2]][ss[-Ds[54]]] === ss[Ds[2]][ss[-Ds[54]] + Ds[0]];) ss[-Ds[54]]++;
+ ... (6 more added lines; see GitHub link above)
```

#### 2661. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20300` → after: `L20131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20131) · [Before (L20300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20300)

```diff
-     var Fu = FU(721);
+     var xj = xs(744);
```

#### 2662. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20423` → after: `L20254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20254) · [Before (L20423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20423)

```diff
-     class au extends xU.d {
+     class Jj extends Ls.e {
```

#### 2663. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20425` → after: `L20256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20256) · [Before (L20425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20425)

```diff
-         if (super(UU), UU.lifeformType !== gu) throw new Error(`NPC Meshes are not supported for lifeform type "${UU.lifeformType}"`)
+         if (super(ss), ss.lifeformType !== Bj) throw new Error(`NPC Meshes are not supported for lifeform type "${ss.lifeformType}"`)
```

#### 2664. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20428` → after: `L20259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20259) · [Before (L20428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20428)

```diff
-         const tU = (0, bU.i)().Io.ZY.getEntityId(UU),
+         const fs = (0, is.e)().CE.B_.getEntityId(ss),
```

#### 2665. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20449` → after: `L20280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20280) · [Before (L20449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20449)

```diff
-               pU.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", UU)
+               Ys.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "wool", ss)
```

#### 2666. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20457` → after: `L20288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20288) · [Before (L20457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20457)

```diff
-               pU.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", UU)
+               Ys.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "saddle", ss)
```

#### 2667. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20465` → after: `L20296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20296) · [Before (L20465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20465)

```diff
-               pU.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", UU)
+               Ys.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "antlers", ss)
```

#### 2668. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20474` → after: `L20305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20305) · [Before (L20474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20474)

```diff
-             super.onChangeClient(UU, uU), "ownerDbId" === UU && this.setCollarVisible(!(0, Fu.Q)(uU))
+             super.onChangeClient(ss, ds), "ownerDbId" === ss && this.setCollarVisible(!(0, xj.P)(ds))
```

#### 2669. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20477` → after: `L20308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20308) · [Before (L20477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20477)

```diff
-             pU.e[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", UU)
+             Ys.b[this.mobType].meshApi.setMeshGroupVisibility(this.getThinObjectId(), "collar", ss)
```

#### 2670. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20482` → after: `L20313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20313) · [Before (L20482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20482)

```diff
-         Player: xU.d,
+         Player: Ls.e,
```

#### 2671. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20485` → after: `L20316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20316) · [Before (L20485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20485)

```diff
-       du = Object.fromEntries(Object.entries(tU.b).map((UU => {
+       rj = Object.fromEntries(Object.entries(fs.e).map((ss => {
```

#### 2672. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20488-L20489` → after: `L20319-L20320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20319-L20320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20319-L20320) · [Before (L20488-L20489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20488-L20489)

```diff
-         const gU = (0, aU.d)(FU),
-           pU = null !== (uU = Nu[FU]) && void 0 !== uU ? uU : wU,
+         const Gs = (0, Bs.c)(xs),
+           Ys = null !== (ds = Xj[xs]) && void 0 !== ds ? ds : hs,
```

#### 2673. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20503` → after: `L20334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20334) · [Before (L20503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20503)

```diff
-                 atlas: null === UU.atlasTexture ? fU.e.getArmourAtlas() : fU.e.getTexture(UU.atlasTexture, lU.j.LIFEFORM_ATLAS).url,
+                 atlas: null === ss.atlasTexture ? Qs.c.getArmourAtlas() : Qs.c.getTexture(ss.atlasTexture, ks.j.LIFEFORM_ATLAS).url,
```

#### 2674. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20512` → after: `L20343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20343) · [Before (L20512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20512)

```diff
-           GA: nu[tU.handler],
+           Rr: Yj[fs.handler],
```

#### 2675. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20518` → after: `L20349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20349) · [Before (L20518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20518)

```diff
-   41445: (UU, uU, FU) => {
+   41340: (ss, ds, xs) => {
```

#### 2676. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20520` → after: `L20351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20351) · [Before (L20520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20520)

```diff
-       b: () => aU
+       e: () => Bs
```

#### 2677. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20522` → after: `L20353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20353) · [Before (L20522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20522)

```diff
-     var tU = FU(40499);
+     var fs = xs(40366);
```

#### 2678. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20525` → after: `L20356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20356) · [Before (L20525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20525)

```diff
-       return null !== uU && void 0 !== uU ? uU : tU.e[UU]
+       return null !== ds && void 0 !== ds ? ds : fs.c[ss]
```

#### 2679. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20528` → after: `L20359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20359) · [Before (L20528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20528)

```diff
-   41454: (UU, uU, FU) => {
+   41347: (ss, ds, xs) => {
```

#### 2680. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20531` → after: `L20362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20362) · [Before (L20531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20531)

```diff
-       i: () => aU
+       h: () => Bs
```

#### 2681. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20539` → after: `L20370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20370) · [Before (L20539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20539)

```diff
-   40634: (UU, uU, FU) => {
+   40499: (ss, ds, xs) => {
```

#### 2682. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20541` → after: `L20372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20372) · [Before (L20541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20541)

```diff
-       d: () => WU,
+       b: () => Ks,
```

#### 2683. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20544-L20549` → after: `L20375-L20380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20375-L20380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20375-L20380) · [Before (L20544-L20549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20544-L20549)

```diff
-     var tU = FU(40563),
-       aU = FU(40676),
-       gU = FU(40652),
-       pU = FU(40637),
-       nU = FU(40646),
-       NU = FU(40484);
+     var fs = xs(40434),
+       Bs = xs(40542),
+       Gs = xs(40522),
+       Ys = xs(40505),
+       Xs = xs(40517),
+       rs = xs(40346);
```

#### 2684. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20554` → after: `L20385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20385) · [Before (L20554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20554)

```diff
-       return dU.get((0, NU.g)(UU, uU))
+       return Es.get((0, rs.j)(ss, ds))
```

#### 2685. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20558` → after: `L20389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20389) · [Before (L20558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20558)

```diff
-       const WU = (0, NU.g)(uU, FU);
+       const Ks = (0, rs.j)(ds, xs);
```

#### 2686. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20561-L20563` → after: `L20392-L20394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20392-L20394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20392-L20394) · [Before (L20561-L20563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20561-L20563)

```diff
-         const AU = await (0, NU.k)(uU, UU.Io.de),
-           KU = (0, NU.f)(null !== FU && void 0 !== FU ? FU : uU, UU.Io.de, (uU => {
-             (0, tU.t)(uU, nU.b), (0, gU.c)(uU, UU.Io), (0, pU.d)(uU), (0, tU.N)(uU)
+         const qs = await (0, rs.k)(ds, ss.CE.Dw),
+           ws = (0, rs.g)(null !== xs && void 0 !== xs ? xs : ds, ss.CE.Dw, (ds => {
+             (0, fs.w)(ds, Xs.d), (0, Gs.d)(ds, ss.CE), (0, Ys.d)(ds), (0, fs.O)(ds)
```

#### 2687. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20565` → after: `L20396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20396) · [Before (L20565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20565)

```diff
-         (0, NU.l)(AU, KU, {
+         (0, rs.n)(qs, ws, {
```

#### 2688. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20569` → after: `L20400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20400) · [Before (L20569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20569)

```diff
-             (0, aU.f)(UU) || UU.vY().VY(UU)
+             (0, Bs.h)(ss) || ss.x_().N_(ss)
```

#### 2689. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20577` → after: `L20408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20408) · [Before (L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20577)

```diff
-   40484: (UU, uU, FU) => {
+   40346: (ss, ds, xs) => {
```

#### 2690. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20579-L20580` → after: `L20410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20410) · [Before (L20579-L20580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20579-L20580)

```diff
-       c: () => GU,
-       f: () => vU,
+       e: () => Rs,
```

#### 2691. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20585` → after: `L20415-L20416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20415-L20416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20415-L20416) · [Before (L20585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20585)

```diff
-       p: () => PU
+       r: () => ps,
+       s: () => Ss
```

#### 2692. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20587-L20594` → after: `L20418-L20425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20418-L20425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20418-L20425) · [Before (L20587-L20594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20587-L20594)

```diff
-     var tU = FU(40488),
-       aU = FU(40501),
-       gU = FU(40512),
-       pU = FU(40504),
-       nU = FU(40577),
-       NU = FU(40563),
-       dU = FU(40618),
-       AU = FU(229);
+     var fs = xs(40354),
+       Bs = xs(40375),
+       Gs = xs(40387),
+       Ys = xs(40380),
+       Xs = xs(40451),
+       rs = xs(40434),
+       Es = xs(40478),
+       qs = xs(139);
```

#### 2693. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20596-L20599` → after: `L20427-L20430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20427-L20430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20427-L20430) · [Before (L20596-L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20596-L20599)

```diff
-     var WU = FU(40392),
-       KU = FU(40520),
-       xU = FU(40551),
-       LU = FU(40604);
+     var Ks = xs(40271),
+       ws = xs(40398),
+       Ls = xs(40422),
+       Vs = xs(40469);
```

#### 2694. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20602` → after: `L20433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20433) · [Before (L20602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20602)

```diff
-       return uU ? `${UU}|${uU}` : UU
+       return ds ? `${ss}|${ds}` : ss
```

#### 2695. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20606-L20607` → after: `L20437-L20438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20437-L20438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20437-L20438) · [Before (L20606-L20607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20606-L20607)

```diff
-       const FU = (0, tU.o)("Player", `${UU}.glb`).replace("model/gltf-binary;", "");
-       return (0, LU.d)("", uU, {
+       const xs = (0, fs.o)("Player", `${ss}.glb`).replace("model/gltf-binary;", "");
+       return (0, Vs.f)("", ds, {
```

#### 2696. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20613` → after: `L20444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20444) · [Before (L20613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20613)

```diff
-       UU.position.xFU(0), UU.rotation = WU.tL.Zero(), UU.Qo.xFU(1), UU.fY();
+       ss.position.vxs(0), ss.rotation = Ks.kK.Zero(), ss.yE.vxs(1), ss.r_();
```

#### 2697. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20620` → after: `L20451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20451) · [Before (L20620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20620)

```diff
-         UU.position.xFU(0), UU.rotationQuaternion ? UU.rotationQuaternion.set(0, 0, 0, 1) : UU.rotation.xFU(0), UU.Qo.xFU(1), UU.fY();
+         ss.position.vxs(0), ss.rotationQuaternion ? ss.rotationQuaternion.set(0, 0, 0, 1) : ss.rotation.vxs(0), ss.yE.vxs(1), ss.r_();
```

#### 2698. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20628-L20630` → after: `L20459-L20461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20459-L20461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20459-L20461) · [Before (L20628-L20630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20628-L20630)

```diff
-       return (0, xU.d)({
-         name: `${UU}Attachment`,
-         de: uU,
+       return (0, Ls.e)({
+         name: `${ss}Attachment`,
+         Dw: ds,
```

#### 2699. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20633` → after: `L20464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20464) · [Before (L20633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20633)

```diff
-           transparencyMode: pU.c.MATERIAL_ALPHATEST,
+           transparencyMode: Ys.b.MATERIAL_ALPHATEST,
```

#### 2700. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20636` → after: `L20467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20467) · [Before (L20636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20636)

```diff
-             url: (0, tU.o)("Player", `${UU}.png`),
+             url: (0, fs.o)("Player", `${ss}.png`),
```

#### 2701. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20639` → after: `L20470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20470) · [Before (L20639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20639)

```diff
-             samplingMode: nU.j.nearestNearestMipLinear,
+             samplingMode: Xs.i.nearestNearestMipLinear,
```

#### 2702. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20648` → after: `L20479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20479) · [Before (L20648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20648)

```diff
-           (0, NU.t)(uU, KU.c);
+           (0, rs.w)(ds, ws.d);
```

#### 2703. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20651` → after: `L20482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20482) · [Before (L20651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20651)

```diff
-           tU && (0, NU.t)(uU, dU.c, (0, dU.d)(tU)), null === FU || void 0 === FU || FU(uU)
+           fs && (0, rs.w)(ds, Es.b, (0, Es.e)(fs)), null === xs || void 0 === xs || xs(ds)
```

#### 2704. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20663` → after: `L20494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20494) · [Before (L20663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20663)

```diff
-         if (nU.getVerticesData("uv")) nU.material = uU, (0, aU.s)(nU) || (0, aU.y)(nU, 1 / 512), sU(nU), nU.sideOrientation = null !== FU && void 0 !== FU && FU.backFaceCulling ? pU.c.ClockWiseSideOrientation : pU.c.CounterClockWiseSideOrientation, null === FU || void 0 === FU || … [truncated]
+         if (Xs.getVerticesData("uv")) Xs.material = ds, (0, Bs.v)(Xs) || (0, Bs.E)(Xs, 1 / 512), es(Xs), Xs.sideOrientation = null !== xs && void 0 !== xs && xs.backFaceCulling ? Ys.b.ClockWiseSideOrientation : Ys.b.CounterClockWiseSideOrientation, null === xs || void 0 === xs || … [truncated]
```

#### 2705. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20669` → after: `L20500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20500) · [Before (L20669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20669)

```diff
-       UU.VV("aHueColour", 4), UU.pD.aHueColour = new gU.d(0, 0, 0, 0)
+       ss.T_("aHueColour", 4), ss.y_.aHueColour = new Gs.b(0, 0, 0, 0)
```

#### 2706. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20680-L20681` → after: `L20511-L20512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20511-L20512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20511-L20512) · [Before (L20680-L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20680-L20681)

```diff
-       const FU = uU ? new gU.d(uU[0] / 255, uU[1] / 255, uU[2] / 255, 1) : new gU.d(0, 0, 0, 0);
-       for (const tU of [UU, ...UU.getChildMeshes()]) tU.pD && (tU.pD.aHueColour = FU)
+       const xs = ds ? new Gs.b(ds[0] / 255, ds[1] / 255, ds[2] / 255, 1) : new Gs.b(0, 0, 0, 0);
+       for (const fs of [ss, ...ss.getChildMeshes()]) fs.y_ && (fs.y_.aHueColour = xs)
```

#### 2707. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20684` → after: `L20515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20515) · [Before (L20684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20684)

```diff
-   40488: (UU, uU, FU) => {
+   40354: (ss, ds, xs) => {
```

#### 2708. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20686` → after: `L20517-L20518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20517-L20518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20517-L20518) · [Before (L20686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20686)

```diff
-       e: () => KU,
+       c: () => ws,
+       g: () => Ks,
```

#### 2709. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20691` → after: `L20522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20522) · [Before (L20691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20691)

```diff
-       s: () => LU,
+       q: () => Vs,
```

#### 2710. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20693` → after: `L20524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20524) · [Before (L20693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20693)

```diff
-       v: () => oU
+       w: () => Ns
```

#### 2711. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20695-L20698` → after: `L20526-L20529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20526-L20529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20526-L20529) · [Before (L20695-L20698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20695-L20698)

```diff
-     var tU = FU(25),
-       aU = FU(40499),
-       gU = FU(39668),
-       pU = FU(2841);
+     var fs = xs(19),
+       Bs = xs(40366),
+       Gs = xs(39501),
+       Ys = xs(2807);
```

#### 2712. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20701` → after: `L20532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20532) · [Before (L20701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20701)

```diff
-       return FU(40490)(`./${UU}/${uU}`)
+       return xs(40360)(`./${ss}/${ds}`)
```

#### 2713. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20710` → after: `L20541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20541) · [Before (L20710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20710)

```diff
-       const gU = tU.h.subscribe(`otherEntitySettingsClientifiedEId|${uU}|multilineTextBox`, (FU => {
+       const Gs = fs.k.subscribe(`otherEntitySettingsClientifiedEId|${ds}|multilineTextBox`, (xs => {
```

#### 2714. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20713` → after: `L20544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20544) · [Before (L20713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20713)

```diff
-       return AU(UU, uU, null === (FU = UU.tb[UU.pY]) || void 0 === FU || null === (aU = FU[uU]) || void 0 === aU ? void 0 : aU.multilineTextBox), gU
+       return qs(ss, ds, null === (xs = ss.sV[ss.I5]) || void 0 === xs || null === (Bs = xs[ds]) || void 0 === Bs ? void 0 : Bs.multilineTextBox), Gs
```

#### 2715. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20717-L20718` → after: `L20548-L20549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20548-L20549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20548-L20549) · [Before (L20717-L20718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20717-L20718)

```diff
-       const tU = UU.Gy.ZtU(uU, "entityMultilineTextBox");
-       null === FU || void 0 === FU ? tU && UU.Gy.JV(uU, "entityMultilineTextBox") : tU || UU.Gy.cV(uU, "entityMultilineTextBox")
+       const fs = ss.uH.tfs(ds, "entityMultilineTextBox");
+       null === xs || void 0 === xs ? fs && ss.uH.S_(ds, "entityMultilineTextBox") : fs || ss.uH.R_(ds, "entityMultilineTextBox")
```

#### 2716. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20723` → after: `L20554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20554) · [Before (L20723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20723)

```diff
-         gU = UU.Gy.getState(uU, "meshRotation");
+         Gs = ss.uH.getState(ds, "meshRotation");
```

#### 2717. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20728-L20731` → after: `L20559-L20562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20559-L20562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20559-L20562) · [Before (L20728-L20731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20728-L20731)

```diff
-       const uU = (0, pU.i)();
-       if (uU.tb[uU.pY][UU]) return;
-       const FU = (0, gU.d)(UU);
-       uU.tb[uU.pY][UU] = {}, uU.tb[uU.pY][FU] = {}, uU.tb[uU.FY][UU] = {}, uU.tb[uU.FY][FU] = {}
+       const ds = (0, Ys.e)();
+       if (ds.sV[ds.I5][ss]) return;
+       const xs = (0, Gs.c)(ss);
+       ds.sV[ds.I5][ss] = {}, ds.sV[ds.I5][xs] = {}, ds.sV[ds.B5][ss] = {}, ds.sV[ds.B5][xs] = {}
```

#### 2718. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20735-L20737` → after: `L20566-L20568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20566-L20568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20566-L20568) · [Before (L20735-L20737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20735-L20737)

```diff
-       const tU = (0, pU.i)(),
-         aU = (0, gU.d)(UU);
-       tU.tb[tU.pY][UU][uU] = FU, tU.tb[tU.pY][aU][uU] = FU, tU.tb[tU.FY][UU][uU] = FU, tU.tb[tU.FY][aU][uU] = FU, xU(UU, uU, FU)
+       const fs = (0, Ys.e)(),
+         Bs = (0, Gs.c)(ss);
+       fs.sV[fs.I5][ss][ds] = xs, fs.sV[fs.I5][Bs][ds] = xs, fs.sV[fs.B5][ss][ds] = xs, fs.sV[fs.B5][Bs][ds] = xs, Ls(ss, ds, xs)
```

#### 2719. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20741-L20743` → after: `L20572-L20574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20572-L20574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20572-L20574) · [Before (L20741-L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20741-L20743)

```diff
-       const pU = void 0 === FU ? aU.e[uU] : FU,
-         nU = (0, gU.d)(UU);
-       tU.h.ao(`otherEntitySettings|${uU}`, {
+       const Ys = void 0 === xs ? Bs.c[ds] : xs,
+         Xs = (0, Gs.c)(ss);
+       fs.k.EE(`otherEntitySettings|${ds}`, {
```

#### 2720. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20746` → after: `L20577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20577) · [Before (L20746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20746)

```diff
-       }), tU.h.ao(`otherEntitySettings|${UU}|${uU}`, pU), tU.h.ao(`otherEntitySettingsClientifiedEId|${nU}|${uU}`, pU)
+       }), fs.k.EE(`otherEntitySettings|${ss}|${ds}`, Ys), fs.k.EE(`otherEntitySettingsClientifiedEId|${Xs}|${ds}`, Ys)
```

#### 2721. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20750-L20751` → after: `L20581-L20582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20581-L20582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20581-L20582) · [Before (L20750-L20751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20750-L20751)

```diff
-       const tU = UU.Gy.daU(uU);
-       tU && (null !== tU.rY ? UU.Io.ZY.QG(tU.rY, FU) : UU.Io.FoU(tU.mesh, FU))
+       const fs = ss.uH.RJs(ds);
+       fs && (null !== fs.Y_ ? ss.CE.B_.dW(fs.Y_, xs) : ss.CE.Cqs(fs.mesh, xs))
```

#### 2722. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20754` → after: `L20585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20585) · [Before (L20754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20754)

```diff
-   41428: (UU, uU, FU) => {
+   41327: (ss, ds, xs) => {
```

#### 2723. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20757` → after: `L20588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20588) · [Before (L20757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20757)

```diff
-       const aU = null === (FU = UU.Gy.IaU(uU)) || void 0 === FU ? void 0 : FU.Fy;
+       const Bs = null === (xs = ss.uH.jBs(ds)) || void 0 === xs ? void 0 : xs.YH;
```

#### 2724. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20761` → after: `L20592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20592) · [Before (L20761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20761)

```diff
-       d: () => tU
+       c: () => fs
```

#### 2725. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20764` → after: `L20595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20595) · [Before (L20764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20764)

```diff
-   41258: (UU, uU, FU) => {
+   41178: (ss, ds, xs) => {
```

#### 2726. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20768` → after: `L20598-L20599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20598-L20599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20598-L20599) · [Before (L20768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20768)

```diff
-       f: () => dU
+       i: () => qs,
+       k: () => Es
```

#### 2727. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20770-L20774` → after: `L20601-L20605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20601-L20605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20601-L20605) · [Before (L20770-L20774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20770-L20774)

```diff
-     var tU = FU(40563),
-       aU = FU(40816),
-       gU = FU(41261),
-       pU = FU(40652),
-       nU = FU(2841);
+     var fs = xs(40434),
+       Bs = xs(40699),
+       Gs = xs(41180),
+       Ys = xs(40522),
+       Xs = xs(2807);
```

#### 2728. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20777` → after: `L20608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20608) · [Before (L20777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20777)

```diff
-       (0, gU.d)(UU, (UU => {
+       (0, Gs.e)(ss, (ss => {
```

#### 2729. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20779` → after: `L20610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20610) · [Before (L20779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20779)

```diff
-         uU && !(0, tU.y)(uU, pU.g.name) && (0, pU.c)(uU, (0, nU.i)().Io)
+         ds && !(0, fs.C)(ds, Ys.e.name) && (0, Ys.d)(ds, (0, Xs.e)().CE)
```

#### 2730. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20788` → after: `L20619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20619) · [Before (L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20788)

```diff
-       UU.VV("aLightLevels", 4), UU.pD.aLightLevels = (0, aU.m)()
+       ss.T_("aLightLevels", 4), ss.y_.aLightLevels = (0, Bs.q)()
```

#### 2731. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20791` → after: `L20622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20622) · [Before (L20791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20791)

```diff
-   40377: (UU, uU, FU) => {
+   40248: (ss, ds, xs) => {
```

#### 2732. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20795` → after: `L20625-L20626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20625-L20626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20625-L20626) · [Before (L20795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20795)

```diff
-       g: () => qU
+       d: () => is,
+       h: () => Os
```

#### 2733. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20797-L20809` → after: `L20628-L20640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20628-L20640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20628-L20640) · [Before (L20797-L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20797-L20809)

```diff
-     var tU = FU(40816),
-       aU = FU(40684),
-       gU = FU(40504),
-       pU = FU(2841),
-       nU = FU(2823),
-       NU = FU(39668),
-       dU = FU(40379),
-       AU = FU(40925),
-       oU = FU(40940),
-       WU = FU(40392),
-       KU = FU(3436),
-       xU = FU(40944),
-       LU = FU(40461);
+     var fs = xs(40699),
+       Bs = xs(40546),
+       Gs = xs(40380),
+       Ys = xs(2807),
+       Xs = xs(2793),
+       rs = xs(39501),
+       Es = xs(40256),
+       qs = xs(40814),
+       Ns = xs(40833),
+       Ks = xs(40271),
+       ws = xs(3409),
+       Ls = xs(40840),
+       Vs = xs(40334);
```

#### 2734. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20821-L20824` → after: `L20652-L20655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20652-L20655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20652-L20655) · [Before (L20821-L20824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20821-L20824)

```diff
-           Qg: FU,
-           rg: tU,
-           Ig: aU
-         } = uU, gU = (0, NU.d)(FU), pU = (0, LU.d)(UU);
+           Bx: xs,
+           Gx: fs,
+           Yx: Bs
+         } = ds, Gs = (0, rs.c)(xs), Ys = (0, Vs.c)(ss);
```

#### 2735. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20826-L20827` → after: `L20657-L20658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20657-L20658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20657-L20658) · [Before (L20826-L20827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20826-L20827)

```diff
-         const nU = UU.Gy.daU(gU);
-         if (nU && null === nU.rY) return;
+         const Xs = ss.uH.RJs(Gs);
+         if (Xs && null === Xs.Y_) return;
```

#### 2736. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20833` → after: `L20664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20664) · [Before (L20833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20833)

```diff
-       for (const FU of (0, LU.d)(UU).getAttachments(uU)) vU(UU, FU)
+       for (const xs of (0, Vs.c)(ss).getAttachments(ds)) us(ss, xs)
```

#### 2737. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20837` → after: `L20668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20668) · [Before (L20837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20837)

```diff
-       (0, LU.d)((0, pU.i)()).clearAttachments((0, NU.d)(UU))
+       (0, Vs.c)((0, Ys.e)()).clearAttachments((0, rs.c)(ss))
```

#### 2738. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20843-L20846` → after: `L20674-L20677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20674-L20677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20674-L20677) · [Before (L20843-L20846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20843-L20846)

```diff
-           Qg: FU,
-           rg: tU,
-           Ig: aU
-         } = uU, gU = (0, NU.d)(FU), pU = UU.Gy.daU(gU);
+           Bx: xs,
+           Gx: fs,
+           Yx: Bs
+         } = ds, Gs = (0, rs.c)(xs), Ys = ss.uH.RJs(Gs);
```

#### 2739. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20848-L20850` → after: `L20679-L20681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20679-L20681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20679-L20681) · [Before (L20848-L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20848-L20850)

```diff
-         const nU = pU.rY;
-         if (null === nU) return console.error(`attachMeshToEntity: parent ${FU} has no thin instance - not supported`), null;
-         const dU = UU.Io.ZY,
+         const Xs = Ys.Y_;
+         if (null === Xs) return console.error(`attachMeshToEntity: parent ${xs} has no thin instance - not supported`), null;
+         const Es = ss.CE.B_,
```

#### 2740. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20852` → after: `L20683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20683) · [Before (L20852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20852)

```diff
-         return null === AU ? (console.error(`Couldn't find node ${tU} on ${FU} to attach mesh ${aU}`), null) : {
+         return null === qs ? (console.error(`Couldn't find node ${fs} on ${xs} to attach mesh ${Bs}`), null) : {
```

#### 2741. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20868` → after: `L20699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20699) · [Before (L20868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20868)

```diff
-       }(UU, FU), uU.Ig && function(UU, uU, FU) {
+       }(ss, xs), ds.Yx && function(ss, ds, xs) {
```

#### 2742. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20870-L20874` → after: `L20701-L20705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20701-L20705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20701-L20705) · [Before (L20870-L20874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20870-L20874)

```diff
-           Qg: tU,
-           Ig: nU,
-           rg: NU,
-           kg: dU,
-           Bg: AU
+           Bx: fs,
+           Yx: Xs,
+           Gx: rs,
+           Xx: Es,
+           Ex: qs
```

#### 2743. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20885` → after: `L20716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20716) · [Before (L20885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20885)

```diff
-         } = vU, SU = (0, LU.d)(UU).bumpAttachmentGeneration(CU, NU), ZU = {
+         } = us, Ts = (0, Vs.c)(ss).bumpAttachmentGeneration(ps, rs), ys = {
```

#### 2744. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20888-L20889` → after: `L20719-L20720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20719-L20720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20719-L20720) · [Before (L20888-L20889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20888-L20889)

```diff
-           kg: dU,
-           Bg: AU,
+           Xx: Es,
+           Ex: qs,
```

#### 2745. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20891` → after: `L20722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20722) · [Before (L20891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20891)

```diff
-           rg: NU,
+           Gx: rs,
```

#### 2746. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20900` → after: `L20731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20731) · [Before (L20900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20900)

```diff
-           } = FU, NU = pU.k.itemsClient[aU];
+           } = xs, rs = Ys.g.itemsClient[Bs];
```

#### 2747. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20903` → after: `L20734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20734) · [Before (L20903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20903)

```diff
-             [AU, oU, WU] = Array.isArray(gU) ? gU : [gU, gU, gU],
+             [qs, Ns, Ks] = Array.isArray(Gs) ? Gs : [Gs, Gs, Gs],
```

#### 2748. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20910` → after: `L20741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20741) · [Before (L20910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20910)

```diff
-             eU = xU.h.includes(nU) ? nU : void 0;
+             Fs = Ls.h.includes(Xs) ? Xs : void 0;
```

#### 2749. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20912` → after: `L20743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20743) · [Before (L20912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20912)

```diff
-             ld: !1,
+             er: !1,
```

#### 2750. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20919` → after: `L20750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20750) · [Before (L20919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20919)

```diff
-         const QU = (0, pU.e)().client.meshCreator.getEntityMesh(zU, JU, (uU => {
+         const Cs = (0, Ys.d)().client.meshCreator.getEntityMesh(vs, Us, (ds => {
```

#### 2751. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20921` → after: `L20752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20752) · [Before (L20921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20921)

```diff
-             if (aU = FU, !("JY" in aU) || !0 !== aU.JY) return void console.error(`Box attachment ${FU.name} is not an instance`);
+             if (Bs = xs, !("J_" in Bs) || !0 !== Bs.J_) return void console.error(`Box attachment ${xs.name} is not an instance`);
```

#### 2752. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20924` → after: `L20755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20755) · [Before (L20924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20924)

```diff
-               nU = GU(FU.Qo, pU),
+               Xs = Rs(xs.yE, Ys),
```

#### 2753. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20926-L20928` → after: `L20757-L20759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20757-L20759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20757-L20759) · [Before (L20926-L20928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20926-L20928)

```diff
-                 const aU = FU.pD.aShaderPackItem,
-                   pU = (0, oU.h)(tU),
-                   nU = `nodeAttachment|${FU.name}|${FU.uniqueId}|${pU}`;
+                 const Bs = xs.y_.aShaderPackItem,
+                   Ys = (0, Ns.k)(fs),
+                   Xs = `nodeAttachment|${xs.name}|${xs.uniqueId}|${Ys}`;
```

#### 2754. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20930-L20931` → after: `L20761-L20762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20761-L20762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20761-L20762) · [Before (L20930-L20931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20930-L20931)

```diff
-                   const NU = FU.clone(`thinNodeAttachment_${FU.name}|${pU}`, null);
-                   NU.makeGeometryUnique(), tU && (NU.sideOrientation = gU.c.ClockWiseSideOrientation), uU.newObjectType(nU, NU, {
+                   const rs = xs.clone(`thinNodeAttachment_${xs.name}|${Ys}`, null);
+                   rs.makeGeometryUnique(), fs && (rs.sideOrientation = Gs.b.ClockWiseSideOrientation), ds.newObjectType(Xs, rs, {
```

#### 2755. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20934-L20935` → after: `L20765-L20766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20765-L20766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20765-L20766) · [Before (L20934-L20935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20934-L20935)

```diff
-                     strides: aU ? cU : yU
-                   }), uU.setPickableForType(nU, !1), UU.Io.tV(NU)
+                     strides: Bs ? Hs : cs
+                   }), ds.setPickableForType(Xs, !1), ss.CE.L_(rs)
```

#### 2756. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20940` → after: `L20771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20771) · [Before (L20940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20940)

```diff
-               }(UU, uU, FU.rdU, PU(nU, pU));
+               }(ss, ds, xs.VEs, Ss(Xs, Ys));
```

#### 2757. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20947` → after: `L20778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20778) · [Before (L20947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20947)

```diff
-           rY: IU
+           Y_: zs
```

#### 2758. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20950-L20952` → after: `L20781-L20783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20781-L20783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20781-L20783) · [Before (L20950-L20952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20950-L20952)

```diff
-         rU && !rU.uZ() && (! function(UU, uU, FU, tU) {
-           (0, aU.q)(uU, FU[0], FU[1], FU[2]), uU.rotation.set(tU[0], tU[1], tU[2])
-         }(UU.Io, rU, dU, AU), WU.attachTransformNode(rU, bU, qU))
+         As && !As.vy() && (! function(ss, ds, xs, fs) {
+           (0, Bs.s)(ds, xs[0], xs[1], xs[2]), ds.rotation.set(fs[0], fs[1], fs[2])
+         }(ss.CE, As, Es, qs), Ks.attachTransformNode(As, is, Os))
```

#### 2759. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20957` → after: `L20788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20788) · [Before (L20957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20957)

```diff
-       return !uU.has(FU.parentThinObjectId) || (0, LU.d)(UU).getAttachmentGeneration(FU.clientifiedAttachToEId, FU.rg) !== FU.generation
+       return !ds.has(xs.parentThinObjectId) || (0, Vs.c)(ss).getAttachmentGeneration(xs.clientifiedAttachToEId, xs.Gx) !== xs.generation
```

#### 2760. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20965` → after: `L20796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20796) · [Before (L20965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20965)

```diff
-       return new WU.tL(uU ? -UU.x : UU.x, UU.y, UU.z)
+       return new Ks.kK(ds ? -ss.x : ss.x, ss.y, ss.z)
```

#### 2761. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20969` → after: `L20800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20800) · [Before (L20969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20969)

```diff
-       return (0, oU.d)(UU.x * UU.y * UU.z < 0, uU)
+       return (0, Ns.g)(ss.x * ss.y * ss.z < 0, ds)
```

#### 2762. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20977-L20978` → after: `L20808-L20809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20808-L20809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20808-L20809) · [Before (L20977-L20978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20977-L20978)

```diff
-         kg: oU,
-         Bg: WU,
+         Xx: Ns,
+         Ex: Ks,
```

#### 2763. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20981` → after: `L20812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20812) · [Before (L20981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20981)

```diff
-       EU(uU, FU, oU, WU), uU.setScale(FU, aU.x, aU.y, aU.z), uU.attachThinObject(FU, NU, dU), uU.set(FU, "aOpacity", (0, AU.holderAttachmentOpacity)(UU, KU)), uU.set(FU, "aLightLevels", null !== (pU = null === (nU = UU.Gy.JaU(KU)) || void 0 === nU ? void 0 : nU._lightLevels) && v … [truncated]
+       Ws(ds, xs, Ns, Ks), ds.setScale(xs, Bs.x, Bs.y, Bs.z), ds.attachThinObject(xs, rs, Es), ds.set(xs, "aOpacity", (0, qs.holderAttachmentOpacity)(ss, ws)), ds.set(xs, "aLightLevels", null !== (Ys = null === (Xs = ss.uH.nJs(ws)) || void 0 === Xs ? void 0 : Xs._lightLevels) && v … [truncated]
```

#### 2764. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20987` → after: `L20818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20818) · [Before (L20987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20987)

```diff
-       const UU = (0, pU.i)();
+       const ss = (0, Ys.e)();
```

#### 2765. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20989-L20995` → after: `L20820-L20826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20820-L20826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20820-L20826) · [Before (L20989-L20995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L20989-L20995)

```diff
-           rg: FU
-         }] of(0, LU.d)(UU).iterateAttachments()) vU(UU, {
-         Qg: uU,
-         rg: FU,
-         Ig: null,
-         kg: [0, 0, 0],
-         Bg: [0, 0, 0]
+           Gx: xs
+         }] of(0, Vs.c)(ss).iterateAttachments()) us(ss, {
+         Bx: ds,
+         Gx: xs,
+         Yx: null,
+         Xx: [0, 0, 0],
+         Ex: [0, 0, 0]
```

#### 2766. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21008` → after: `L20839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20839) · [Before (L21008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21008)

```diff
-   41267: (UU, uU, FU) => {
+   41185: (ss, ds, xs) => {
```

#### 2767. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21010-L21011` → after: `L20841-L20842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20841-L20842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20841-L20842) · [Before (L21010-L21011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21010-L21011)

```diff
-       e: () => pU,
-       h: () => nU
+       c: () => Ys,
+       d: () => Xs
```

#### 2768. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21013-L21015` → after: `L20844-L20846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20844-L20846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20844-L20846) · [Before (L21013-L21015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21013-L21015)

```diff
-     var tU = FU(41261),
-       aU = FU(40637),
-       gU = FU(40563);
+     var fs = xs(41180),
+       Bs = xs(40505),
+       Gs = xs(40434);
```

#### 2769. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21019` → after: `L20850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20850) · [Before (L21019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21019)

```diff
-       UU.VV("aOpacity", 1), UU.pD.aOpacity = 1, UU.material && (uU = UU.material, (0, tU.d)(uU, (UU => {
+       ss.T_("aOpacity", 1), ss.y_.aOpacity = 1, ss.material && (ds = ss.material, (0, fs.e)(ds, (ss => {
```

#### 2770. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21034` → after: `L20865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20865) · [Before (L21034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21034)

```diff
-         pD: FU
+         y_: xs
```

#### 2771. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21039` → after: `L20870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20870) · [Before (L21039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21039)

```diff
-   39668: (UU, uU, FU) => {
+   39501: (ss, ds, xs) => {
```

#### 2772. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21041-L21042` → after: `L20872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20872) · [Before (L21041-L21042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21041-L21042)

```diff
-       d: () => gU,
-       e: () => dU,
+       c: () => Gs,
```

#### 2773. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21044` → after: `L20874-L20875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20874-L20875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20874-L20875) · [Before (L21044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21044)

```diff
-       i: () => nU
+       j: () => Ys,
+       k: () => Xs
```

#### 2774. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21046-L21047` → after: `L20877-L20878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20877-L20878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20877-L20878) · [Before (L21046-L21047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21046-L21047)

```diff
-     var tU = FU(721),
-       aU = FU(2841);
+     var fs = xs(744),
+       Bs = xs(2807);
```

#### 2775. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21050` → after: `L20881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20881) · [Before (L21050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21050)

```diff
-       return UU === (0, aU.i)().FY ? (0, aU.i)().pY : UU
+       return ss === (0, Bs.e)().B5 ? (0, Bs.e)().I5 : ss
```

#### 2776. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21055` → after: `L20886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20886) · [Before (L21055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21055)

```diff
-       return String(FU) === String(UU.pY) ? UU.pY : FU
+       return String(xs) === String(ss.I5) ? ss.I5 : xs
```

#### 2777. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21059` → after: `L20890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20890) · [Before (L21059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21059)

```diff
-       return !(0, tU.Q)(UU) && gU(UU) === (0, aU.i)().pY
+       return !(0, fs.P)(ss) && Gs(ss) === (0, Bs.e)().I5
```

#### 2778. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21064` → after: `L20895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20895) · [Before (L21064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21064)

```diff
-       return (0, aU.i)().physics[NU][1]
+       return (0, Bs.e)().physics[rs][1]
```

#### 2779. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21067` → after: `L20898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20898) · [Before (L21067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21067)

```diff
-   41772: (UU, uU, FU) => {
+   41704: (ss, ds, xs) => {
```

#### 2780. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21071-L21072` → after: `L20903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20903) · [Before (L21071-L21072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21071-L21072)

```diff
-       k: () => aU,
-       m: () => gU
+       j: () => Gs
```

#### 2781. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21074` → after: `L20905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20905) · [Before (L21074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21074)

```diff
-     var tU = FU(2841);
+     var fs = xs(2807);
```

#### 2782. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21078` → after: `L20909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20909) · [Before (L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21078)

```diff
-       const uU = (0, tU.e)().client;
+       const ds = (0, fs.d)().client;
```

#### 2783. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21092` → after: `L20923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20923) · [Before (L21092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21092)

```diff
-       (pU = !1, null !== UU && void 0 !== UU && UU.isChargeable()) ? UU.clearChargingPose(): null === (FU = uU.Gy.getState(uU.pY, "playerCameraAdjustment")) || void 0 === FU || FU.fovMultiplier.removeMultiplier("chargeableZoom")
+       (Ys = !1, null !== ss && void 0 !== ss && ss.isChargeable()) ? ss.clearChargingPose(): null === (xs = ds.uH.getState(ds.I5, "playerCameraAdjustment")) || void 0 === xs || xs.fovMultiplier.removeMultiplier("chargeableZoom")
```

#### 2784. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21105` → after: `L20936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20936) · [Before (L21105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21105)

```diff
-       } = FU, oU = UU.Gy.RaU(uU);
+       } = xs, Ns = ss.uH.BBs(ds);
```

#### 2785. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21107-L21108` → after: `L20938-L20939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20938-L20939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20938-L20939) · [Before (L21107-L21108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21107-L21108)

```diff
-       const WU = UU.Gy.IaU(uU),
-         KU = UU.Gy.kaU(uU);
+       const Ks = ss.uH.jBs(ds),
+         ws = ss.uH.dBs(ds);
```

#### 2786. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21112` → after: `L20943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20943) · [Before (L21112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21112)

```diff
-         WU.replayUseFirstPersonMesh = tU, UU !== tU && (null === KU || void 0 === KU || KU.xWU())
+         Ks.replayUseFirstPersonMesh = fs, ss !== fs && (null === ws || void 0 === ws || ws.hNs())
```

#### 2787. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21114` → after: `L20945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20945) · [Before (L21114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21114)

```diff
-       const LU = UU.Gy.JaU(uU);
+       const Vs = ss.uH.nJs(ds);
```

#### 2788. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21124` → after: `L20955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20955) · [Before (L21124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21124)

```diff
-       const FU = UU.Gy.RaU(uU);
+       const xs = ss.uH.BBs(ds);
```

#### 2789. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21126-L21129` → after: `L20957-L20960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20957-L20960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20957-L20960) · [Before (L21126-L21129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21126-L21129)

```diff
-       const tU = UU.Gy.IaU(uU),
-         aU = UU.Gy.kaU(uU);
-       void 0 !== (null === tU || void 0 === tU ? void 0 : tU.replayUseFirstPersonMesh) && (tU.replayUseFirstPersonMesh = void 0, null === aU || void 0 === aU || aU.xWU());
-       const gU = UU.Gy.JaU(uU);
+       const fs = ss.uH.jBs(ds),
+         Bs = ss.uH.dBs(ds);
+       void 0 !== (null === fs || void 0 === fs ? void 0 : fs.replayUseFirstPersonMesh) && (fs.replayUseFirstPersonMesh = void 0, null === Bs || void 0 === Bs || Bs.hNs());
+       const Gs = ss.uH.nJs(ds);
```

#### 2790. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21133` → after: `L20964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20964) · [Before (L21133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21133)

```diff
-   40612: (UU, uU, FU) => {
+   40472: (ss, ds, xs) => {
```

#### 2791. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21135-L21136` → after: `L20966-L20967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20966-L20967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20966-L20967) · [Before (L21135-L21136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21135-L21136)

```diff
-       c: () => aU,
-       e: () => tU
+       b: () => Bs,
+       d: () => fs
```

#### 2792. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21153` → after: `L20984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20984) · [Before (L21153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21153)

```diff
-   40604: (UU, uU, FU) => {
+   40469: (ss, ds, xs) => {
```

#### 2793. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21156-L21158` → after: `L20987-L20989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20987-L20989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20987-L20989) · [Before (L21156-L21158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21156-L21158)

```diff
-       d: () => dU,
-       e: () => AU,
-       g: () => pU
+       f: () => Es,
+       j: () => qs,
+       n: () => Ys
```

#### 2794. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21160` → after: `L20991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20991) · [Before (L21160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21160)

```diff
-     var tU = FU(40612);
+     var fs = xs(40472);
```

#### 2795. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21164` → after: `L20995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R20995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L20995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L20995) · [Before (L21164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21164)

```diff
-       return aU ??= Promise.all([FU.e(258), FU.e(263)]).then((() => FU(56602))).then((UU => UU), (UU => {
+       return Bs ??= Promise.all([xs.e(258), xs.e(263)]).then((() => xs(56425))).then((ss => ss), (ss => {
```

#### 2796. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21179` → after: `L21010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21010) · [Before (L21179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21179)

```diff
-         tU.e.failed++;
+         fs.d.failed++;
```

#### 2797. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21187` → after: `L21018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21018) · [Before (L21187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21187)

```diff
-       return (0, tU.c)("importMesh"), nU(UU, FU, aU, ((UU, FU, tU) => {
+       return (0, fs.b)("importMesh"), Xs(ss, xs, Bs, ((ss, xs, fs) => {
```

#### 2798. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21189` → after: `L21020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21020) · [Before (L21189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21189)

```diff
-         return UU.loadGlbTree(FU, uU, null !== (aU = tU.rootUrl) && void 0 !== aU ? aU : "", !1, tU.materials)
+         return ss.loadGlbTree(xs, ds, null !== (Bs = fs.rootUrl) && void 0 !== Bs ? Bs : "", !1, fs.materials)
```

#### 2799. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21194` → after: `L21025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21025) · [Before (L21194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21194)

```diff
-       return (0, tU.c)("assetContainer"), nU(UU, FU, aU, ((UU, FU, tU) => {
+       return (0, fs.b)("assetContainer"), Xs(ss, xs, Bs, ((ss, xs, fs) => {
```

#### 2800. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21196` → after: `L21027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21027) · [Before (L21196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21196)

```diff
-         return UU.loadGlbTree(FU, uU, null !== (aU = tU.rootUrl) && void 0 !== aU ? aU : "", !0, tU.materials)
+         return ss.loadGlbTree(xs, ds, null !== (Bs = fs.rootUrl) && void 0 !== Bs ? Bs : "", !0, fs.materials)
```

#### 2801. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21201` → after: `L21032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21032) · [Before (L21201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21201)

```diff
-       return (0, tU.c)("importMesh"), nU(UU, {
+       return (0, fs.b)("importMesh"), Xs(ss, {
```

#### 2802. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21205` → after: `L21036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21036) · [Before (L21205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21205)

```diff
-         return UU.loadGlbAsset(FU, uU, null !== (aU = tU.rootUrl) && void 0 !== aU ? aU : "", gU)
+         return ss.loadGlbAsset(xs, ds, null !== (Bs = fs.rootUrl) && void 0 !== Bs ? Bs : "", Gs)
```

#### 2803. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21209` → after: `L21040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21040) · [Before (L21209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21209)

```diff
-   41211: (UU, uU, FU) => {
+   41131: (ss, ds, xs) => {
```

#### 2804. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21211-L21212` → after: `L21042-L21043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21042-L21043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21042-L21043) · [Before (L21211-L21212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21211-L21212)

```diff
-       b: () => dU,
-       c: () => AU
+       d: () => Es,
+       g: () => qs
```

#### 2805. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21214-L21215` → after: `L21045-L21046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21045-L21046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21045-L21046) · [Before (L21214-L21215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21214-L21215)

```diff
-     var tU = FU(40563),
-       aU = FU(40512);
+     var fs = xs(40434),
+       Bs = xs(40387);
```

#### 2806. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21226` → after: `L21057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21057) · [Before (L21226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21226)

```diff
-     var nU = FU(40584);
+     var Xs = xs(40455);
```

#### 2807. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21243` → after: `L21074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21074) · [Before (L21243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21243)

```diff
-         emissiveTexture: UU.emissionColorTexture ? (0, nU.v)(UU.emissionColorTexture) : null,
+         emissiveTexture: ss.emissionColorTexture ? (0, Xs.q)(ss.emissionColorTexture) : null,
```

#### 2808. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21247` → after: `L21078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21078) · [Before (L21247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21247)

```diff
-         ...null !== uU && uU !== tU.p.opaque ? {
+         ...null !== ds && ds !== fs.s.opaque ? {
```

#### 2809. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21262-L21263` → after: `L21093-L21094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21093-L21094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21093-L21094) · [Before (L21262-L21263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21262-L21263)

```diff
-           return tU && (UU.baseColor = aU.Color3.FromArray(tU), UU.geometryOpacity = tU[3]), uU.unlit ? UU.isUnlit = !0 : UU.emissionColor = uU.emissiveFactor ? aU.Color3.FromArray(uU.emissiveFactor) : new aU.Color3(0, 0, 0), uU.doubleSided && (UU.backFaceCulling = !1, UU.twoSide … [truncated]
-         }(dU, uU) : tU.p.opaque;
+           return fs && (ss.baseColor = Bs.Color3.FromArray(fs), ss.geometryOpacity = fs[3]), ds.unlit ? ss.isUnlit = !0 : ss.emissionColor = ds.emissiveFactor ? Bs.Color3.FromArray(ds.emissiveFactor) : new Bs.Color3(0, 0, 0), ds.doubleSided && (ss.backFaceCulling = !1, ss.twoSide … [truncated]
+         }(Es, ds) : fs.s.opaque;
```

#### 2810. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21266` → after: `L21097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21097) · [Before (L21266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21266)

```diff
-         ...NU(dU, AU, FU, nU, null !== uU && void 0 !== uU && uU.pbr && uU.baseColorTexture ? UU.textureDesc(uU.baseColorTexture, AU !== tU.p.opaque) : null)
+         ...rs(Es, qs, xs, Xs, null !== ds && void 0 !== ds && ds.pbr && ds.baseColorTexture ? ss.textureDesc(ds.baseColorTexture, qs !== fs.s.opaque) : null)
```

#### 2811. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21284` → after: `L21115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21115) · [Before (L21284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21284)

```diff
-   41530: (UU, uU, FU) => {
+   41440: (ss, ds, xs) => {
```

#### 2812. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21286` → after: `L21117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21117) · [Before (L21286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21286)

```diff
-       e: () => gU
+       b: () => Gs
```

#### 2813. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21288` → after: `L21119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21119) · [Before (L21288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21288)

```diff
-     var tU = FU(721);
+     var fs = xs(744);
```

#### 2814. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21291` → after: `L21122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21122) · [Before (L21291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21291)

```diff
-       const tU = uU => UU.XW.bloxd.getMetaInfo(uU).rootName,
+       const fs = ds => ss.lq.bloxd.getMetaInfo(ds).rootName,
```

#### 2815. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21293` → after: `L21124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21124) · [Before (L21293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21293)

```diff
-       return aU && tU(aU.name) === tU(FU) ? aU : null
+       return Bs && fs(Bs.name) === fs(xs) ? Bs : null
```

#### 2816. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21307` → after: `L21138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21138) · [Before (L21307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21307)

```diff
-         return !(!pU || (null !== (gU = pU.amount) && void 0 !== gU ? gU : 1) < uU) && tU.removeItem(UU, uU)
+         return !(!Ys || (null !== (Gs = Ys.amount) && void 0 !== Gs ? Gs : 1) < ds) && fs.removeItem(ss, ds)
```

#### 2817. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21324` → after: `L21155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21155) · [Before (L21324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21324)

```diff
-       return gU => UU.craftItem(uU, gU.playerInventory, FU, tU, aU).Nd === aU
+       return Gs => ss.craftItem(ds, Gs.playerInventory, xs, fs, Bs).cr === Bs
```

#### 2818. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21329` → after: `L21160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21160) · [Before (L21329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21329)

```diff
-         return null !== gU && FU <= (null !== (aU = gU.amount) && void 0 !== aU ? aU : 0) && UU.salvageItem(tU.playerInventory, uU, gU.name, FU)
+         return null !== Gs && xs <= (null !== (Bs = Gs.amount) && void 0 !== Bs ? Bs : 0) && ss.salvageItem(fs.playerInventory, ds, Gs.name, xs)
```

#### 2819. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21344` → after: `L21175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21175) · [Before (L21344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21344)

```diff
-         return !!pU && (gU.playerInventory.setItemSlot(UU, FU, 1, null !== tU && void 0 !== tU ? tU : pU.attributes), !0)
+         return !!Ys && (Gs.playerInventory.setItemSlot(ss, xs, 1, null !== fs && void 0 !== fs ? fs : Ys.attributes), !0)
```

#### 2820. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21350` → after: `L21181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21181) · [Before (L21350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21350)

```diff
-         return (null === nU || void 0 === nU ? void 0 : nU.name) === uU && (1 === nU.amount || null === nU.amount ? (pU.setItemSlot(UU, FU, 1, {}), !0) : !(null === aU || aU < 0 || aU >= tU.p || null !== pU.getItemAtIdx(aU)) && (pU.setItemSlot(UU, uU, nU.amount - 1, {}), pU.setIt … [truncated]
+         return (null === Xs || void 0 === Xs ? void 0 : Xs.name) === ds && (1 === Xs.amount || null === Xs.amount ? (Ys.setItemSlot(ss, xs, 1, {}), !0) : !(null === Bs || Bs < 0 || Bs >= fs.q || null !== Ys.getItemAtIdx(Bs)) && (Ys.setItemSlot(ss, ds, Xs.amount - 1, {}), Ys.setIt … [truncated]
```

#### 2821. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21353` → after: `L21184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21184) · [Before (L21353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21353)

```diff
-       return tU => !!aU(tU, uU, FU) && (tU.XW.bloxd.removeEatenItem(UU, tU.playerInventory, uU), !0)
+       return fs => !!Bs(fs, ds, xs) && (fs.lq.bloxd.removeEatenItem(ss, fs.playerInventory, ds), !0)
```

#### 2822. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21362` → after: `L21193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21193) · [Before (L21362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21362)

```diff
-   41125: (UU, uU, FU) => {
+   41042: (ss, ds, xs) => {
```

#### 2823. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21364` → after: `L21195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21195) · [Before (L21364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21364)

```diff
-       b: () => tU
+       e: () => fs
```

#### 2824. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21371` → after: `L21202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21202) · [Before (L21371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21371)

```diff
-   41203: (UU, uU, FU) => {
+   41112: (ss, ds, xs) => {
```

#### 2825. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21373-L21375` → after: `L21204-L21206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21204-L21206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21204-L21206) · [Before (L21373-L21375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21373-L21375)

```diff
-       c: () => eU,
-       e: () => dU,
-       f: () => PU
+       d: () => Fs,
+       h: () => Es,
+       l: () => Ss
```

#### 2826. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21377-L21382` → after: `L21208-L21213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21208-L21213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21208-L21213) · [Before (L21377-L21382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21377-L21382)

```diff
-     var tU = FU(229),
-       aU = FU(11314),
-       gU = FU(2430),
-       pU = FU(2823),
-       nU = FU(25),
-       NU = FU(2841);
+     var fs = xs(139),
+       Bs = xs(11351),
+       Gs = xs(2396),
+       Ys = xs(2793),
+       Xs = xs(19),
+       rs = xs(2807);
```

#### 2827. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21397` → after: `L21228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21228) · [Before (L21397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21397)

```diff
-       return (null === FU || void 0 === FU ? void 0 : FU.name) === uU ? FU : void 0
+       return (null === xs || void 0 === xs ? void 0 : xs.name) === ds ? xs : void 0
```

#### 2828. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21405` → after: `L21236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21236) · [Before (L21405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21405)

```diff
-       qU(NU.k.blocksClient, UU)
+       Os(rs.g.blocksClient, ss)
```

#### 2829. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21417` → after: `L21248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21248) · [Before (L21417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21417)

```diff
-       return aU.j[UU.name].ttb
+       return Bs.f[ss.name].ttb
```

#### 2830. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21421` → after: `L21252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21252) · [Before (L21421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21421)

```diff
-       if ("droppedItemScale" === UU) WU = "number" === typeof uU && isFinite(uU) ? uU : 1;
+       if ("droppedItemScale" === ss) Ks = "number" === typeof ds && isFinite(ds) ? ds : 1;
```

#### 2831. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21425` → after: `L21256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21256) · [Before (L21425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21425)

```diff
-         const FU = bU(NU.k.itemsClient, UU.slice(0, -AU.length));
+         const xs = is(rs.g.itemsClient, ss.slice(0, -qs.length));
```

#### 2832. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21428` → after: `L21259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21259) · [Before (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21428)

```diff
-         const FU = bU(NU.k.blocksClient, UU.slice(0, -oU.length));
+         const xs = is(rs.g.blocksClient, ss.slice(0, -Ns.length));
```

#### 2833. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21434` → after: `L21265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21265) · [Before (L21434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21434)

```diff
-       gU.d.subscribeAll((UU => {
+       Gs.c.subscribeAll((ss => {
```

#### 2834. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21436` → after: `L21267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21267) · [Before (L21436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21436)

```diff
-       })), nU.h.subscribe("ttbEffectMultiplier", (UU => {
+       })), Xs.k.subscribe("ttbEffectMultiplier", (ss => {
```

#### 2835. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21439` → after: `L21270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21270) · [Before (L21439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21439)

```diff
-         WU = 1, KU = !1, xU = 1, LU = 1, qU(NU.k.itemsClient, (UU => {
+         Ks = 1, ws = !1, Ls = 1, Vs = 1, Os(rs.g.itemsClient, (ss => {
```

#### 2836. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21447` → after: `L21278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21278) · [Before (L21447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21447)

```diff
-   41022: (UU, uU, FU) => {
+   40930: (ss, ds, xs) => {
```

#### 2837. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21449` → after: `L21280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21280) · [Before (L21449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21449)

```diff
-       b: () => tU
+       e: () => fs
```

#### 2838. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21549` → after: `L21380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21380) · [Before (L21549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21549)

```diff
-         const tU = Array.isArray(uU) ? uU : null !== (FU = null === uU || void 0 === uU ? void 0 : uU.transfer) && void 0 !== FU ? FU : [];
+         const fs = Array.isArray(ds) ? ds : null !== (xs = null === ds || void 0 === ds ? void 0 : ds.transfer) && void 0 !== xs ? xs : [];
```

#### 2839. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21588` → after: `L21419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21419) · [Before (L21588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21588)

```diff
-   40953: (UU, uU, FU) => {
+   40855: (ss, ds, xs) => {
```

#### 2840. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21590-L21591` → after: `L21421-L21422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21421-L21422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21421-L21422) · [Before (L21590-L21591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21590-L21591)

```diff
-       let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UU.Gy.DaU(uU);
-       return uU === UU.pY || (null === FU || void 0 === FU ? void 0 : FU.Qx) === UU.pY && FU.UgU
+       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ss.uH.wBs(ds);
+       return ds === ss.I5 || (null === xs || void 0 === xs ? void 0 : xs.SK) === ss.I5 && xs.LBs
```

#### 2841. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21594` → after: `L21425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21425) · [Before (L21594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21594)

```diff
-       d: () => tU
+       b: () => fs
```

#### 2842. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21597` → after: `L21428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21428) · [Before (L21597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21597)

```diff
-   41261: (UU, uU, FU) => {
+   41180: (ss, ds, xs) => {
```

#### 2843. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21599-L21600` → after: `L21430-L21431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21430-L21431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21430-L21431) · [Before (L21599-L21600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21599-L21600)

```diff
-       if ("BFU" in UU && Array.isArray(UU.BFU))
-         for (const FU of UU.BFU) FU && uU(FU);
+       if ("dfs" in ss && Array.isArray(ss.dfs))
+         for (const xs of ss.dfs) xs && ds(xs);
```

#### 2844. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21604` → after: `L21435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21435) · [Before (L21604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21604)

```diff
-       d: () => tU
+       e: () => fs
```

#### 2845. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21607` → after: `L21438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21438) · [Before (L21607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21607)

```diff
-   40501: (UU, uU, FU) => {
+   40375: (ss, ds, xs) => {
```

#### 2846. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21610-L21611` → after: `L21445-L21446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21445-L21446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21445-L21446) · [Before (L21610-L21611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21610-L21611)

```diff
-       g: () => qU,
-       k: () => xU,
+       i: () => Ls,
+       m: () => Fs,
```

#### 2847. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21615-L21619` → after: `L21449-L21450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21449-L21450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21449-L21450) · [Before (L21615-L21619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21615-L21619)

```diff
-       s: () => WU,
-       t: () => NU,
-       u: () => dU,
-       y: () => oU,
-       z: () => bU
+       v: () => Ks,
+       x: () => rs
```

#### 2848. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21621-L21623` → after: `L21452-L21454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21452-L21454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21452-L21454) · [Before (L21621-L21623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21621-L21623)

```diff
-     var tU = FU(40392),
-       aU = FU(2358),
-       gU = FU(40504);
+     var fs = xs(40271),
+       Bs = xs(2304),
+       Gs = xs(40380);
```

#### 2849. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21649` → after: `L21480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21480) · [Before (L21649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21649)

```diff
-         tU = null !== FU && void 0 !== FU && FU.model ? FU : null;
+         fs = null !== xs && void 0 !== xs && xs.model ? xs : null;
```

#### 2850. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21669` → after: `L21500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21500) · [Before (L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21669)

```diff
-         indices: null !== (FU = null === (tU = uU.geometry.indexData) || void 0 === tU ? void 0 : tU.slice()) && void 0 !== FU ? FU : [],
+         indices: null !== (xs = null === (fs = ds.geometry.indexData) || void 0 === fs ? void 0 : fs.slice()) && void 0 !== xs ? xs : [],
```

#### 2851. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21684` → after: `L21515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21515) · [Before (L21684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21684)

```diff
-         const FU = gU.c.UVKind,
+         const xs = Gs.b.UVKind,
```

#### 2852. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21686` → after: `L21517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21517) · [Before (L21686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21686)

```diff
-         nU(tU, UU.WpU(), uU), UU.setVerticesData(FU, tU)
+         Xs(fs, ss.HGs(), ds), ss.setVerticesData(xs, fs)
```

#### 2853. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21692` → after: `L21523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21523) · [Before (L21692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21692)

```diff
-       return !!(null !== (uU = UU.metadata) && void 0 !== uU && null !== (FU = uU.Km) && void 0 !== FU && null !== (tU = FU.extras) && void 0 !== tU && tU.bloxdProcessed || null !== (aU = UU.parent) && void 0 !== aU && null !== (gU = aU.metadata) && void 0 !== gU && null !== (pU  … [truncated]
+       return !!(null !== (ds = ss.metadata) && void 0 !== ds && null !== (xs = ds.Z2) && void 0 !== xs && null !== (fs = xs.extras) && void 0 !== fs && fs.bloxdProcessed || null !== (Bs = ss.parent) && void 0 !== Bs && null !== (Gs = Bs.metadata) && void 0 !== Gs && null !== (Ys  … [truncated]
```

#### 2854. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21708` → after: `L21539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21539) · [Before (L21708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21708)

```diff
-         UU.Qo.set(uU, uU, uU), UU.bakeCurrentTransformIntoVertices(!1)
+         ss.yE.set(ds, ds, ds), ss.bakeCurrentTransformIntoVertices(!1)
```

#### 2855. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21714` → after: `L21545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21545) · [Before (L21714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21714)

```diff
-       return (0, aU.u)(`v${LU}|${JSON.stringify(UU)}|${uU}`)
+       return (0, Bs.w)(`v${Vs}|${JSON.stringify(ss)}|${ds}`)
```

#### 2856. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21735` → after: `L21566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21566) · [Before (L21735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21735)

```diff
-         }(UU)) || void 0 === FU || null === (tU = FU.extras) || void 0 === tU ? void 0 : tU.bloxdBuildHash) && void 0 !== uU ? uU : null
+         }(ss)) || void 0 === xs || null === (fs = xs.extras) || void 0 === fs ? void 0 : fs.bloxdBuildHash) && void 0 !== ds ? ds : null
```

#### 2857. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21748-L21749` → after: `L21579-L21580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21579-L21580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21579-L21580) · [Before (L21748-L21749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21748-L21749)

```diff
-         FU = tU.tL.One(),
-         aU = new tU.tL;
+         xs = fs.kK.One(),
+         Bs = new fs.kK;
```

#### 2858. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21756` → after: `L21587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21587) · [Before (L21756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21756)

```diff
-         const UU = tU.Matrix.Compose(FU, tU.Quaternion.RotationYawPitchRoll(WU, KU, 0), new tU.tL(dU, AU, oU)),
+         const ss = fs.Matrix.Compose(xs, fs.Quaternion.RotationYawPitchRoll(Ks, ws, 0), new fs.kK(Es, qs, Ns)),
```

#### 2859. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21758` → after: `L21589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21589) · [Before (L21758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21758)

```diff
-         for (let FU = 0; FU < gU.length; FU += 3) tU.tL.TransformCoordinatesFromFloatsToRef(gU[FU], gU[FU + 1], gU[FU + 2], UU, aU), uU.positions.push(aU.x, aU.y, aU.z), tU.tL.TransformNormalFromFloatsToRef(pU[FU], pU[FU + 1], pU[FU + 2], UU, aU), uU.normals.push(aU.x, aU.y, aU.z … [truncated]
+         for (let xs = 0; xs < Gs.length; xs += 3) fs.kK.TransformCoordinatesFromFloatsToRef(Gs[xs], Gs[xs + 1], Gs[xs + 2], ss, Bs), ds.positions.push(Bs.x, Bs.y, Bs.z), fs.kK.TransformNormalFromFloatsToRef(Ys[xs], Ys[xs + 1], Ys[xs + 2], ss, Bs), ds.normals.push(Bs.x, Bs.y, Bs.z … [truncated]
```

#### 2860. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21765` → after: `L21596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21596) · [Before (L21765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21765)

```diff
-   41386: (UU, uU, FU) => {
+   41285: (ss, ds, xs) => {
```

#### 2861. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21767-L21770` → after: `L21598-L21601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21598-L21601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21598-L21601) · [Before (L21767-L21770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21767-L21770)

```diff
-       e: () => pF,
-       h: () => Vu,
-       i: () => Ou,
-       k: () => NF
+       c: () => Yd,
+       f: () => sd,
+       g: () => Pj,
+       i: () => rd
```

#### 2862. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21772-L21775` → after: `L21603-L21606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21603-L21606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21603-L21606) · [Before (L21772-L21775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21772-L21775)

```diff
-     var tU = FU(40334),
-       aU = FU(2823),
-       gU = FU(41111),
-       pU = FU(41390),
+     var fs = xs(40190),
+       Bs = xs(2793),
+       Gs = xs(41027),
+       Ys = xs(41289),
```

#### 2863. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21777-L21778` → after: `L21608-L21609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21608-L21609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21608-L21609) · [Before (L21777-L21778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21777-L21778)

```diff
-       NU = FU(11314),
-       dU = FU(11412);
+       rs = xs(11351),
+       Es = xs(11432);
```

#### 2864. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21781` → after: `L21612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21612) · [Before (L21781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21781)

```diff
-       return new Set(dU.k.filter((UU => "water" === UU.family)).flatMap((uU => {
+       return new Set(Es.j.filter((ss => "water" === ss.family)).flatMap((ds => {
```

#### 2865. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21787` → after: `L21618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21618) · [Before (L21787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21787)

```diff
-         return [...UU ? [aU] : [], FU, (0, dU.f)(FU), ...(0, dU.j)(FU, tU)]
+         return [...ss ? [Bs] : [], xs, (0, Es.f)(xs), ...(0, Es.i)(xs, fs)]
```

#### 2866. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21804` → after: `L21635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21635) · [Before (L21804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21804)

```diff
-     const xU = new Set(dU.k.filter((UU => "lava" === UU.family)).flatMap((UU => {
+     const Ls = new Set(Es.j.filter((ss => "lava" === ss.family)).flatMap((ss => {
```

#### 2867. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21810` → after: `L21641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21641) · [Before (L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21810)

```diff
-       return [tU, uU, (0, dU.f)(uU), ...(0, dU.j)(uU, FU)]
+       return [fs, ds, (0, Es.f)(ds), ...(0, Es.i)(ds, xs)]
```

#### 2868. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21816-L21833` → after: `L21647-L21664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21647-L21664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21647-L21664) · [Before (L21816-L21833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21816-L21833)

```diff
-     var eU = FU(41364),
-       bU = FU(25),
-       qU = FU(177),
-       CU = FU(5144),
-       vU = FU(41116),
-       iU = FU(5147),
-       sU = FU(22),
-       GU = FU(2841),
-       PU = FU(2944),
-       hU = FU(41205),
-       EU = FU(40551),
-       yU = FU(40604),
-       cU = FU(40392),
-       zU = FU(40577),
-       JU = FU(40504),
-       SU = FU(41226),
- ... (2 more removed lines; see GitHub link above)
+     var Fs = xs(41260),
+       is = xs(19),
+       Os = xs(724),
+       ps = xs(5046),
+       us = xs(41035),
+       gs = xs(5051),
+       es = xs(16),
+       Rs = xs(2807),
+       Ss = xs(2912),
+       bs = xs(41121),
+       Ws = xs(40422),
+       cs = xs(40469),
+       Hs = xs(40271),
+       vs = xs(40451),
+       Us = xs(40380),
+       Ts = xs(41142),
+ ... (2 more added lines; see GitHub link above)
```

#### 2869. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21837-L21838` → after: `L21668-L21669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21668-L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21668-L21669) · [Before (L21837-L21838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21837-L21838)

```diff
-       (0, jU.c)(UU);
-       const FU = CU.e.getTexture(uU, iU.j.BLOCK).url,
+       (0, Zs.b)(ss);
+       const xs = ps.c.getTexture(ds, gs.j.BLOCK).url,
```

#### 2870. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21841` → after: `L21672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21672) · [Before (L21841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21841)

```diff
-       const aU = (0, zU.x)(UU, {
+       const Bs = (0, vs.r)(ss, {
```

#### 2871. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21845` → after: `L21676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21676) · [Before (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21845)

```diff
-           samplingMode: zU.j.nearestNearestMipLinear,
+           samplingMode: vs.i.nearestNearestMipLinear,
```

#### 2872. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21854-L21856` → after: `L21685-L21687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21685-L21687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21685-L21687) · [Before (L21854-L21856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21854-L21856)

```diff
-         } = (0, EU.d)({
-           name: `${uU}BlockModelMeshMat`,
-           de: UU,
+         } = (0, Ws.e)({
+           name: `${ds}BlockModelMeshMat`,
+           Dw: ss,
```

#### 2873. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21859` → after: `L21690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21690) · [Before (L21859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21859)

```diff
-             transparencyMode: JU.c.MATERIAL_ALPHATEST,
+             transparencyMode: Us.b.MATERIAL_ALPHATEST,
```

#### 2874. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21878-L21879` → after: `L21709-L21710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21709-L21710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21709-L21710) · [Before (L21878-L21879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21878-L21879)

```diff
-     function kU(UU) {
-       return (0, SU.q)((0, GU.i)().Io, UU, (0, ZU.j)({
+     function as(ss) {
+       return (0, Ts.q)((0, Rs.e)().CE, ss, (0, ys.f)({
```

#### 2875. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21894-L21895` → after: `L21725-L21726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21725-L21726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21725-L21726) · [Before (L21894-L21895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21894-L21895)

```diff
-         const FU = kU(`${uU}CstmPlnMdl1`);
-         FU.oe = !1, FU.rotation.set(...nU.rotation), FU.bakeCurrentTransformIntoVertices();
+         const xs = as(`${ds}CstmPlnMdl1`);
+         xs.jL = !1, xs.rotation.set(...Xs.rotation), xs.bakeCurrentTransformIntoVertices();
```

#### 2876. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21899-L21900` → after: `L21730-L21731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21730-L21731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21730-L21731) · [Before (L21899-L21900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21899-L21900)

```diff
-       const pU = (0, SU.n)(aU, gU.size > 1, !1);
-       return pU.oe = !1, pU
+       const Ys = (0, Ts.o)(Bs, Gs.size > 1, !1);
+       return Ys.jL = !1, Ys
```

#### 2877. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21931` → after: `L21762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21762) · [Before (L21931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21931)

```diff
-     const RU = new cU.tL(.5, .5, .5);
+     const Is = new Hs.kK(.5, .5, .5);
```

#### 2878. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21935` → after: `L21766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21766) · [Before (L21935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21935)

```diff
-           const FU = cU.Matrix.Compose(cU.tL.One(), cU.Quaternion.RotationYawPitchRoll(UU.rotation[1], UU.rotation[0], UU.rotation[2]), cU.tL.FromArray(UU.position)),
+           const xs = Hs.Matrix.Compose(Hs.kK.One(), Hs.Quaternion.RotationYawPitchRoll(ss.rotation[1], ss.rotation[0], ss.rotation[2]), Hs.kK.FromArray(ss.position)),
```

#### 2879. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21939` → after: `L21770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21770) · [Before (L21939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21939)

```diff
-               Qo: gU
+               yE: Gs
```

#### 2880. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21944-L21946` → after: `L21775-L21777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21775-L21777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21775-L21777) · [Before (L21944-L21946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21944-L21946)

```diff
-         aU = cU.tL.TransformCoordinates(cU.tL.Zero(), tU),
-         gU = cU.tL.TransformNormal(new cU.tL(1, 0, 0), tU),
-         pU = cU.tL.TransformNormal(new cU.tL(0, 1, 0), tU),
+         Bs = Hs.kK.TransformCoordinates(Hs.kK.Zero(), fs),
+         Gs = Hs.kK.TransformNormal(new Hs.kK(1, 0, 0), fs),
+         Ys = Hs.kK.TransformNormal(new Hs.kK(0, 1, 0), fs),
```

#### 2881. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21952` → after: `L21783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21783) · [Before (L21952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21952)

```diff
-         texture: CU.e.getTexture(uU, iU.j.BLOCK).url
+         texture: ps.c.getTexture(ds, gs.j.BLOCK).url
```

#### 2882. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21962` → after: `L21793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21793) · [Before (L21962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21962)

```diff
-           return MU("CentreCross" === FU ? IU : UU.customPlanesInfo).map((UU => {
+           return os("CentreCross" === xs ? zs : ss.customPlanesInfo).map((ss => {
```

#### 2883. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L21994` → after: `L21825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21825) · [Before (L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L21994)

```diff
-       (0, jU.c)(UU);
+       (0, Zs.b)(ss);
```

#### 2884. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22004` → after: `L21835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21835) · [Before (L22004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22004)

```diff
-       return wU(UU, uU, TU(UU, uU.name, gU.e), FU)
+       return hs(ss, ds, ns(ss, ds.name, Gs.f), xs)
```

#### 2885. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22008` → after: `L21839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21839) · [Before (L22008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22008)

```diff
-       const aU = vU.c.getBlockAtlasMaterialForPlacement(UU, !!uU.transTex, !!uU.unlitStandaloneMesh),
+       const Bs = us.b.getBlockAtlasMaterialForPlacement(ss, !!ds.transTex, !!ds.unlitStandaloneMesh),
```

#### 2886. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22014` → after: `L21845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21845) · [Before (L22014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22014)

```diff
-       return gU.QG(!0), gU
+       return Gs.dW(!0), Gs
```

#### 2887. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22016-L22022` → after: `L21847-L21853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21847-L21853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21847-L21853) · [Before (L22016-L22022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22016-L22022)

```diff
-     var YU = FU(11361),
-       VU = FU(1471),
-       DU = FU(41280),
-       Uu = FU(11367),
-       uu = FU(5978),
-       Fu = FU(41217),
-       tu = FU(40501);
+     var Ds = xs(11392),
+       sj = xs(439),
+       jj = xs(41194),
+       dj = xs(11396),
+       xj = xs(5860),
+       fj = xs(41139),
+       Jj = xs(40375);
```

#### 2888. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22026` → after: `L21857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21857) · [Before (L22026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22026)

```diff
-         gF: FU,
+         ix: xs,
```

#### 2889. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22038` → after: `L21869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21869) · [Before (L22038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22038)

```diff
-           gF: FU[1],
+           ix: xs[1],
```

#### 2890. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22043-L22044` → after: `L21874-L21875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21874-L21875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21874-L21875) · [Before (L22043-L22044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22043-L22044)

```diff
-       }(uU((0, Uu.m)(UU.postPiece, null))), pU = cU.Matrix.Translation(-aU, -FU, -gU).multiply(cU.Matrix.Scaling(1 / tU, 1 / tU, 1 / tU)).multiply(cU.Matrix.Translation(0, -.5, 0)), nU = (UU, FU) => {
-         const tU = tU => (0, Fu.g)((0, Fu.b)(uU((0, Uu.m)(UU, tU))), FU.m);
+       }(ds((0, dj.n)(ss.postPiece, null))), Ys = Hs.Matrix.Translation(-Bs, -xs, -Gs).multiply(Hs.Matrix.Scaling(1 / fs, 1 / fs, 1 / fs)).multiply(Hs.Matrix.Translation(0, -.5, 0)), Xs = (ss, xs) => {
+         const fs = fs => (0, fj.m)((0, fj.e)(ds((0, dj.n)(ss, fs))), xs.m);
```

#### 2891. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22055` → after: `L21886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21886) · [Before (L22055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22055)

```diff
-           arms: NU.arms.map(((UU, uU) => (0, Fu.f)([
+           arms: rs.arms.map(((ss, ds) => (0, fj.i)([
```

#### 2892. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22069` → after: `L21900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21900) · [Before (L22069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22069)

```diff
-       return (0, Fu.f)([FU, ...aU].map((UU => [UU, null])))
+       return (0, fj.i)([xs, ...Bs].map((ss => [ss, null])))
```

#### 2893. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22081-L22082` → after: `L21912-L21913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21912-L21913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21912-L21913) · [Before (L22081-L22082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22081-L22082)

```diff
-       if (!tU) throw new Error(`"${FU}" has no node named "${uU}"`);
-       if (!tU.length) throw new Error(`"${FU}" node "${uU}" has no mesh`);
+       if (!fs) throw new Error(`"${xs}" has no node named "${ds}"`);
+       if (!fs.length) throw new Error(`"${xs}" node "${ds}" has no mesh`);
```

#### 2894. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22085` → after: `L21916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21916) · [Before (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22085)

```diff
-         return (0, Fu.g)(FU, UU.worldMatrix(uU, !1)),
+         return (0, fj.m)(xs, ss.worldMatrix(ds, !1)),
```

#### 2895. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22099` → after: `L21930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21930) · [Before (L22099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22099)

```diff
-       return (0, Fu.f)(aU)
+       return (0, fj.i)(Bs)
```

#### 2896. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22101` → after: `L21932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21932) · [Before (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22101)

```diff
-     var Nu = FU(41175);
+     var rj = xs(41091);
```

#### 2897. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22109-L22110` → after: `L21940-L21941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21940-L21941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21940-L21941) · [Before (L22109-L22110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22109-L22110)

```diff
-       const tU = CU.e.getModel(uU, iU.g.BLOCK).url,
-         aU = await (0, yU.e)("", UU, tU, (() => CU.e.getModelOverride(uU) ? {
+       const fs = ps.c.getModel(ds, gs.g.BLOCK).url,
+         Bs = await (0, cs.j)("", ss, fs, (() => ps.c.getModelOverride(ds) ? {
```

#### 2898. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22113` → after: `L21944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21944) · [Before (L22113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22113)

```diff
-             rootUrl: CU.e.getModel(uU, iU.g.BLOCK, !0).url
+             rootUrl: ps.c.getModel(ds, gs.g.BLOCK, !0).url
```

#### 2899. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22120` → after: `L21951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21951) · [Before (L22120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22120)

```diff
-       return uU ? FU & Uu.i ? UU.stackedPost : UU.post : UU.top
+       return ds ? xs & dj.j ? ss.stackedPost : ss.post : ss.top
```

#### 2900. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22125` → after: `L21956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21956) · [Before (L22125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22125)

```diff
-       const gU = NU.z[(0, uu.h)(uU.textureInfo)];
+       const Gs = rs.u[(0, xj.j)(ds.textureInfo)];
```

#### 2901. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22130-L22131` → after: `L21961-L21962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21961-L21962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21961-L21962) · [Before (L22130-L22131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22130-L22131)

```diff
-         const tU = (0, Nu.e)();
-         for (let aU = 1; aU < FU.length; aU += 2) FU[aU] = (0, Nu.d)(uU, FU[aU], tU)
+         const fs = (0, rj.h)();
+         for (let Bs = 1; Bs < xs.length; Bs += 2) xs[Bs] = (0, rj.e)(ds, xs[Bs], fs)
```

#### 2902. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22137` → after: `L21968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21968) · [Before (L22137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22137)

```diff
-         } = null !== (aU = tU.named) && void 0 !== aU ? aU : {},
+         } = null !== (Bs = fs.named) && void 0 !== Bs ? Bs : {},
```

#### 2903. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22139` → after: `L21970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21970) · [Before (L22139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22139)

```diff
-         oU = (0, SU.q)((0, GU.i)().Io, FU, {
+         Ns = (0, Ts.q)((0, Rs.e)().CE, xs, {
```

#### 2904. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22144` → after: `L21975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21975) · [Before (L22144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22144)

```diff
-             color: (0, tu.p)(pU, tu.e, nU)
+             color: (0, Jj.n)(Ys, Jj.c, Xs)
```

#### 2905. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22147` → after: `L21978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21978) · [Before (L22147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22147)

```diff
-       return oU.material = vU.c.getBlockAtlasMaterialForPlacement(UU, !!uU.transTex, !!uU.unlitStandaloneMesh), oU.oe = !1, oU
+       return Ns.material = us.b.getBlockAtlasMaterialForPlacement(ss, !!ds.transTex, !!ds.unlitStandaloneMesh), Ns.jL = !1, Ns
```

#### 2906. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22151` → after: `L21982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21982) · [Before (L22151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22151)

```diff
-       if (!FU) throw new Error(`"${uU.name}" has no connecting model GLB for model "${uU.model}"`);
+       if (!xs) throw new Error(`"${ds.name}" has no connecting model GLB for model "${ds.model}"`);
```

#### 2907. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22156-L22157` → after: `L21987-L21988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21987-L21988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21987-L21988) · [Before (L22156-L22157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22156-L22157)

```diff
-       }(UU, FU), aU = void 0 !== uU.attachedTop, gU = aU ? [...Uu.e, ...Uu.e.map((UU => UU | Uu.i))] : Uu.e, pU = new Map;
-       for (const nU of gU) pU.set(nU, (() => Lu(UU, uU, `${uU.name}|${nU}ConnectingModel`, gu(xu(tU, aU, nU), nU))));
+       }(ss, xs), Bs = void 0 !== ds.attachedTop, Gs = Bs ? [...dj.i, ...dj.i.map((ss => ss | dj.j))] : dj.i, Ys = new Map;
+       for (const Xs of Gs) Ys.set(Xs, (() => Vj(ss, ds, `${ds.name}|${Xs}ConnectingModel`, Gj(Lj(fs, Bs, Xs), Xs))));
```

#### 2908. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22163` → after: `L21994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21994) · [Before (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22163)

```diff
-       if (!FU) throw new Error(`"${UU}" variants registered before its connecting meshes were built`);
+       if (!xs) throw new Error(`"${ss}" variants registered before its connecting meshes were built`);
```

#### 2909. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22166` → after: `L21997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R21997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L21997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L21997) · [Before (L22166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22166)

```diff
-     var qu = FU(11370);
+     var Oj = xs(11401);
```

#### 2910. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22184` → after: `L22015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22015) · [Before (L22184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22184)

```diff
-       const [uU, FU] = qu.p.bottom.map(UU), {
+       const [ds, xs] = Oj.s.bottom.map(ss), {
```

#### 2911. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22190-L22191` → after: `L22021-L22022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22021-L22022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22021-L22022) · [Before (L22190-L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22190-L22191)

```diff
-           left: (0, Fu.g)((0, Fu.b)(FU), uU.m),
-           right: (0, Fu.g)((0, Fu.b)(tU), uU.m)
+           left: (0, fj.m)((0, fj.e)(xs), ds.m),
+           right: (0, fj.m)((0, fj.e)(fs), ds.m)
```

#### 2912. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22193` → after: `L22024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22024) · [Before (L22193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22193)

```diff
-       }, [NU, dU] = qu.p.top.map(UU);
+       }, [rs, Es] = Oj.s.top.map(ss);
```

#### 2913. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22205` → after: `L22036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22036) · [Before (L22205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22205)

```diff
-       return (0, Fu.g)((0, Fu.b)(UU), pU.m)
+       return (0, fj.m)((0, fj.e)(ss), Ys.m)
```

#### 2914. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22214` → after: `L22045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22045) · [Before (L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22214)

```diff
-         pU = (0, Fu.f)([
+         Ys = (0, fj.i)([
```

#### 2915. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22218` → after: `L22049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22049) · [Before (L22218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22218)

```diff
-       return (0, Fu.g)(pU, cU.Matrix.RotationY((uU - 1) * Math.PI / 2).m)
+       return (0, fj.m)(Ys, Hs.Matrix.RotationY((ds - 1) * Math.PI / 2).m)
```

#### 2916. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22225` → after: `L22056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22056) · [Before (L22225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22225)

```diff
-       return `${UU}|${uU}`
+       return `${ss}|${ds}`
```

#### 2917. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22230` → after: `L22061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22061) · [Before (L22230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22230)

```diff
-       if (!tU) throw new Error(`"${UU}" variants registered before its fence gate meshes were built`);
+       if (!fs) throw new Error(`"${ss}" variants registered before its fence gate meshes were built`);
```

#### 2918. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22233` → after: `L22064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22064) · [Before (L22233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22233)

```diff
-     var cu = FU(41289);
+     var Hj = xs(41196);
```

#### 2919. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22237` → after: `L22068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22068) · [Before (L22237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22237)

```diff
-       Zu = new Set((0, dU.n)());
+       yj = new Set((0, Es.k)());
```

#### 2920. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22248` → after: `L22079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22079) · [Before (L22248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22248)

```diff
-         return (uU.endsWith(" Leaves") || FU) && (aU |= cu.e.vegetation), ("Dirt" === uU || uU.endsWith(" Dirt") || uU.endsWith(" Soil") || FU) && (aU |= cu.e.dirt), (zu.has(uU) || tU) && (aU |= cu.e.sand), (Ju.has(uU) || tU || uU.endsWith(" Ore") || Su.test(uU)) && (aU |= cu.e.r … [truncated]
+         return (ds.endsWith(" Leaves") || xs) && (Bs |= Hj.c.vegetation), ("Dirt" === ds || ds.endsWith(" Dirt") || ds.endsWith(" Soil") || xs) && (Bs |= Hj.c.dirt), (vj.has(ds) || fs) && (Bs |= Hj.c.sand), (Uj.has(ds) || fs || ds.endsWith(" Ore") || Tj.test(ds)) && (Bs |= Hj.c.r … [truncated]
```

#### 2921. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22254` → after: `L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22085) · [Before (L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22254)

```diff
-             return cu.e.slab;
+             return Hj.c.slab;
```

#### 2922. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22256` → after: `L22087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22087) · [Before (L22256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22256)

```diff
-             return cu.e.stairs
+             return Hj.c.stairs
```

#### 2923. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22258` → after: `L22089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22089) · [Before (L22258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22258)

```diff
-         return FU && ju.has(FU) ? cu.e.flat | (Qu.has(tU) ? 0 : cu.e.vegetation) : FU && ru.has(tU) ? cu.e.vegetation : 0
+         return xs && Zj.has(xs) ? Hj.c.flat | (Cj.has(fs) ? 0 : Hj.c.vegetation) : xs && Aj.has(fs) ? Hj.c.vegetation : 0
```

#### 2924. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22261-L22266` → after: `L22092-L22097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22092-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22092-L22097) · [Before (L22261-L22266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22261-L22266)

```diff
-     var ku = FU(40563),
-       Bu = FU(40584),
-       Mu = FU(41397),
-       Xu = FU(5294),
-       Ru = FU(6208),
-       fu = FU(41399);
+     var aj = xs(40434),
+       lj = xs(40455),
+       oj = xs(41298),
+       mj = xs(5161),
+       Ij = xs(6126),
+       Qj = xs(41300);
```

#### 2925. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22270` → after: `L22101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22101) · [Before (L22270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22270)

```diff
-       return [UU.animTextures.length - 1, 1, null !== (uU = UU.animationInterval) && void 0 !== uU ? uU : 200]
+       return [ss.animTextures.length - 1, 1, null !== (ds = ss.animationInterval) && void 0 !== ds ? ds : 200]
```

#### 2926. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22274` → after: `L22105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22105) · [Before (L22274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22274)

```diff
-       (0, Xu.k)(function() {
+       (0, mj.j)(function() {
```

#### 2927. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22276` → after: `L22107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22107) · [Before (L22276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22276)

```diff
-         for (const uU of [NU.j, tU.s])
+         for (const ds of [rs.f, fs.s])
```

#### 2928. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22281-L22282` → after: `L22112-L22113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22112-L22113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22112-L22113) · [Before (L22281-L22282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22281-L22282)

```diff
-         return Array.from(UU, (UU => null !== UU && void 0 !== UU ? UU : ""))
-       }()), await (0, Ru.q)("block textures");
+         return Array.from(ss, (ss => null !== ss && void 0 !== ss ? ss : ""))
+       }()), await (0, Ij.t)("block textures");
```

#### 2929. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22289-L22290` → after: `L22120-L22121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22120-L22121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22120-L22121) · [Before (L22289-L22290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22289-L22290)

```diff
-         AU = FU(41406);
-       dU(new window.FontFace("Jetbrains Mono", `url(${AU})`).load().then((UU => {
+         qs = xs(41307);
+       Es(new window.FontFace("Jetbrains Mono", `url(${qs})`).load().then((ss => {
```

#### 2930. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22292` → after: `L22123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22123) · [Before (L22292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22292)

```diff
-       }))), UU.Gy.QaU({
+       }))), ss.uH.DJs({
```

#### 2931. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22294-L22295` → after: `L22125-L22126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22125-L22126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22125-L22126) · [Before (L22294-L22295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22294-L22295)

```diff
-       }), (0, yU.g)(), await CU.e.requiredAssetsAreGenerated();
-       const oU = CU.e.getGenerationFailure();
+       }), (0, cs.n)(), await ps.c.requiredAssetsAreGenerated();
+       const Ns = ps.c.getGenerationFailure();
```

#### 2932. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22297-L22301` → after: `L22128-L22132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22128-L22132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22128-L22132) · [Before (L22297-L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22297-L22301)

```diff
-       await (0, Ru.q)("items object"), (0, gU.p)(), await (0, Ru.q)("pick helper"), GU.k.localPlayerPickActionHelper = new eU.d(UU, UU.pY), await (0, Ru.q)("block atlas");
-       const xU = CU.e.getBlockAtlasArr(),
-         PU = CU.e.getBlockAtlasPixels(),
-         hU = CU.e.getBlockAtlasWidth(),
-         cU = NU.v.flatMap((UU => {
+       await (0, Ij.t)("items object"), (0, Gs.t)(), await (0, Ij.t)("pick helper"), Rs.g.localPlayerPickActionHelper = new Fs.e(ss, ss.I5), await (0, Ij.t)("block atlas");
+       const Ls = ps.c.getBlockAtlasArr(),
+         Ss = ps.c.getBlockAtlasPixels(),
+         bs = ps.c.getBlockAtlasWidth(),
+         Hs = rs.r.flatMap((ss => {
```

#### 2933. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22310-L22311` → after: `L22141-L22142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22141-L22142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22141-L22142) · [Before (L22310-L22311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22310-L22311)

```diff
-       const JU = UU.Io.cL();
-       vU.c.setUseWebGL2(JU);
+       const Us = ss.CE.Vw();
+       us.b.setUseWebGL2(Us);
```

#### 2934. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22314-L22315` → after: `L22145-L22146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22145-L22146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22145-L22146) · [Before (L22314-L22315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22314-L22315)

```diff
-       sU.d.get("clientEscMenuOptions").disableTexAtlas && !UU.Zx && (jU = !1, QU = "options");
-       let rU = CU.e.getImagesPerAtlas();
+       es.c.get("clientEscMenuOptions").disableTexAtlas && !ss.eK && (Zs = !1, Cs = "options");
+       let As = ps.c.getImagesPerAtlas();
```

#### 2935. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22317` → after: `L22148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22148) · [Before (L22317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22317)

```diff
-         const UU = `imagesPerAtlas = ${rU}`;
+         const ss = `imagesPerAtlas = ${As}`;
```

#### 2936. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22320-L22322` → after: `L22151-L22153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22151-L22153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22151-L22153) · [Before (L22320-L22322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22320-L22322)

```diff
-       const IU = UU.Io.engine.getCaps().texture2DArrayMaxLayerCount;
-       jU && JU && IU < rU[0] && (jU = !1, QU = `maxLayerCount = ${IU}, layerCount = ${rU[0]}`);
-       const kU = UU.Io.engine.getCaps().maxTextureSize,
+       const zs = ss.CE.engine.getCaps().texture2DArrayMaxLayerCount;
+       Zs && Us && zs < As[0] && (Zs = !1, Cs = `maxLayerCount = ${zs}, layerCount = ${As[0]}`);
+       const as = ss.CE.engine.getCaps().maxTextureSize,
```

#### 2937. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22324-L22325` → after: `L22155-L22156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22155-L22156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22155-L22156) · [Before (L22324-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22324-L22325)

```diff
-       jU && kU < BU && (jU = !1, QU = `maxTextureSize = ${kU}, textureSize = ${BU}`), console.log("Graphics backend", null !== (uU = null === (aU = UU.Io.iL) || void 0 === aU ? void 0 : aU.backendName) && void 0 !== uU ? uU : `webgl${UU.Io.engine.zL}`, "useTexAtlas", jU, "reason" … [truncated]
-       const MU = Math.floor(Object.keys((0, VU.Z)(NU.j)).length / 50);
+       Zs && as < ls && (Zs = !1, Cs = `maxTextureSize = ${as}, textureSize = ${ls}`), console.log("Graphics backend", null !== (ds = null === (Bs = ss.CE.Ew) || void 0 === Bs ? void 0 : Bs.backendName) && void 0 !== ds ? ds : `webgl${ss.CE.engine.Fw}`, "useTexAtlas", Zs, "reason" … [truncated]
+       const os = Math.floor(Object.keys((0, sj.T)(rs.f)).length / 50);
```

#### 2938. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22327` → after: `L22158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22158) · [Before (L22327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22327)

```diff
-         RU += 1, RU % 50 === 0 && (bU.h.ao("matchmakeAndPlayStepCompleted", {
+         Is += 1, Is % 50 === 0 && (is.k.EE("matchmakeAndPlayStepCompleted", {
```

#### 2939. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22332` → after: `L22163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22163) · [Before (L22332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22332)

```diff
-         }))), await (0, Ru.q)(`block ${UU}`)
+         }))), await (0, Ij.t)(`block ${ss}`)
```

#### 2940. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22335-L22336` → after: `L22166-L22167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22166-L22167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22166-L22167) · [Before (L22335-L22336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22335-L22336)

```diff
-       for (const FU in (0, VU.Z)(NU.j)) {
-         const uU = NU.j[FU],
+       for (const xs in (0, sj.T)(rs.f)) {
+         const ds = rs.f[xs],
```

#### 2941. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22340` → after: `L22171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22171) · [Before (L22340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22340)

```diff
-           if (aF(NU.j[UU], uU)) {
+           if (Bd(rs.f[ss], ds)) {
```

#### 2942. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22346` → after: `L22177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22177) · [Before (L22346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22346)

```diff
-           await (0, Ru.q)(`block ${FU} model`);
+           await (0, Ij.t)(`block ${xs} model`);
```

#### 2943. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22349` → after: `L22180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22180) · [Before (L22349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22349)

```diff
-               JuU: await FF(uU.model).getMesh(UU.Io.vY(), uU),
+               kds: await fd(ds.model).getMesh(ss.CE.x_(), ds),
```

#### 2944. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22352-L22358` → after: `L22183-L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22183-L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22183-L22189) · [Before (L22352-L22358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22352-L22358)

```diff
-               ke: uU.ke,
-               HJ: gF(FU),
-               mx: null !== (aU = uU.mx) && void 0 !== aU ? aU : null,
-               Be: null !== (gU = uU.Be) && void 0 !== gU ? gU : null,
-               wx: uU.wx,
-               bY: Iu(FU, uU.model),
-               iuU: () => nF(uU, uU)
+               uL: ds.uL,
+               lT: Gd(xs),
+               AK: null !== (Bs = ds.AK) && void 0 !== Bs ? Bs : null,
+               gL: null !== (Gs = ds.gL) && void 0 !== Gs ? Gs : null,
+               zK: ds.zK,
+               j_: zj(xs, ds.model),
+               Uds: () => Xd(ds, ds)
```

#### 2945. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22360` → after: `L22191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22191) · [Before (L22360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22360)

```diff
-             UU.Co.o4(uU.id, pU), null !== uU.meta.metaStr && await Tu(UU, FU, pU), await XU(FU)
+             ss.pE.Css(ds.id, Ys), null !== ds.meta.metaStr && await nj(ss, xs, Ys), await ms(xs)
```

#### 2946. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22366-L22367` → after: `L22197-L22198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22197-L22198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22197-L22198) · [Before (L22366-L22367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22366-L22367)

```diff
-             if ("number" === typeof uU.textureInfo[0]) uU.textureInfo.length > 3 && (aU = !0), UU.Co.ZuU(FU, {
-               suU: [],
+             if ("number" === typeof ds.textureInfo[0]) ds.textureInfo.length > 3 && (Bs = !0), ss.pE.Mds(xs, {
+               Tds: [],
```

#### 2947. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22369` → after: `L22200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22200) · [Before (L22369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22369)

```diff
-               GuU: aU
+               yds: Bs
```

#### 2948. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22376-L22383` → after: `L22207-L22214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22207-L22214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22207-L22214) · [Before (L22376-L22383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22376-L22383)

```diff
-                 const nU = `${FU}${pU}`;
-                 if (jU && void 0 !== uU.atlasIdx[pU]) UU.Co.ZuU(nU, {
-                   suU: xU,
-                   cuU: PU,
-                   zuU: hU,
-                   yuU: uU.atlasIdx[pU],
-                   GuU: aU,
-                   Xe: cU
+                 const Xs = `${xs}${Ys}`;
+                 if (Zs && void 0 !== ds.atlasIdx[Ys]) ss.pE.Mds(Xs, {
+                   Tds: Ls,
+                   mds: Ss,
+                   Qds: bs,
+                   lds: ds.atlasIdx[Ys],
+                   yds: Bs,
+                   eL: Hs
```

#### 2949. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22388-L22389` → after: `L22219-L22220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22219-L22220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22219-L22220) · [Before (L22388-L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22388-L22389)

```diff
-                       suU: [CU.e.getTexture("string" === typeof uU ? uU : nU, iU.j.BLOCK).url],
-                       GuU: aU
+                       Tds: [ps.c.getTexture("string" === typeof ds ? ds : Xs, gs.j.BLOCK).url],
+                       yds: Bs
```

#### 2950. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22391` → after: `L22222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22222) · [Before (L22391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22391)

```diff
-                   ("string" === typeof uU ? 0 : uU.animTextures.length) > 0 && (FU.Xe = lu(uU)), UU.Co.ZuU(nU, FU)
+                   ("string" === typeof ds ? 0 : ds.animTextures.length) > 0 && (xs.eL = kj(ds)), ss.pE.Mds(Xs, xs)
```

#### 2951. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22397` → after: `L22228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22228) · [Before (L22397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22397)

```diff
-                   const uU = `${FU}${UU}`;
+                   const ds = `${xs}${ss}`;
```

#### 2952. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22407-L22410` → after: `L22238-L22241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22238-L22241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22238-L22241) · [Before (L22407-L22410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22407-L22410)

```diff
-             if (jU && void 0 !== uU.atlasIdx) UU.Co.ZuU(FU, {
-               suU: xU,
-               cuU: PU,
-               zuU: hU,
+             if (Zs && void 0 !== ds.atlasIdx) ss.pE.Mds(xs, {
+               Tds: Ls,
+               mds: Ss,
+               Qds: bs,
```

#### 2953. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22412-L22418` → after: `L22243-L22249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22243-L22249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22243-L22249) · [Before (L22412-L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22412-L22418)

```diff
-               juU: !1,
-               yuU: uU.atlasIdx[0],
-               GuU: aU && !tU,
-               PuU: tU,
-               huU: gU,
-               EuU: pU,
-               Xe: cU
+               tds: !1,
+               lds: ds.atlasIdx[0],
+               yds: Bs && !fs,
+               Zds: fs,
+               Cds: Gs,
+               zds: Ys,
+               eL: Hs
```

#### 2954. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22421-L22423` → after: `L22252-L22254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22252-L22254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22252-L22254) · [Before (L22421-L22423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22421-L22423)

```diff
-               const NU = CU.e.getTexture(FU, iU.j.BLOCK).url;
-               UU.Co.ZuU(FU, {
-                 suU: [NU],
+               const rs = ps.c.getTexture(xs, gs.j.BLOCK).url;
+               ss.pE.Mds(xs, {
+                 Tds: [rs],
```

#### 2955. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22425-L22430` → after: `L22256-L22261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22256-L22261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22256-L22261) · [Before (L22425-L22430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22425-L22430)

```diff
-                 juU: !1,
-                 GuU: aU,
-                 PuU: tU,
-                 huU: gU,
-                 EuU: pU,
-                 Xe: lu(uU.textureInfo)
+                 tds: !1,
+                 yds: Bs,
+                 Zds: fs,
+                 Cds: Gs,
+                 zds: Ys,
+                 eL: kj(ds.textureInfo)
```

#### 2956. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22435-L22441` → after: `L22266-L22272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22266-L22272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22266-L22272) · [Before (L22435-L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22435-L22441)

```diff
-             UU.Co.ZuU(FU, {
-               suU: xU,
-               cuU: PU,
-               zuU: hU,
-               yuU: tU,
-               GuU: aU,
-               Xe: cU
+             ss.pE.Mds(xs, {
+               Tds: Ls,
+               mds: Ss,
+               Qds: bs,
+               lds: fs,
+               yds: Bs,
+               eL: Hs
```

#### 2957. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22444-L22447` → after: `L22275-L22278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22275-L22278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22275-L22278) · [Before (L22444-L22447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22444-L22447)

```diff
-             const tU = CU.e.getTexture(uU.textureInfo, iU.j.BLOCK).url;
-             UU.Co.ZuU(FU, {
-               suU: [tU],
-               GuU: aU
+             const fs = ps.c.getTexture(ds.textureInfo, gs.j.BLOCK).url;
+             ss.pE.Mds(xs, {
+               Tds: [fs],
+               yds: Bs
```

#### 2958. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22450-L22454` → after: `L22281-L22285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22281-L22285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22281-L22285) · [Before (L22450-L22454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22450-L22454)

```diff
-           UU.Co.o4(uU.id, {
-             material: void 0 === tU ? FU : tU,
-             ZK: uU.ZK,
-             solid: null !== (fU = uU.solid) && void 0 !== fU ? fU : !uU.ZK,
-             ke: uU.ke,
+           ss.pE.Css(ds.id, {
+             material: void 0 === fs ? xs : fs,
+             UN: ds.UN,
+             solid: null !== (Qs = ds.solid) && void 0 !== Qs ? Qs : !ds.UN,
+             uL: ds.uL,
```

#### 2959. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22456-L22459` → after: `L22287-L22290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22287-L22290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22287-L22290) · [Before (L22456-L22459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22456-L22459)

```diff
-             mx: null !== (lU = uU.mx) && void 0 !== lU ? lU : null,
-             Be: null !== (OU = uU.Be) && void 0 !== OU ? OU : null,
-             wx: uU.wx,
-             bY: Iu(FU, uU.model)
+             AK: null !== (ks = ds.AK) && void 0 !== ks ? ks : null,
+             gL: null !== (Ps = ds.gL) && void 0 !== Ps ? Ps : null,
+             zK: ds.zK,
+             j_: zj(xs, ds.model)
```

#### 2960. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22461` → after: `L22292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22292) · [Before (L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22461)

```diff
-         }(0, gU.A)(FU, uU.id, UU.Io.vY(), void 0)
+         }(0, Gs.C)(xs, ds.id, ss.CE.x_(), void 0)
```

#### 2961. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22466` → after: `L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22297) · [Before (L22466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22466)

```diff
-         await (0, Ru.q)(`item ${FU}`), (0, gU.A)(FU, uU.id, UU.Io.vY(), uU.type)
+         await (0, Ij.t)(`item ${xs}`), (0, Gs.C)(xs, ds.id, ss.CE.x_(), ds.type)
```

#### 2962. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22468` → after: `L22299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22299) · [Before (L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22468)

```diff
-       return await (0, Ru.q)("block overlays"),
+       return await (0, Ij.t)("block overlays"),
```

#### 2963. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22470` → after: `L22301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22301) · [Before (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22470)

```diff
-           const uU = UU.Io.vY();
+           const ds = ss.CE.x_();
```

#### 2964. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22473` → after: `L22304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22304) · [Before (L22473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22473)

```diff
-             const aU = CU.e.getTexture(`destroy_stage_${tU}`, iU.j.BLOCK).url,
+             const Bs = ps.c.getTexture(`destroy_stage_${fs}`, gs.j.BLOCK).url,
```

#### 2965. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22479` → after: `L22310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22310) · [Before (L22479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22479)

```diff
-               pU = (0, zU.x)(uU, {
+               Ys = (0, vs.r)(ds, {
```

#### 2966. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22483` → after: `L22314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22314) · [Before (L22483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22483)

```diff
-                 samplingMode: zU.j.nearestNearestMipLinear,
+                 samplingMode: vs.i.nearestNearestMipLinear,
```

#### 2967. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22487` → after: `L22318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22318) · [Before (L22487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22487)

```diff
-                 transparencyMode: ku.p.alphaTest,
+                 transparencyMode: aj.s.alphaTest,
```

#### 2968. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22492-L22494` → after: `L22323-L22325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22323-L22325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22323-L22325) · [Before (L22492-L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22492-L22494)

```diff
-               NU = (0, EU.d)({
-                 name: `breakingBoxTexture${tU}`,
-                 de: uU,
+               rs = (0, Ws.e)({
+                 name: `breakingBoxTexture${fs}`,
+                 Dw: ds,
```

#### 2969. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22498-L22499` → after: `L22329-L22330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22329-L22330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22329-L22330) · [Before (L22498-L22499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22498-L22499)

```diff
-             null === (FU = UU.Io.iL) || void 0 === FU || FU.prepareTexture(pU);
-             const dU = (0, SU.q)(UU.Io, `breakingBox${tU}`, (0, ZU.b)({
+             null === (xs = ss.CE.Ew) || void 0 === xs || xs.prepareTexture(Ys);
+             const Es = (0, Ts.q)(ss.CE, `breakingBox${fs}`, (0, ys.b)({
```

#### 2970. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22504` → after: `L22335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22335) · [Before (L22504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22504)

```diff
-             dU.material = NU, UU.Io.xe(dU), dU.QG(!1), UU.Io.kAU.push(dU)
+             Es.material = rs, ss.CE.xL(Es), Es.dW(!1), ss.CE.Oqs.push(Es)
```

#### 2971. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22509-L22513` → after: `L22340-L22344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22340-L22344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22340-L22344) · [Before (L22509-L22513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22509-L22513)

```diff
-             de: uU
-           } = UU.Io, FU = (0, ZU.b)({
-             width: Mu.i,
-             height: Mu.i,
-             depth: Mu.i
+             Dw: ds
+           } = ss.CE, xs = (0, ys.b)({
+             width: oj.g,
+             height: oj.g,
+             depth: oj.g
```

#### 2972. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22515-L22516` → after: `L22346-L22347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22346-L22347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22346-L22347) · [Before (L22515-L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22515-L22516)

```diff
-           for (let xU = 0; xU < tU; xU++) aU[4 * xU + 3] = FU.positions[3 * xU + 2] < 0 ? Hu : Mu.j;
-           const gU = (0, SU.q)(UU.Io, "highlight", {
+           for (let Ls = 0; Ls < fs; Ls++) Bs[4 * Ls + 3] = xs.positions[3 * Ls + 2] < 0 ? Mj : oj.i;
+           const Gs = (0, Ts.q)(ss.CE, "highlight", {
```

#### 2973. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22523` → after: `L22354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22354) · [Before (L22523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22523)

```diff
-               ...Bu.d,
+               ...lj.b,
```

#### 2974. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22527` → after: `L22358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22358) · [Before (L22527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22527)

```diff
-               transparencyMode: ku.p.alphaBlend
+               transparencyMode: aj.s.alphaBlend
```

#### 2975. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22529` → after: `L22360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22360) · [Before (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22529)

```diff
-           gU.material = (0, EU.d)({
+           Gs.material = (0, Ws.e)({
```

#### 2976. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22531` → after: `L22362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22362) · [Before (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22531)

```diff
-             de: uU,
+             Dw: ds,
```

#### 2977. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22541` → after: `L22372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22372) · [Before (L22541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22541)

```diff
-               const pU = (0, SU.s)(UU.Io, FU, {
+               const Ys = (0, Ts.x)(ss.CE, xs, {
```

#### 2978. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22543` → after: `L22374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22374) · [Before (L22543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22543)

```diff
-                 indices: fu.e
+                 indices: Qj.c
```

#### 2979. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22545` → after: `L22376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22376) · [Before (L22545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22545)

```diff
-               return pU.material = (0, EU.d)({
+               return Ys.material = (0, Ws.e)({
```

#### 2980. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22547` → after: `L22378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22378) · [Before (L22547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22547)

```diff
-                 de: uU,
+                 Dw: ds,
```

#### 2981. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22549` → after: `L22380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22380) · [Before (L22549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22549)

```diff
-               }).mirror, pU.parent = gU, pU.oe = !1, pU.FL = !0, UU.Io.xe(pU), pU
+               }).mirror, Ys.parent = Gs, Ys.jL = !1, Ys.QK = !0, ss.CE.xL(Ys), Ys
```

#### 2982. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22553-L22555` → after: `L22384-L22386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22384-L22386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22384-L22386) · [Before (L22553-L22555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22553-L22555)

```diff
-           gU.oe = !1, gU.FL = !0, gU.gL = !0, UU.Io.xe(gU), gU.metadata.VAU = () => {
-             if (gU.visibility !== AU && (AU = gU.visibility, WU.visibility = (0, Mu.s)(AU)), gU.Qo.x !== NU || gU.Qo.y !== dU) {
-               NU = gU.Qo.x, dU = gU.Qo.y, (0, fu.j)(nU, NU, dU);
+           Gs.jL = !1, Gs.QK = !0, Gs.nK = !0, ss.CE.xL(Gs), Gs.metadata.Uqs = () => {
+             if (Gs.visibility !== qs && (qs = Gs.visibility, Ks.visibility = (0, oj.r)(qs)), Gs.yE.x !== rs || Gs.yE.y !== Es) {
+               rs = Gs.yE.x, Es = Gs.yE.y, (0, Qj.j)(Xs, rs, Es);
```

#### 2983. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22558` → after: `L22389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22389) · [Before (L22558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22558)

```diff
-           }, gU.QG(!1), UU.Io.IAU = gU
+           }, Gs.dW(!1), ss.CE.iqs = Gs
```

#### 2984. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22562-L22563` → after: `L22393-L22394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22393-L22394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22393-L22394) · [Before (L22562-L22563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22562-L22563)

```diff
-             de: uU
-           } = UU.Io, FU = (0, SU.q)(UU.Io, "floating", (0, ZU.j)({
+             Dw: ds
+           } = ss.CE, xs = (0, Ts.q)(ss.CE, "floating", (0, ys.f)({
```

#### 2985. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22567` → after: `L22398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22398) · [Before (L22567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22567)

```diff
-             ...Bu.d,
+             ...lj.b,
```

#### 2986. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22572` → after: `L22403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22403) · [Before (L22572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22572)

```diff
-           FU.material = (0, EU.d)({
+           xs.material = (0, Ws.e)({
```

#### 2987. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22574` → after: `L22405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22405) · [Before (L22574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22574)

```diff
-             de: uU,
+             Dw: ds,
```

#### 2988. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22577-L22578` → after: `L22408-L22409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22408-L22409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22408-L22409) · [Before (L22577-L22578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22577-L22578)

```diff
-           }).mirror, FU.rotation.set(-Math.PI / 2, 0, 0), FU.FL = !0, FU.gL = !0, UU.Io.xe(FU), FU.oe = !1, FU.QG(!1), UU.Io.igU = FU
-         }(UU), bU.h.ao("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(pU), {
+           }).mirror, xs.rotation.set(-Math.PI / 2, 0, 0), xs.QK = !0, xs.nK = !0, ss.CE.xL(xs), xs.jL = !1, xs.dW(!1), ss.CE.ABs = xs
+         }(ss), is.k.EE("loadingScreenState", "loadingPage:loadingAssets"), await Promise.all(Ys), {
```

#### 2989. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22585` → after: `L22416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22416) · [Before (L22585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22585)

```diff
-       const aU = NU.t[uU];
+       const Bs = rs.p[ds];
```

#### 2990. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22587` → after: `L22418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22418) · [Before (L22587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22587)

```diff
-       const pU = NU.j[uU],
+       const Ys = rs.f[ds],
```

#### 2991. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22593` → after: `L22424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22424) · [Before (L22593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22593)

```diff
-         const tU = NU.j[CU];
+         const fs = rs.f[ps];
```

#### 2992. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22596` → after: `L22427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22427) · [Before (L22596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22596)

```diff
-           await (0, Ru.q)(`block ${CU}`);
+           await (0, Ij.t)(`block ${ps}`);
```

#### 2993. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22598` → after: `L22429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22429) · [Before (L22598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22598)

```diff
-           let NU = FU.JuU;
+           let rs = xs.kds;
```

#### 2994. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22604-L22605` → after: `L22435-L22436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22435-L22436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22435-L22436) · [Before (L22604-L22605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22604-L22605)

```diff
-             } = tU.meta, gU = (0, DU.q)(uU === YU.d.top, FU, null !== aU && void 0 !== aU ? aU : 1);
-             gU !== DU.l && (nU.has(gU.key) || nU.set(gU.key, (() => mU(UU.Io.vY(), pU, gU))), NU = nU.get(gU.key))
+             } = fs.meta, Gs = (0, jj.n)(ds === Ds.d.top, xs, null !== Bs && void 0 !== Bs ? Bs : 1);
+             Gs !== jj.j && (Xs.has(Gs.key) || Xs.set(Gs.key, (() => ts(ss.CE.x_(), Ys, Gs))), rs = Xs.get(Gs.key))
```

#### 2995. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22608-L22610` → after: `L22439-L22441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22439-L22441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22439-L22441) · [Before (L22608-L22610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22608-L22610)

```diff
-             uU !== oU && (dU.has(uU) || dU.set(uU, (() => HU(UU.Io.vY(), tU))), NU = dU.get(uU))
-           } else(0, Uu.B)(pU) ? NU = bu(uU, tU.meta.metaStr) : (0, qu.C)(pU) && (NU = yu(uU, tU.meta.rot, tU.meta.open));
-           UU.Co.o4(tU.id, {
+             ds !== Ns && (Es.has(ds) || Es.set(ds, (() => Ms(ss.CE.x_(), fs))), rs = Es.get(ds))
+           } else(0, dj.B)(Ys) ? rs = ij(ds, fs.meta.metaStr) : (0, Oj.K)(Ys) && (rs = cj(ds, fs.meta.rot, fs.meta.open));
+           ss.pE.Css(fs.id, {
```

#### 2996. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22612-L22613` → after: `L22443-L22444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22443-L22444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22443-L22444) · [Before (L22612-L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22612-L22613)

```diff
-             JuU: NU,
-             HJ: aU,
+             kds: rs,
+             lT: Bs,
```

#### 2997. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22615-L22621` → after: `L22446-L22452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22446-L22452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22446-L22452) · [Before (L22615-L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22615-L22621)

```diff
-             ke: tU.ke,
-             mx: null !== (KU = null !== (xU = tU.mx) && void 0 !== xU ? xU : FU.mx) && void 0 !== KU ? KU : null,
-             Be: null !== (LU = null !== (eU = tU.Be) && void 0 !== eU ? eU : FU.Be) && void 0 !== LU ? LU : null,
-             wx: null !== (bU = tU.wx) && void 0 !== bU ? bU : FU.wx,
-             bY: Iu(CU, null !== (qU = tU.model) && void 0 !== qU ? qU : pU.model),
-             iuU: () => nF(pU, tU)
-           }), (0, gU.A)(CU, tU.id, UU.Io.vY(), void 0)
+             uL: fs.uL,
+             AK: null !== (ws = null !== (Ls = fs.AK) && void 0 !== Ls ? Ls : xs.AK) && void 0 !== ws ? ws : null,
+             gL: null !== (Vs = null !== (Fs = fs.gL) && void 0 !== Fs ? Fs : xs.gL) && void 0 !== Vs ? Vs : null,
+             zK: null !== (is = fs.zK) && void 0 !== is ? is : xs.zK,
+             j_: zj(ps, null !== (Os = fs.model) && void 0 !== Os ? Os : Ys.model),
+             Uds: () => Xd(Ys, fs)
+           }), (0, Gs.C)(ps, fs.id, ss.CE.x_(), void 0)
```

#### 2998. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22633` → after: `L22464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22464) · [Before (L22633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22633)

```diff
-         alpha: Mu.r
+         alpha: oj.q
```

#### 2999. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22637` → after: `L22468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22468) · [Before (L22637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22637)

```diff
-         alpha: Mu.p,
+         alpha: oj.o,
```

#### 3000. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22639` → after: `L22470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22470) · [Before (L22639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22639)

```diff
-         depthFunction: ku.j.always,
+         depthFunction: aj.l.always,
```

#### 3001. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22645` → after: `L22476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22476) · [Before (L22645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22645)

```diff
-         Io: uU
+         CE: ds
```

#### 3002. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22647` → after: `L22478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22478) · [Before (L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22647)

```diff
-         de: FU
+         Dw: xs
```

#### 3003. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22649-L22651` → after: `L22480-L22482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22480-L22482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22480-L22482) · [Before (L22649-L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22649-L22651)

```diff
-         width: Mu.i,
-         height: Mu.i,
-         depth: Mu.i
+         width: oj.g,
+         height: oj.g,
+         depth: oj.g
```

#### 3004. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22653` → after: `L22484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22484) · [Before (L22653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22653)

```diff
-         ...Bu.d,
+         ...lj.b,
```

#### 3005. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22656-L22657` → after: `L22487-L22488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22487-L22488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22487-L22488) · [Before (L22656-L22657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22656-L22657)

```diff
-         transparencyMode: ku.p.alphaBlend,
-         alpha: Mu.j,
+         transparencyMode: aj.s.alphaBlend,
+         alpha: oj.i,
```

#### 3006. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22661` → after: `L22492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22492) · [Before (L22661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22661)

```diff
-       tU.material = (0, EU.d)({
+       fs.material = (0, Ws.e)({
```

#### 3007. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22663` → after: `L22494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22494) · [Before (L22663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22663)

```diff
-         de: FU,
+         Dw: xs,
```

#### 3008. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22667` → after: `L22498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22498) · [Before (L22667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22667)

```diff
-       const gU = (0, SU.q)(uU, "ezBridgeGhostOutline", (0, tu.g)((0, Mu.e)().map((UU => {
+       const Gs = (0, Ts.q)(ds, "ezBridgeGhostOutline", (0, Jj.e)((0, oj.c)().map((ss => {
```

#### 3009. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22675` → after: `L22506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22506) · [Before (L22675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22675)

```diff
-       return gU.oe = !1, gU.FL = !0, gU.gL = !0, gU.material = (0, EU.d)({
+       return Gs.jL = !1, Gs.QK = !0, Gs.nK = !0, Gs.material = (0, Ws.e)({
```

#### 3010. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22677` → after: `L22508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22508) · [Before (L22677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22677)

```diff
-         de: FU,
+         Dw: xs,
```

#### 3011. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22679` → after: `L22510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22510) · [Before (L22679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22679)

```diff
-       }).mirror, gU.parent = tU, uU.xe(gU), tU.oe = !1, tU.FL = !0, tU.gL = !0, uU.xe(tU), tU.QG(!1), tU
+       }).mirror, Gs.parent = fs, ds.xL(Gs), fs.jL = !1, fs.QK = !0, fs.nK = !0, ds.xL(fs), fs.dW(!1), fs
```

#### 3012. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22681` → after: `L22512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22512) · [Before (L22681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22681)

```diff
-     const Du = uF(hU.h),
+     const jd = xd(bs.k),
```

#### 3013. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22697-L22698` → after: `L22528-L22529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22528-L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22528-L22529) · [Before (L22697-L22698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22697-L22698)

```diff
-                 const pU = kU(`${uU.name}BlkMdl${tU<2?1:2}`);
-                 return pU.oe = !1, pU.rotation.set(...aU), pU.position.set(...gU), pU.bakeCurrentTransformIntoVertices(), pU.material = FU, pU
+                 const Ys = as(`${ds.name}BlkMdl${fs<2?1:2}`);
+                 return Ys.jL = !1, Ys.rotation.set(...Bs), Ys.position.set(...Gs), Ys.bakeCurrentTransformIntoVertices(), Ys.material = xs, Ys
```

#### 3014. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22700-L22701` → after: `L22531-L22532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22531-L22532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22531-L22532) · [Before (L22700-L22701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22700-L22701)

```diff
-               aU = (0, SU.n)(tU, !1, !1);
-             return aU.oe = !1, aU
+               Bs = (0, Ts.o)(fs, !1, !1);
+             return Bs.jL = !1, Bs
```

#### 3015. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22712` → after: `L22543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22543) · [Before (L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22712)

```diff
-             const FU = (0, GU.e)().getMetaInfo(uU).metaStr;
+             const xs = (0, Rs.d)().getMetaInfo(ds).metaStr;
```

#### 3016. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22719-L22720` → after: `L22550-L22551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22550-L22551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22550-L22551) · [Before (L22719-L22720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22719-L22720)

```diff
-             const FU = (0, GU.e)().getMetaInfo(uU);
-             UU.rotation.y = (0, DU.u)(FU.rot, FU.stairsCorner)
+             const xs = (0, Rs.d)().getMetaInfo(ds);
+             ss.rotation.y = (0, jj.r)(xs.rot, xs.stairsCorner)
```

#### 3017. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L22725` → after: `L22556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R22556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L22556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/98.js#L22556) · [Before (L22725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/98.js#L22725)

```diff
-             (0, jU.c)(UU);
+             (0, Zs.b)(ss);
```
