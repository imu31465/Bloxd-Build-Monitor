# Changed — Bundle Modifications Report (Part 073 / 073)

- **Updated at**: `2026-12-11T01:40 JST`
- **Part**: `73 / 73` (**124** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 072](part-072.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (usu52f.2792ba6c → u5xdw.1043d2f9 · continued)

- **File**: `bundles/bloxd.io/main.js` (2050 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1927. `bundles/bloxd.io/main.js` (Changed code · before: `L29799-L29800` → after: `L29097-L29107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29097-L29107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29097-L29107) · [Before (L29799-L29800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L29799-L29800)

```diff
-               function gs(...Gs) {
-                 return Gs[Ps[13]] = Ps[2], typeof ss[Gs[Ps[1]]] === Ps[17] ? ss[Gs[Ps[1]]] = ms(ws[Gs[Ps[1]]]) : ss[Gs[Ps[1]]]
+               function or(rr) {
+                 switch (((rr & Sr[48]) !== Sr[1]) * Sr[2] + (rr < Sr[1]) * Sr[20]) {
+                   case Sr[1]:
+                     return [rr % Sr[48], Math.trunc(rr / Sr[49])];
+                   case Sr[2]:
+                     return [rr % Sr[48] - Sr[48], Math.trunc(rr / Sr[49]) + Sr[2]];
+                   case Sr[20]:
+                     return [((rr + Sr[48]) % Sr[48] + Sr[48]) % Sr[48], Math.round(rr / Sr[49])];
+                   case Sr[15]:
+                     return [rr % Sr[48], Math.trunc(rr / Sr[49])]
+                 }
```

#### 1928. `bundles/bloxd.io/main.js` (Changed code · before: `L29802-L29983` → after: `L29109-L29134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29109-L29134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29109-L29134) · [Before (L29802-L29983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L29802-L29983)

```diff
- 
-               function rs(...Gs) {
-                 Cs(Gs[Ps[13]] = Ps[1], Gs[Ps[14]] = function(...Gs) {
-                   function us(...ss) {
-                     return ss[Ps[13]] = Ps[0], Ks(cs(bs(ss[Ps[1]]), bs(ss[Ps[2]])))
-                   }
- 
-                   function ns(...ss) {
-                     return ss[Ps[13]] = Ps[15],
-                       function(...ss) {
-                         var ws, Gs, us, ns;
-                         for (Cs(ss[Ps[13]] = Ps[0], ss[Ps[0]] = ss[Ps[2]].length, ss[Ps[15]] = Array()), ss[Ps[10]] = Array(Math.ceil(ss[Ps[1]].length / Ps[0])), ws = Ps[1]; ws < ss[Ps[10]].length; ws++) ss[Ps[10]][ws] = ss[Ps[1]].charCodeAt(ws * Ps[0]) << Ps[11] | ss[Ps[1]].char … [truncated]
-                         for (; ss[Ps[10]].length > Ps[1];) {
-                           for (Cs(ns = Array(), us = Ps[1]), ws = Ps[1]; ws < ss[Ps[10]].length; ws++) Cs(us = (us << Ps[61]) + ss[Ps[10]][ws], Gs = Math.floor(us / ss[Ps[0]]), us -= Gs * ss[Ps[0]]), (ns.length > Ps[1] || Gs > Ps[1]) && (ns[ns.length] = Gs);
-                           Cs(ss[Ps[15]][ss[Ps[15]].length] = us, ss[Ps[10]] = ns)
-                         }
- ... (166 more removed lines; see GitHub link above)
+               rr[Sr[12]] = Sr[1], Dr(rr[Sr[5]] = Wr([Sr[20], Sr[18]]), rr[Sr[2]] = Wr([Sr[2], Sr[20]]), rr[Sr[20]] = rr[Sr[5]] + rr[Sr[2]], rr[Sr[50]] = rr[Sr[20]] - rr[Sr[2]], rr[Sr[8]] = rr[Sr[50]] * Sr[20], rr[Sr[9]] = rr[Sr[8]] / Sr[20], console.log(or(rr[Sr[20]])), console.l … [truncated]
+             }(), Ur);
+             const zr = globalThis[Er(119)];
+             if (Dr(Vr = (...or) => (or[Sr[12]] = Sr[1], function(...or) {
+                 return or[Sr[12]] = Sr[2], typeof rr[or[Sr[1]]] === Sr[16] ? rr[or[Sr[1]]] = function(...rr) {
+                   for (Dr(rr[Sr[12]] = Sr[2], rr[Sr[51]] = 'xAHYW!dV6*8O>jaM+wJRZ.?ghE{KL29I#FUT5n4<,Q"/`}bP0kq)zlov&GDtr7m@N$]|es(3X1:_~fuBp;S%Cy^[c=i', rr[Sr[52]] = "" + (rr[Sr[1]] || ""), rr[Sr[14]] = rr[Sr[52]].length, rr[-Sr[55]] = [], rr[Sr[8]] = Sr[1], rr[Sr[54]] = Sr[1],  … [truncated]
+                     if (rr[Sr[32]] = rr[Sr[51]].indexOf(rr[Sr[52]][rr[-Sr[53]]]), rr[Sr[32]] !== -Sr[2])
+                       if (rr[Sr[7]] < Sr[1]) rr[Sr[7]] = rr[Sr[32]];
+                       else {
+                         Dr(rr[Sr[7]] += rr[Sr[32]] * Sr[34], rr[Sr[8]] |= rr[Sr[7]] << rr[Sr[54]], rr[Sr[54]] += (rr[Sr[7]] & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
+                         do {
+                           Dr(rr[-Sr[55]].push(rr[Sr[8]] & Sr[11]), rr[Sr[8]] >>= Sr[3], rr[Sr[54]] -= Sr[3])
+                         } while (rr[Sr[54]] > Sr[24]);
+                         rr[Sr[7]] = -Sr[2]
+                       } return rr[Sr[7]] > -Sr[2] && rr[-Sr[55]].push((rr[Sr[8]] | rr[Sr[7]] << rr[Sr[54]]) & Sr[11]), Br(rr[-Sr[55]])
+                 }(Wr[or[Sr[1]]]) : rr[or[Sr[1]]]
+ ... (10 more added lines; see GitHub link above)
```

#### 1929. `bundles/bloxd.io/main.js` (Changed code · before: `L29985` → after: `L29136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29136) · [Before (L29985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L29985)

```diff
-                           Cs(ss[Ps[25]] += ss[Ps[6]] * Ps[31], ss[Ps[8]] |= ss[Ps[25]] << ss[Ps[9]], ss[Ps[9]] += (ss[Ps[25]] & Ps[33]) > Ps[34] ? Ps[35] : Ps[36]);
+                           Dr(Zr += Rr * Sr[34], xr |= Zr << Vr, Vr += (Zr & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
```

#### 1930. `bundles/bloxd.io/main.js` (Changed code · before: `L29987-L29990` → after: `L29138-L29143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29138-L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29138-L29143) · [Before (L29987-L29990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L29987-L29990)

```diff
-                             Cs(ss[Ps[85]].push(ss[Ps[8]] & Ps[12]), ss[Ps[8]] >>= Ps[11], ss[Ps[9]] -= Ps[11])
-                           } while (ss[Ps[9]] > Ps[25]);
-                           ss[Ps[25]] = -Ps[2]
-                         } return ss[Ps[25]] > -Ps[2] && ss[Ps[85]].push((ss[Ps[8]] | ss[Ps[25]] << ss[Ps[9]]) & Ps[12]), qs(ss[Ps[85]])
+                             Dr(mr.push(xr & Sr[11]), xr >>= Sr[3], Vr -= Sr[3])
+                           } while (Vr > Sr[24]);
+                           Zr = -Sr[2]
+                         }
+                     }
+                     return Zr > -Sr[2] && mr.push((xr | Zr << Vr) & Sr[11]), Br(mr)
```

#### 1931. `bundles/bloxd.io/main.js` (Changed code · before: `L29992` → after: `L29145-L29146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29145-L29146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29145-L29146) · [Before (L29992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L29992)

```diff
-                 }(105) + "O" in Qs && (module.exports = async (Gs = (...Gs) => {
+                 }
+                 or(121) in Nr && function() {
```

#### 1932. `bundles/bloxd.io/main.js` (Changed code · before: `L29994-L29996` → after: `L29148-L29150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29148-L29150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29148-L29150) · [Before (L29994-L29996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L29994-L29996)

```diff
-                     for (Cs(ss[Ps[13]] = Ps[2], ss[Ps[2]] = '+FSiKaEhnqx;[)bkp7Mlt9j0/2QVuo=w_d{D5T%vy|CH3#4(eY~^:8sWN*r]>m!f,@I1JzcRPU`$G6"ZB}gL.<A?XO&', ss[Ps[14]] = "" + (ss[Ps[1]] || ""), ss[Ps[4]] = ss[Ps[14]].length, ss[-Ps[35]] = [], ss[Ps[50]] = Ps[1], ss[-Ps[87]] = Ps[1] … [truncated]
-                       if (ss[Ps[86]] = ss[Ps[2]].indexOf(ss[Ps[14]][ss[Ps[47]]]), ss[Ps[86]] !== -Ps[2])
-                         if (ss[Ps[25]] < Ps[1]) ss[Ps[25]] = ss[Ps[86]];
+                     for (Dr(rr[Sr[12]] = Sr[2], rr[Sr[21]] = '7pQZ[CmV8j^1BYg]a!dznxuD*=LMt$5Nyb%Uh)2/oT{G}v?w(4"_FP6|,3;EOi~KklH0<:+`cXqAW.eS&IJ@9rsf#R>', rr[Sr[20]] = "" + (rr[Sr[1]] || ""), rr[Sr[58]] = rr[Sr[20]].length, rr[Sr[60]] = [], rr[-Sr[52]] = Sr[1], rr[Sr[22]] = Sr[1 … [truncated]
+                       if (rr[Sr[6]] = rr[Sr[21]].indexOf(rr[Sr[20]][rr[-Sr[57]]]), rr[Sr[6]] !== -Sr[2])
+                         if (rr[-Sr[59]] < Sr[1]) rr[-Sr[59]] = rr[Sr[6]];
```

#### 1933. `bundles/bloxd.io/main.js` (Changed code · before: `L29998` → after: `L29152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29152) · [Before (L29998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L29998)

```diff
-                           Cs(ss[Ps[25]] += ss[Ps[86]] * Ps[31], ss[Ps[50]] |= ss[Ps[25]] << ss[-Ps[87]], ss[-Ps[87]] += (ss[Ps[25]] & Ps[33]) > Ps[34] ? Ps[35] : Ps[36]);
+                           Dr(rr[-Sr[59]] += rr[Sr[6]] * Sr[34], rr[-Sr[52]] |= rr[-Sr[59]] << rr[Sr[22]], rr[Sr[22]] += (rr[-Sr[59]] & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
```

#### 1934. `bundles/bloxd.io/main.js` (Changed code · before: `L30000-L30003` → after: `L29154-L29157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29154-L29157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29154-L29157) · [Before (L30000-L30003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30000-L30003)

```diff
-                             Cs(ss[-Ps[35]].push(ss[Ps[50]] & Ps[12]), ss[Ps[50]] >>= Ps[11], ss[-Ps[87]] -= Ps[11])
-                           } while (ss[-Ps[87]] > Ps[25]);
-                           ss[Ps[25]] = -Ps[2]
-                         } return ss[Ps[25]] > -Ps[2] && ss[-Ps[35]].push((ss[Ps[50]] | ss[Ps[25]] << ss[-Ps[87]]) & Ps[12]), qs(ss[-Ps[35]])
+                             Dr(rr[Sr[60]].push(rr[-Sr[52]] & Sr[11]), rr[-Sr[52]] >>= Sr[3], rr[Sr[22]] -= Sr[3])
+                           } while (rr[Sr[22]] > Sr[24]);
+                           rr[-Sr[59]] = -Sr[2]
+                         } return rr[-Sr[59]] > -Sr[2] && rr[Sr[60]].push((rr[-Sr[52]] | rr[-Sr[59]] << rr[Sr[22]]) & Sr[11]), Br(rr[Sr[60]])
```

#### 1935. `bundles/bloxd.io/main.js` (Changed code · before: `L30007-L30025` → after: `L29161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29161) · [Before (L30007-L30025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30007-L30025)

```diff
-                     return typeof ss[Gs] === Ps[17] ? ss[Gs] = us(ws[Gs]) : ss[Gs]
-                   }
-                   throw Gs[Ps[13]] = Ps[1], new Error(ns(106))
-                 }) => {
-                   function us(...ss) {
-                     for (Cs(ss[Ps[13]] = Ps[2], ss[Ps[2]] = '<y";#/x>`+*{8=LCUm(E9^HJ:5?4hfar7W6$OcI@b,Mge1_BADYTl!kFSG3wKs&oZ%q}vNQ)0dVniX~Rj2|u]t.zPp[', ss[Ps[0]] = "" + (ss[Ps[1]] || ""), ss[Ps[88]] = ss[Ps[0]].length, ss[Ps[10]] = [], ss[Ps[50]] = Ps[1], ss[Ps[32]] = Ps[1], s … [truncated]
-                       if (ss[-Ps[89]] = ss[Ps[2]].indexOf(ss[Ps[0]][ss[Ps[11]]]), ss[-Ps[89]] !== -Ps[2])
-                         if (ss[Ps[25]] < Ps[1]) ss[Ps[25]] = ss[-Ps[89]];
-                         else {
-                           Cs(ss[Ps[25]] += ss[-Ps[89]] * Ps[31], ss[Ps[50]] |= ss[Ps[25]] << ss[Ps[32]], ss[Ps[32]] += (ss[Ps[25]] & Ps[33]) > Ps[34] ? Ps[35] : Ps[36]);
-                           do {
-                             Cs(ss[Ps[10]].push(ss[Ps[50]] & Ps[12]), ss[Ps[50]] >>= Ps[11], ss[Ps[32]] -= Ps[11])
-                           } while (ss[Ps[32]] > Ps[25]);
-                           ss[Ps[25]] = -Ps[2]
-                         } return ss[Ps[25]] > -Ps[2] && ss[Ps[10]].push((ss[Ps[50]] | ss[Ps[25]] << ss[Ps[32]]) & Ps[12]), qs(ss[Ps[10]])
-                   }
- ... (3 more removed lines; see GitHub link above)
+                     return typeof rr[or] === Sr[16] ? rr[or] = mr(Wr[or]) : rr[or]
```

#### 1936. `bundles/bloxd.io/main.js` (Changed code · before: `L30027-L30043` → after: `L29163-L29190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29163-L29190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29163-L29190) · [Before (L30027-L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30027-L30043)

```diff
-                   const cs = new Set(process.argv.slice(Ps[0]));
-                   if (!cs.has(ns(107))) {
-                     if (cs.size !== Ps[2]) return Ps[90];
-                     if (!cs.has("-v")) return Ps[90]
-                   }
-                   return await (async (us, ns) => {
-                     function cs(...ss) {
-                       for (Cs(ss[Ps[13]] = Ps[2], ss[Ps[5]] = 'Hbuv:W1z<{7DaM[3`$UghVr|qSe~yFxR,#JLj8nc}6w&/s%NoIZ4];Y!>*^fXP"K?(_t)Cdm@2TBEAQ.Ol+k05pGi=9', ss[Ps[14]] = "" + (ss[Ps[1]] || ""), ss[Ps[91]] = ss[Ps[14]].length, ss[Ps[52]] = [], ss[Ps[8]] = Ps[1], ss[-Ps[94]] = Ps[1 … [truncated]
-                         if (ss[Ps[92]] = ss[Ps[5]].indexOf(ss[Ps[14]][ss[-Ps[26]]]), ss[Ps[92]] !== -Ps[2])
-                           if (ss[-Ps[93]] < Ps[1]) ss[-Ps[93]] = ss[Ps[92]];
-                           else {
-                             Cs(ss[-Ps[93]] += ss[Ps[92]] * Ps[31], ss[Ps[8]] |= ss[-Ps[93]] << ss[-Ps[94]], ss[-Ps[94]] += (ss[-Ps[93]] & Ps[33]) > Ps[34] ? Ps[35] : Ps[36]);
-                             do {
-                               Cs(ss[Ps[52]].push(ss[Ps[8]] & Ps[12]), ss[Ps[8]] >>= Ps[11], ss[-Ps[94]] -= Ps[11])
-                             } while (ss[-Ps[94]] > Ps[25]);
-                             ss[-Ps[93]] = -Ps[2]
- ... (1 more removed lines; see GitHub link above)
+                   const Vr = require("path"),
+                     {
+                       version: Zr
+                     } = require("../../package"),
+                     {
+                       version: dr
+                     } = require("@redacted/enterprise-plugin/package"),
+                     {
+                       version: Rr
+                     } = require("@redacted/components/package"),
+                     {
+                       sdkVersion: gr
+                     } = require("@redacted/enterprise-plugin");
+                   require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), Vr.resolve(__dirname, or(122) + xr(123) + "js")
+                 }(), Ur === Sr[61] && (Ur = "v3")
+               }), Sr[77]) {
+ ... (12 more added lines; see GitHub link above)
```

#### 1937. `bundles/bloxd.io/main.js` (Changed code · before: `L30046-L30047` → after: `L29196-L29224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29196-L29224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29196-L29224) · [Before (L30046-L30047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30046-L30047)

```diff
-                     function Es(...Gs) {
-                       return Gs[Ps[13]] = Ps[2], typeof ss[Gs[Ps[1]]] === Ps[17] ? ss[Gs[Ps[1]]] = cs(ws[Gs[Ps[1]]]) : ss[Gs[Ps[1]]]
+               function Kr(...or) {
+                 return or[Sr[12]] = Sr[2], typeof rr[or[Sr[1]]] === Sr[16] ? rr[or[Sr[1]]] = pr(Wr[or[Sr[1]]]) : rr[or[Sr[1]]]
+               }
+               let Lr = window[Kr(Sr[62])];
+               Object[Kr(Sr[78]) + Kr(Sr[79]) + Sr[80]](window, Kr(Sr[62]), {
+                 [Kr(Sr[51])]: () => (function(...or) {
+                   return or[Sr[12]] = Sr[2], typeof rr[or[Sr[1]]] === Sr[16] ? rr[or[Sr[1]]] = function(...rr) {
+                     for (Dr(rr[Sr[12]] = Sr[2], rr[Sr[64]] = 'LBeUsA9.7S1HNfFzp`Iq083rvR*$!/yWc<=TiD~,gtP):;xQVOZn}&|lGYkCjm5haK?d64X]MbuEJ+>@%"_{[o#^w(2', rr[Sr[0]] = "" + (rr[Sr[1]] || ""), rr[Sr[14]] = rr[Sr[0]].length, rr[-Sr[67]] = [], rr[Sr[44]] = Sr[1], rr[Sr[22]] = Sr[1], … [truncated]
+                       if (rr[-Sr[65]] = rr[Sr[64]].indexOf(rr[Sr[0]][rr[-Sr[63]]]), rr[-Sr[65]] !== -Sr[2])
+                         if (rr[-Sr[66]] < Sr[1]) rr[-Sr[66]] = rr[-Sr[65]];
+                         else {
+                           Dr(rr[-Sr[66]] += rr[-Sr[65]] * Sr[34], rr[Sr[44]] |= rr[-Sr[66]] << rr[Sr[22]], rr[Sr[22]] += (rr[-Sr[66]] & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
+                           do {
+                             Dr(rr[-Sr[67]].push(rr[Sr[44]] & Sr[11]), rr[Sr[44]] >>= Sr[3], rr[Sr[22]] -= Sr[3])
+                           } while (rr[Sr[22]] > Sr[24]);
+                           rr[-Sr[66]] = -Sr[2]
+ ... (13 more added lines; see GitHub link above)
```

#### 1938. `bundles/bloxd.io/main.js` (Changed code · before: `L30049-L30061` → after: `L29226-L29250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29226-L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29226-L29250) · [Before (L30049-L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30049-L30061)

```diff
-                     return ns === await Gs() ? Es(110) + "l)" : ""
-                   })(), Ps[95]
-                 }), Ds),
-                 [gs(Ps[16])]: (...Gs) => {
-                   if (Gs[Ps[13]] = Ps[2], gs(112) in Qs && function(...ss) {
-                       Cs(ss[Ps[13]] = Ps[1], ss[Ps[19]] = function(...ss) {
-                         if (Cs(ss[Ps[13]] = Ps[2], ss[Ps[2]] = ss[Ps[1]].length), ss[Ps[2]] < Ps[0]) return Ps[1];
-                         if (Cs(ss[Ps[0]] = Math.max(...ss[Ps[1]]), ss[Ps[4]] = Math.min(...ss[Ps[1]])), ss[Ps[0]] === ss[Ps[4]]) return Ps[1];
-                         for (Cs(ss[-Ps[96]] = Array(ss[Ps[2]] - Ps[2]).fill(Number.MAX_SAFE_INTEGER), ss[Ps[8]] = Array(ss[Ps[2]] - Ps[2]).fill(Number.MIN_SAFE_INTEGER), ss[Ps[32]] = Math.ceil((ss[Ps[0]] - ss[Ps[4]]) / (ss[Ps[2]] - Ps[2])), ss[Ps[25]] = Ps[1]), ss[-Ps[92]] = Ps[1 … [truncated]
-                         for (Cs(ss[Ps[29]] = Number.MIN_SAFE_INTEGER, ss[-Ps[6]] = ss[Ps[4]]), ss[Ps[97]] = Ps[1]; ss[Ps[97]] < ss[Ps[2]] - Ps[2]; ss[Ps[97]]++) ss[-Ps[96]][ss[Ps[97]]] === Number.MAX_SAFE_INTEGER && ss[Ps[8]][ss[Ps[97]]] === Number.MIN_SAFE_INTEGER || Cs(ss[Ps[29 … [truncated]
-                         return ss[Ps[29]] = Math.max(ss[Ps[29]], ss[Ps[0]] - ss[-Ps[6]]), ss[Ps[29]]
-                       }, console.log(ss[Ps[19]]))
-                     }(), Ms === Ps[46]) {
+                     return rr[-Sr[71]]
+                   }, console.log(rr[Sr[5]]))
+                 }(), Lr),
+                 [Kr(Sr[85])]: (...or) => {
+                   if (or[Sr[12]] = Sr[2], function(...or) {
+                       return or[Sr[12]] = Sr[2], typeof rr[or[Sr[1]]] === Sr[16] ? rr[or[Sr[1]]] = function(...rr) {
+                         for (Dr(rr[Sr[12]] = Sr[2], rr[Sr[5]] = '5CrnTL;~K1)vAgFVtk|#S<!p3xIZDJh{6WP:i4[$EROm]wN(^0Q+8uGYXHsj_BM@&q=2>,"7U`9z/.o*y%ldf}bcea?', rr[-Sr[72]] = "" + (rr[Sr[1]] || ""), rr[-Sr[73]] = rr[-Sr[72]].length, rr[Sr[10]] = [], rr[Sr[8]] = Sr[1], rr[Sr[22]] =  … [truncated]
+                           if (rr[Sr[6]] = rr[Sr[5]].indexOf(rr[-Sr[72]][rr[Sr[74]]]), rr[Sr[6]] !== -Sr[2])
+                             if (rr[Sr[7]] < Sr[1]) rr[Sr[7]] = rr[Sr[6]];
+                             else {
+                               Dr(rr[Sr[7]] += rr[Sr[6]] * Sr[34], rr[Sr[8]] |= rr[Sr[7]] << rr[Sr[22]], rr[Sr[22]] += (rr[Sr[7]] & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
+                               do {
+                                 Dr(rr[Sr[10]].push(rr[Sr[8]] & Sr[11]), rr[Sr[8]] >>= Sr[3], rr[Sr[22]] -= Sr[3])
+                               } while (rr[Sr[22]] > Sr[24]);
+                               rr[Sr[7]] = -Sr[2]
+                             } return rr[Sr[7]] > -Sr[2] && rr[Sr[10]].push((rr[Sr[8]] | rr[Sr[7]] << rr[Sr[22]]) & Sr[11]), Br(rr[Sr[10]])
+ ... (9 more added lines; see GitHub link above)
```

#### 1939. `bundles/bloxd.io/main.js` (Changed code · before: `L30063-L30065` → after: `L29252-L29254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29252-L29254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29252-L29254) · [Before (L30063-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30063-L30065)

```diff
-                       for (Cs(ss[Ps[13]] = Ps[2], ss[Ps[2]] = ':cNK.](wR~v%JdfsT!@Wn5z<O1`L*joZtmC_Bxr&|q)Qbe[YyUuPi$El{#a/M,?9DAp6h+X"S720G^3=48VH>}IkF;g', ss[Ps[14]] = "" + (ss[Ps[1]] || ""), ss[Ps[15]] = ss[Ps[14]].length, ss[-Ps[100]] = [], ss[Ps[50]] = Ps[1], ss[-Ps[99]] = P … [truncated]
-                         if (ss[Ps[98]] = ss[Ps[2]].indexOf(ss[Ps[14]][ss[Ps[20]]]), ss[Ps[98]] !== -Ps[2])
-                           if (ss[Ps[25]] < Ps[1]) ss[Ps[25]] = ss[Ps[98]];
+                       for (Dr(rr[Sr[12]] = Sr[2], rr[Sr[5]] = 'hdYLAtOPcqkrfgBpEUDSNlmGRFWjVsJanXTMCIo(H8Z17/!e4`iK$~Q{?w0>[3&%}_95)6|"<*yzu2+;^@#=.v,]x:b', rr[Sr[0]] = "" + (rr[Sr[1]] || ""), rr[Sr[14]] = rr[Sr[0]].length, rr[Sr[18]] = [], rr[Sr[8]] = Sr[1], rr[Sr[9]] = Sr[1], r … [truncated]
+                         if (rr[Sr[6]] = rr[Sr[5]].indexOf(rr[Sr[0]][rr[Sr[3]]]), rr[Sr[6]] !== -Sr[2])
+                           if (rr[Sr[7]] < Sr[1]) rr[Sr[7]] = rr[Sr[6]];
```

#### 1940. `bundles/bloxd.io/main.js` (Changed code · before: `L30067` → after: `L29256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29256) · [Before (L30067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30067)

```diff
-                             Cs(ss[Ps[25]] += ss[Ps[98]] * Ps[31], ss[Ps[50]] |= ss[Ps[25]] << ss[-Ps[99]], ss[-Ps[99]] += (ss[Ps[25]] & Ps[33]) > Ps[34] ? Ps[35] : Ps[36]);
+                             Dr(rr[Sr[7]] += rr[Sr[6]] * Sr[34], rr[Sr[8]] |= rr[Sr[7]] << rr[Sr[9]], rr[Sr[9]] += (rr[Sr[7]] & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
```

#### 1941. `bundles/bloxd.io/main.js` (Changed code · before: `L30069-L30072` → after: `L29258-L29261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29258-L29261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29258-L29261) · [Before (L30069-L30072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30069-L30072)

```diff
-                               Cs(ss[-Ps[100]].push(ss[Ps[50]] & Ps[12]), ss[Ps[50]] >>= Ps[11], ss[-Ps[99]] -= Ps[11])
-                             } while (ss[-Ps[99]] > Ps[25]);
-                             ss[Ps[25]] = -Ps[2]
-                           } return ss[Ps[25]] > -Ps[2] && ss[-Ps[100]].push((ss[Ps[50]] | ss[Ps[25]] << ss[-Ps[99]]) & Ps[12]), qs(ss[-Ps[100]])
+                               Dr(rr[Sr[18]].push(rr[Sr[8]] & Sr[11]), rr[Sr[8]] >>= Sr[3], rr[Sr[9]] -= Sr[3])
+                             } while (rr[Sr[9]] > Sr[24]);
+                             rr[Sr[7]] = -Sr[2]
+                           } return rr[Sr[7]] > -Sr[2] && rr[Sr[18]].push((rr[Sr[8]] | rr[Sr[7]] << rr[Sr[9]]) & Sr[11]), Br(rr[Sr[18]])
```

#### 1942. `bundles/bloxd.io/main.js` (Changed code · before: `L30076` → after: `L29265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29265) · [Before (L30076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30076)

```diff
-                       return Gs[Ps[13]] = Ps[2], typeof ss[Gs[Ps[1]]] === Ps[17] ? ss[Gs[Ps[1]]] = us(ws[Gs[Ps[1]]]) : ss[Gs[Ps[1]]]
+                       return or[Sr[12]] = Sr[2], typeof rr[or[Sr[1]]] === Sr[16] ? rr[or[Sr[1]]] = mr(Wr[or[Sr[1]]]) : rr[or[Sr[1]]]
```

#### 1943. `bundles/bloxd.io/main.js` (Changed code · before: `L30080` → after: `L29269-L29273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29269-L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29269-L29273) · [Before (L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30080)

```diff
-                       ss[Ps[13]] = Ps[1]
+                       function Wr() {}
+                       rr[Sr[12]] = Sr[1], Dr(rr[Sr[0]] = function(...rr) {
+                         for (Dr(rr[Sr[12]] = Sr[20], rr[Sr[20]] = Sr[1], rr[Sr[0]] = Sr[1], rr[Sr[14]] = new Wr(Sr[1]), rr[-Sr[25]] = rr[Sr[14]], rr[Sr[22]] = rr[Sr[1]], rr[Sr[75]] = rr[Sr[2]]); rr[Sr[22]] !== Sr[56] || rr[Sr[75]] !== Sr[56];) Dr(rr[Sr[0]] = (rr[Sr[22]] ? rr[Sr[2 … [truncated]
+                         return rr[Sr[20]] && (rr[-Sr[25]].next = new Wr(rr[Sr[20]])), rr[Sr[14]].next
+                       }, console.log(rr[Sr[0]]))
```

#### 1944. `bundles/bloxd.io/main.js` (Changed code · before: `L30082` → after: `L29275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29275) · [Before (L30082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30082)

```diff
-                     ns(113) + "r" in Qs && cs(), Ms = "v6"
+                     xr(Sr[52]) in Nr && Vr(), Ur = "v6"
```

#### 1945. `bundles/bloxd.io/main.js` (Changed code · before: `L30086` → after: `L29279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29279) · [Before (L30086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30086)

```diff
-                 [gs(Ps[66]) + gs(Ps[69])]: Ps[95]
+                 [Kr(Sr[90]) + Kr(Sr[28])]: Sr[77]
```

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L30088-L30092` → after: `L29281-L29304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29281-L29304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29281-L29304) · [Before (L30088-L30092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30088-L30092)

```diff
-               let ys = window[gs(Ps[104])];
-               Object[gs(Ps[102]) + gs(Ps[54]) + Ps[103]](window, gs(Ps[104]), {
-                 [gs(Ps[105])]: () => ys,
-                 [gs(Ps[16])]: (...ss) => {
-                   if (ss[Ps[13]] = Ps[2], Ms === Ps[46]) {
+               let lr = window[Kr(Sr[57])];
+               Object[Kr(Sr[78]) + Kr(Sr[79]) + Sr[80]](window, Kr(Sr[57]), {
+                 [Kr(Sr[51])]: (...or) => (or[Sr[12]] = Sr[1], function(...or) {
+                   return or[Sr[12]] = Sr[2], typeof rr[or[Sr[1]]] === Sr[16] ? rr[or[Sr[1]]] = function(rr) {
+                     var Wr, or, mr, xr, Vr, Zr, dr;
+                     for (Dr(Wr = "" + (rr || ""), or = Wr.length, mr = [], xr = Sr[1], Vr = Sr[1], Zr = -Sr[2]), dr = Sr[1]; dr < or; dr++) {
+                       var Rr = '5wfFuBg+lE`Nei1%),}ojOnasZvV&t2TH~JqU6{|9<_]AKk^?#DQ/;yXzR0P8*[I=3Y!Cx4c@d>($Wp:7G.S"hbrmLM'.indexOf(Wr[dr]);
+                       if (Rr !== -Sr[2])
+                         if (Zr < Sr[1]) Zr = Rr;
+                         else {
+                           Dr(Zr += Rr * Sr[34], xr |= Zr << Vr, Vr += (Zr & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
+                           do {
+                             Dr(mr.push(xr & Sr[11]), xr >>= Sr[3], Vr -= Sr[3])
+                           } while (Vr > Sr[24]);
+                           Zr = -Sr[2]
+                         }
+ ... (8 more added lines; see GitHub link above)
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L30094-L30105` → after: `L29306-L29319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29306-L29319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29306-L29319) · [Before (L30094-L30105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30094-L30105)

```diff
-                       Cs(ss[Ps[13]] = Ps[1], ss[Ps[5]] = function(...ws) {
-                         return ws[Ps[13]] = Ps[0], ss[Ps[14]]({}, ws[Ps[1]], ws[Ps[2]])
-                       }, ss[Ps[14]] = function(...ws) {
-                         if (Cs(ws[Ps[13]] = Ps[15], ws[Ps[15]] = {}), ws[Ps[1]][ws[Ps[2]] + ws[Ps[0]]] !== Ps[18]) return ws[Ps[1]][ws[Ps[2]] + ws[Ps[0]]];
-                         if (ws[Ps[2]] === ws[Ps[0]]) return Ps[95];
-                         for (ws[Ps[10]] = Ps[1]; ws[Ps[10]] < ws[Ps[2]].length; ws[Ps[10]]++) ws[Ps[15]][ws[Ps[2]][ws[Ps[10]]]] === Ps[18] && (ws[Ps[15]][ws[Ps[2]][ws[Ps[10]]]] = Ps[1]), ws[Ps[15]][ws[Ps[0]][ws[Ps[10]]]] === Ps[18] && (ws[Ps[15]][ws[Ps[0]][ws[Ps[10]]]] = Ps[1]),  … [truncated]
-                         for (ws[Ps[4]] in ws[Ps[15]])
-                           if (ws[Ps[15]][ws[Ps[4]]] !== Ps[1]) return ws[Ps[1]][ws[Ps[2]] + ws[Ps[0]]] = Ps[90], Ps[90];
-                         for (ws[Ps[31]] = Ps[2]; ws[Ps[31]] < ws[Ps[2]].length; ws[Ps[31]]++)
-                           if (ss[Ps[14]](ws[Ps[1]], ws[Ps[2]].substr(Ps[1], ws[Ps[31]]), ws[Ps[0]].substr(Ps[1], ws[Ps[31]])) && ss[Ps[14]](ws[Ps[1]], ws[Ps[2]].substr(ws[Ps[31]]), ws[Ps[0]].substr(ws[Ps[31]])) || ss[Ps[14]](ws[Ps[1]], ws[Ps[2]].substr(Ps[1], ws[Ps[31]]), ws[Ps[0 … [truncated]
-                         return ws[Ps[1]][ws[Ps[2]] + ws[Ps[0]]] = Ps[90], Ps[90]
-                       }, console.log(ss[Ps[5]]))
+                       for (Dr(rr[Sr[12]] = Sr[2], rr[Sr[5]] = '2x5yWOQ]#)deZ96uMv|ptAq}*">4?/G&K!BXznFH.+NaJ^1%r<swjC83`~DS[Yhk=,7goLPfl({I:Ri;E_Tbc$@UV0m', rr[Sr[0]] = "" + (rr[Sr[1]] || ""), rr[Sr[14]] = rr[Sr[0]].length, rr[Sr[87]] = [], rr[Sr[8]] = Sr[1], rr[Sr[22]] = Sr[1],  … [truncated]
+                         if (rr[Sr[86]] = rr[Sr[5]].indexOf(rr[Sr[0]][rr[Sr[74]]]), rr[Sr[86]] !== -Sr[2])
+                           if (rr[Sr[7]] < Sr[1]) rr[Sr[7]] = rr[Sr[86]];
+                           else {
+                             Dr(rr[Sr[7]] += rr[Sr[86]] * Sr[34], rr[Sr[8]] |= rr[Sr[7]] << rr[Sr[22]], rr[Sr[22]] += (rr[Sr[7]] & Sr[36]) > Sr[37] ? Sr[38] : Sr[39]);
+                             do {
+                               Dr(rr[Sr[87]].push(rr[Sr[8]] & Sr[11]), rr[Sr[8]] >>= Sr[3], rr[Sr[22]] -= Sr[3])
+                             } while (rr[Sr[22]] > Sr[24]);
+                             rr[Sr[7]] = -Sr[2]
+                           } return rr[Sr[7]] > -Sr[2] && rr[Sr[87]].push((rr[Sr[8]] | rr[Sr[7]] << rr[Sr[22]]) & Sr[11]), Br(rr[Sr[87]])
+                     }
+ 
+                     function xr(or) {
+                       return typeof rr[or] === Sr[16] ? rr[or] = mr(Wr[or]) : rr[or]
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L30107` → after: `L29321-L29331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29321-L29331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29321-L29331) · [Before (L30107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30107)

```diff
-                     gs(Ps[96]) in Qs && ws(), Ms = "v5"
+ 
+                     function Vr(...rr) {
+                       Dr(rr[Sr[12]] = Sr[1], rr[Sr[0]] = function(...rr) {
+                         if (Dr(rr[Sr[12]] = Sr[2], rr[Sr[5]] = rr[Sr[1]].length), rr[Sr[5]] < Sr[20]) return Sr[1];
+                         if (Dr(rr[Sr[20]] = Math.max(...rr[Sr[1]]), rr[Sr[15]] = Math.min(...rr[Sr[1]])), rr[Sr[20]] === rr[Sr[15]]) return Sr[1];
+                         for (Dr(rr[Sr[18]] = Array(rr[Sr[5]] - Sr[2]).fill(Number.MAX_SAFE_INTEGER), rr[-Sr[88]] = Array(rr[Sr[5]] - Sr[2]).fill(Number.MIN_SAFE_INTEGER), rr[Sr[9]] = Math.ceil((rr[Sr[20]] - rr[Sr[15]]) / (rr[Sr[5]] - Sr[2])), rr[Sr[7]] = Sr[1]), rr[Sr[3]] = Sr[1] … [truncated]
+                         for (Dr(rr[Sr[32]] = Number.MIN_SAFE_INTEGER, rr[Sr[76]] = rr[Sr[15]]), rr[Sr[89]] = Sr[1]; rr[Sr[89]] < rr[Sr[5]] - Sr[2]; rr[Sr[89]]++) rr[Sr[18]][rr[Sr[89]]] === Number.MAX_SAFE_INTEGER && rr[-Sr[88]][rr[Sr[89]]] === Number.MIN_SAFE_INTEGER || Dr(rr[Sr[ … [truncated]
+                         return rr[Sr[32]] = Math.max(rr[Sr[32]], rr[Sr[20]] - rr[Sr[76]]), rr[Sr[32]]
+                       }, console.log(rr[Sr[0]]))
+                     }
+                     xr(138) in Nr && Vr(), Ur = "v5"
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L30111` → after: `L29335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29335) · [Before (L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30111)

```diff
-                 [gs(Ps[66]) + gs(Ps[69])]: Ps[95]
+                 [Kr(Sr[90]) + Kr(Sr[28])]: Sr[77]
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L30119` → after: `L29343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29343) · [Before (L30119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30119)

```diff
-         }, , , , , , , (ss, ws, Gs) => {
+         }, , , , (rr, Wr, or) => {
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L30121-L30123` → after: `L29345-L29347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29345-L29347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29345-L29347) · [Before (L30121-L30123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30121-L30123)

```diff
-             d: () => cs,
-             g: () => Es,
-             k: () => Ks
+             c: () => Vr,
+             e: () => Zr,
+             g: () => dr
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L30125-L30126` → after: `L29349-L29350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29349-L29350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29349-L29350) · [Before (L30125-L30126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30125-L30126)

```diff
-           var us = Gs(1454),
-             ns = Gs(100);
+           var mr = or(1398),
+             xr = or(103);
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L30134` → after: `L29358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29358) · [Before (L30134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30134)

```diff
-             return null !== Gs ? Gs : Object.values(ws).includes(ss) ? ss : (0, us.c)(ss, !ns.featureFlags.canSeeRealPlayerNames)
+             return null !== or ? or : Object.values(Wr).includes(rr) ? rr : (0, mr.d)(rr, !xr.featureFlags.canSeeRealPlayerNames)
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L30142` → after: `L29366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29366) · [Before (L30142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30142)

```diff
-                 Gs[us] = "object" === typeof ns && null !== ns && "entityName" in ns ? Es(ns.entityName, ws) : String(null !== ns && void 0 !== ns ? ns : "")
+                 or[mr] = "object" === typeof xr && null !== xr && "entityName" in xr ? Zr(xr.entityName, Wr) : String(null !== xr && void 0 !== xr ? xr : "")
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L30146` → after: `L29370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29370) · [Before (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30146)

```diff
-         }, , , , , (ss, ws, Gs) => {
+         }, , , , , , (rr, Wr, or) => {
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L30148-L30150` → after: `L29372-L29373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29372-L29373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29372-L29373) · [Before (L30148-L30150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30148-L30150)

```diff
-             c: () => Ps,
-             e: () => bs,
-             i: () => Es,
+             d: () => Sr,
+             h: () => Rr,
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L30152-L30153` → after: `L29375-L29377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29375-L29377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29375-L29377) · [Before (L30152-L30153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30152-L30153)

```diff
-             p: () => Zs,
-             s: () => Us
+             n: () => Vr,
+             q: () => Xr,
+             r: () => nr
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L30155-L30156` → after: `L29379-L29380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29379-L29380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29379-L29380) · [Before (L30155-L30156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30155-L30156)

```diff
-           var us = Gs(418),
-             ns = Gs(1420);
+           var mr = or(423),
+             xr = or(1368);
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L30163` → after: `L29387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29387) · [Before (L30163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30163)

```diff
-             return `${(0,us.oc)(us.ae)}${(0,us.oc)(us.ce)}${ss}`
+             return `${(0,mr.mc)(mr.ld)}${(0,mr.mc)(mr.od)}${rr}`
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L30172-L30176` → after: `L29396-L29400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29396-L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29396-L29400) · [Before (L30172-L30176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30172-L30176)

```diff
-               bs = null === ws ? cs : `${cs}:${ws}`,
-               os = null === ws ? Es : `${Es}:${ws}`,
-               Zs = (0, ns.e)(bs, 0, us.ae.length),
-               Us = (0, ns.e)(os, 0, us.ce.length),
-               Ps = `${us.ae[Zs]}${us.ce[Us]}`;
+               Rr = null === Wr ? Vr : `${Vr}:${Wr}`,
+               gr = null === Wr ? Zr : `${Zr}:${Wr}`,
+               Xr = (0, xr.e)(Rr, 0, mr.ld.length),
+               nr = (0, xr.e)(gr, 0, mr.od.length),
+               Sr = `${mr.ld[Xr]}${mr.od[nr]}`;
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L30178` → after: `L29402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29402) · [Before (L30178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30178)

```diff
-             return `${Ps}${(0,ns.e)(`${ss}:${ws}`,0,Math.pow(10,Ks))}`
+             return `${Sr}${(0,xr.e)(`${rr}:${Wr}`,0,Math.pow(10,dr))}`
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L30194-L30197` → after: `L29418-L29421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29418-L29421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29418-L29421) · [Before (L30194-L30197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30194-L30197)

```diff
-           us.ae.forEach((ss => {
-             if (ss.length > 7) throw new Error(`random name adjective ${ss} is too long`)
-           })), us.ce.forEach((ss => {
-             if (ss.length > 7) throw new Error(`random name noun ${ss} is too long`)
+           mr.ld.forEach((rr => {
+             if (rr.length > 7) throw new Error(`random name adjective ${rr} is too long`)
+           })), mr.od.forEach((rr => {
+             if (rr.length > 7) throw new Error(`random name noun ${rr} is too long`)
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L30199` → after: `L29423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29423) · [Before (L30199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30199)

```diff
-         }, , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L30201` → after: `L29425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29425) · [Before (L30201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30201)

```diff
-             b: () => qs
+             e: () => Br
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L30203-L30204` → after: `L29427-L29428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29427-L29428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29427-L29428) · [Before (L30203-L30204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30203-L30204)

```diff
-           var us = Gs(67),
-             ns = Gs(1294),
+           var mr = or(68),
+             xr = or(1247),
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L30206-L30209` → after: `L29430-L29433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29430-L29433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29430-L29433) · [Before (L30206-L30209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30206-L30209)

```diff
-             Es = Gs(1469),
-             Ks = Gs(22),
-             bs = Gs(1473),
-             os = Gs(1477);
+             Zr = or(1407),
+             dr = or(20),
+             Rr = or(1415),
+             gr = or(1420);
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L30226` → after: `L29450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29450) · [Before (L30226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30226)

```diff
-           var xs = Gs(1481);
+           var Er = or(1425);
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L30243` → after: `L29467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29467) · [Before (L30243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30243)

```diff
-             (0, Es.m)("popup", ms, Ms ? null : Gs),
+             (0, Zr.s)("popup", Kr, zr ? null : or),
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L30278` → after: `L29502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29502) · [Before (L30278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30278)

```diff
-             } = (0, Ks.t)(["isTouchScreen"]), Ds = ls && rs;
+             } = (0, dr.s)(["isTouchScreen"]), Qr = Dr && lr;
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L30288` → after: `L29512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29512) · [Before (L30288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30288)

```diff
-                 if (ss.style.setProperty("--visible-top", `${us}px`), ss.style.setProperty("--visible-height", `${ns}px`), ns !== ws) {
+                 if (rr.style.setProperty("--visible-top", `${mr}px`), rr.style.setProperty("--visible-height", `${xr}px`), xr !== Wr) {
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L30317` → after: `L29541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29541) · [Before (L30317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30317)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${qs}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${Br}`,
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L30323` → after: `L29547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29547) · [Before (L30323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30323)

```diff
-         }, , , , , , , (ss, ws, Gs) => {
+         }, , (rr, Wr, or) => {
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L30325-L30328` → after: `L29549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29549) · [Before (L30325-L30328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30325-L30328)

```diff
-             b: () => bs,
-             c: () => Ks,
-             d: () => Ps,
-             g: () => Us,
+             e: () => Rr,
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L30330-L30331` → after: `L29551-L29555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29551-L29555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29551-L29555) · [Before (L30330-L30331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30330-L30331)

```diff
-             k: () => ns,
-             m: () => ks
+             i: () => Sr,
+             j: () => nr,
+             l: () => Er,
+             p: () => xr,
+             s: () => Nr
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L30333` → after: `L29557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29557) · [Before (L30333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30333)

```diff
-           var us = Gs(67);
+           var mr = or(68);
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L30338` → after: `L29562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29562) · [Before (L30338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30338)

```diff
-               return null === ws ? ss.id : "string" === typeof ws ? ws : ws()
+               return null === Wr ? rr.id : "string" === typeof Wr ? Wr : Wr()
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L30369` → after: `L29593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29593) · [Before (L30369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30369)

```diff
-             Ks.current || (qs++, Ks.current = `${ss}-${qs}`);
+             dr.current || (Br++, dr.current = `${rr}-${Br}`);
```

#### 1978. `bundles/bloxd.io/main.js` (Changed code · before: `L30390` → after: `L29614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29614) · [Before (L30390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30390)

```diff
-                   return "function" === typeof ss ? ss() : null !== ss && void 0 !== ss ? ss : Gs
+                   return "function" === typeof rr ? rr() : null !== rr && void 0 !== rr ? rr : or
```

#### 1979. `bundles/bloxd.io/main.js` (Changed code · before: `L30396` → after: `L29620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29620) · [Before (L30396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30396)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 1980. `bundles/bloxd.io/main.js` (Changed code · before: `L30414` → after: `L29638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29638) · [Before (L30414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30414)

```diff
-         }, , , , (ss, ws, Gs) => {
+         }, , , , , (rr, Wr, or) => {
```

#### 1981. `bundles/bloxd.io/main.js` (Changed code · before: `L30423` → after: `L29647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29647) · [Before (L30423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30423)

```diff
-           var us = Gs(67),
+           var mr = or(68),
```

#### 1982. `bundles/bloxd.io/main.js` (Changed code · before: `L30455` → after: `L29679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29679) · [Before (L30455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30455)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 1983. `bundles/bloxd.io/main.js` (Changed code · before: `L30459` → after: `L29683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29683) · [Before (L30459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30459)

```diff
-             k: () => qs,
+             j: () => Br,
```

#### 1984. `bundles/bloxd.io/main.js` (Changed code · before: `L30464-L30465` → after: `L29688-L29689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29688-L29689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29688-L29689) · [Before (L30464-L30465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30464-L30465)

```diff
-             x: () => os,
-             y: () => xs
+             u: () => gr,
+             x: () => Er
```

#### 1985. `bundles/bloxd.io/main.js` (Changed code · before: `L30467-L30468` → after: `L29691-L29692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29691-L29692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29691-L29692) · [Before (L30467-L30468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30467-L30468)

```diff
-           var us = Gs(1496),
-             ns = Gs(1505);
+           var mr = or(1435),
+             xr = or(1443);
```

#### 1986. `bundles/bloxd.io/main.js` (Changed code · before: `L30471-L30472` → after: `L29695-L29696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29695-L29696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29695-L29696) · [Before (L30471-L30472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30471-L30472)

```diff
-             Ks = new us.c,
-             bs = new us.c;
+             dr = new mr.e,
+             Rr = new mr.e;
```

#### 1987. `bundles/bloxd.io/main.js` (Changed code · before: `L30476` → after: `L29700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29700) · [Before (L30476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30476)

```diff
-             Es.set(ss, ws), (0, ns.cb)().pointerUnlockRequestsChanged(), Ks.callEach(ws, "a pointer unlock request listener")
+             Zr.set(rr, Wr), (0, xr.Y)().pointerUnlockRequestsChanged(), dr.callEach(Wr, "a pointer unlock request listener")
```

#### 1988. `bundles/bloxd.io/main.js` (Changed code · before: `L30484` → after: `L29708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29708) · [Before (L30484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30484)

```diff
-             Es.delete(ss), (0, ns.cb)().pointerUnlockRequestsChanged(), bs.callEach(void 0, "a pointer unlock removal listener")
+             Zr.delete(rr), (0, xr.Y)().pointerUnlockRequestsChanged(), Rr.callEach(void 0, "a pointer unlock removal listener")
```

#### 1989. `bundles/bloxd.io/main.js` (Changed code · before: `L30513` → after: `L29737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29737) · [Before (L30513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30513)

```diff
-         }, , , , , , (ss, ws, Gs) => {
+         }, , , (rr, Wr, or) => {
```

#### 1990. `bundles/bloxd.io/main.js` (Changed code · before: `L30515` → after: `L29739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29739) · [Before (L30515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30515)

```diff
-             c: () => us
+             e: () => mr
```

#### 1991. `bundles/bloxd.io/main.js` (Changed code · before: `L30536` → after: `L29760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29760) · [Before (L30536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30536)

```diff
-                   console.error(`Error in ${ws}:`, ns)
+                   console.error(`Error in ${Wr}:`, xr)
```

#### 1992. `bundles/bloxd.io/main.js` (Changed code · before: `L30550` → after: `L29774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29774) · [Before (L30550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30550)

```diff
-         }, , , , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , (rr, Wr, or) => {
```

#### 1993. `bundles/bloxd.io/main.js` (Changed code · before: `L30552-L30553` → after: `L29776-L29779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29776-L29779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29776-L29779) · [Before (L30552-L30553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30552-L30553)

```diff
-             D: () => ys,
-             G: () => zs,
+             $: () => Vr,
+             A: () => Fr,
+             C: () => Cr,
+             F: () => Ar,
```

#### 1994. `bundles/bloxd.io/main.js` (Changed code · before: `L30555-L30556` → after: `L29781-L29782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29781-L29782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29781-L29782) · [Before (L30555-L30556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30555-L30556)

```diff
-             N: () => Ds,
-             O: () => Cs,
+             M: () => pr,
+             Q: () => tr,
```

#### 1995. `bundles/bloxd.io/main.js` (Changed code · before: `L30558-L30565` → after: `L29784-L29791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29784-L29791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29784-L29791) · [Before (L30558-L30565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30558-L30565)

```diff
-             W: () => Ws,
-             Z: () => xs,
-             _: () => Vs,
-             ab: () => qs,
-             cb: () => Zs,
-             e: () => Ms,
-             fb: () => cs,
-             g: () => Qs,
+             T: () => Er,
+             U: () => Ir,
+             X: () => Br,
+             Y: () => Xr,
+             c: () => zr,
+             db: () => Gr,
+             f: () => Ur,
+             hb: () => gr,
```

#### 1996. `bundles/bloxd.io/main.js` (Changed code · before: `L30568-L30569` → after: `L29794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29794) · [Before (L30568-L30569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30568-L30569)

```diff
-             k: () => ms,
-             lb: () => os,
+             l: () => Kr,
```

#### 1997. `bundles/bloxd.io/main.js` (Changed code · before: `L30571-L30574` → after: `L29796-L29797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29796-L29797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29796-L29797) · [Before (L30571-L30574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30571-L30574)

```diff
-             n: () => Fs,
-             o: () => rs,
-             pb: () => Es,
-             r: () => ls,
+             p: () => ar,
+             s: () => lr,
```

#### 1998. `bundles/bloxd.io/main.js` (Changed code · before: `L30579` → after: `L29803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29803) · [Before (L30579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30579)

```diff
-             ns = Gs(1496);
+             xr = or(1435);
```

#### 1999. `bundles/bloxd.io/main.js` (Changed code · before: `L30582` → after: `L29806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29806) · [Before (L30582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30582)

```diff
-             ss.left = ws ? `${ws.rect.left}px` : "0px", ss.top = ws ? `${ws.rect.top}px` : "0px", ss.right = ws ? "auto" : "0px", ss.bottom = ws ? "auto" : "0px", ss.width = ws ? `${ws.bufferSize.width}px` : "", ss.height = ws ? `${ws.bufferSize.height}px` : Gs
+             rr.left = Wr ? `${Wr.rect.left}px` : "0px", rr.top = Wr ? `${Wr.rect.top}px` : "0px", rr.right = Wr ? "auto" : "0px", rr.bottom = Wr ? "auto" : "0px", rr.width = Wr ? `${Wr.bufferSize.width}px` : "", rr.height = Wr ? `${Wr.bufferSize.height}px` : or
```

#### 2000. `bundles/bloxd.io/main.js` (Changed code · before: `L30588` → after: `L29812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29812) · [Before (L30588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30588)

```diff
-             ss.transformOrigin = "0 0", ss.transform = 1 !== Gs || 1 !== us ? `scale(${Gs}, ${us})` : ""
+             rr.transformOrigin = "0 0", rr.transform = 1 !== or || 1 !== mr ? `scale(${or}, ${mr})` : ""
```

#### 2001. `bundles/bloxd.io/main.js` (Changed code · before: `L30597` → after: `L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29821) · [Before (L30597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30597)

```diff
-               Ks = ss ? ws : null
+               dr = rr ? Wr : null
```

#### 2002. `bundles/bloxd.io/main.js` (Changed code · before: `L30609` → after: `L29833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29833) · [Before (L30609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30609)

```diff
-           const Us = new ns.c;
+           const nr = new xr.e;
```

#### 2003. `bundles/bloxd.io/main.js` (Changed code · before: `L30626` → after: `L29850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29850) · [Before (L30626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30626)

```diff
-             us.j.bo("gamePlayable", ss)
+             mr.l.Un("gamePlayable", rr)
```

#### 2004. `bundles/bloxd.io/main.js` (Changed code · before: `L30632` → after: `L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29856) · [Before (L30632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30632)

```diff
-             us.j.bo(ms)
+             mr.l.Un(Kr)
```

#### 2005. `bundles/bloxd.io/main.js` (Changed code · before: `L30636` → after: `L29860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29860) · [Before (L30636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30636)

```diff
-             us.j.bo("gameJoined")
+             mr.l.Un("gameJoined")
```

#### 2006. `bundles/bloxd.io/main.js` (Changed code · before: `L30640` → after: `L29864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29864) · [Before (L30640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30640)

```diff
-             us.j.bo("wasmLoadStep", {
+             mr.l.Un("wasmLoadStep", {
```

#### 2007. `bundles/bloxd.io/main.js` (Changed code · before: `L30648` → after: `L29872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29872) · [Before (L30648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30648)

```diff
-             us.j.bo("wasmLoadStep", {
+             mr.l.Un("wasmLoadStep", {
```

#### 2008. `bundles/bloxd.io/main.js` (Changed code · before: `L30656` → after: `L29880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29880) · [Before (L30656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30656)

```diff
-             us.j.bo("gameCodeLoaded", ss)
+             mr.l.Un("gameCodeLoaded", rr)
```

#### 2009. `bundles/bloxd.io/main.js` (Changed code · before: `L30660` → after: `L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29884) · [Before (L30660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30660)

```diff
-             us.j.bo("midFramesFallBack", ss)
+             mr.l.Un("midFramesFallBack", rr)
```

#### 2010. `bundles/bloxd.io/main.js` (Changed code · before: `L30664` → after: `L29888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29888) · [Before (L30664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30664)

```diff
-             us.j.bo("viewWait", ss)
+             mr.l.Un("viewWait", rr)
```

#### 2011. `bundles/bloxd.io/main.js` (Changed code · before: `L30668` → after: `L29892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29892) · [Before (L30668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30668)

```diff
-             us.j.bo("joinAdHoldEnded")
+             mr.l.Un("joinAdHoldEnded")
```

#### 2012. `bundles/bloxd.io/main.js` (Changed code · before: `L30678` → after: `L29902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29902) · [Before (L30678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30678)

```diff
-               this.watch = ws, this.listeners = new ns.c, this.stop = null, this.label = void 0, this.fire = ss => {
+               this.watch = Wr, this.listeners = new xr.e, this.stop = null, this.label = void 0, this.fire = rr => {
```

#### 2013. `bundles/bloxd.io/main.js` (Changed code · before: `L30680` → after: `L29904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29904) · [Before (L30680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30680)

```diff
-               }, this.label = `a shell ${ss} listener`
+               }, this.label = `a shell ${rr} listener`
```

#### 2014. `bundles/bloxd.io/main.js` (Changed code · before: `L30724` → after: `L29948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29948) · [Before (L30724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30724)

```diff
-         }, , , , , (ss, ws, Gs) => {
+         }, , , , , , , , , (rr, Wr, or) => {
```

#### 2015. `bundles/bloxd.io/main.js` (Changed code · before: `L30730` → after: `L29954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29954) · [Before (L30730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30730)

```diff
-             Yx: () => is,
+             WK: () => ir,
```

#### 2016. `bundles/bloxd.io/main.js` (Changed code · before: `L30736` → after: `L29960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29960) · [Before (L30736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30736)

```diff
-             setDiagFaroAttributes: () => as,
+             setDiagFaroAttributes: () => Hr,
```

#### 2017. `bundles/bloxd.io/main.js` (Changed code · before: `L30741-L30750` → after: `L29965-L29974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29965-L29974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29965-L29974) · [Before (L30741-L30750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30741-L30750)

```diff
-           var us = Gs(370),
-             ns = Gs(710),
-             cs = Gs(1404),
-             Es = Gs(1033),
-             Ks = Gs(1013),
-             bs = Gs(763),
-             os = Gs(1513),
-             Zs = Gs(1005),
-             Us = Gs(1520),
-             Ps = Gs(1525);
+           var mr = or(382),
+             xr = or(705),
+             Vr = or(1345),
+             Zr = or(1459),
+             dr = or(1144),
+             Rr = or(773),
+             gr = or(1489),
+             Xr = or(1135),
+             nr = or(1498),
+             Sr = or(1505);
```

#### 2018. `bundles/bloxd.io/main.js` (Changed code · before: `L30759` → after: `L29983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29983) · [Before (L30759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30759)

```diff
-             return !(0, us.l)()
+             return !(0, mr.j)()
```

#### 2019. `bundles/bloxd.io/main.js` (Changed code · before: `L30766-L30767` → after: `L29990-L29991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R29990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L29990-L29991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L29990-L29991) · [Before (L30766-L30767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30766-L30767)

```diff
-           const gs = ms() || Cs() && (0, Es.n)(),
-             rs = null === Es.o ? 10 : 50,
+           const Lr = Kr() || pr() && (0, Zr.k)(),
+             lr = null === Zr.l ? 10 : 50,
```

#### 2020. `bundles/bloxd.io/main.js` (Changed code · before: `L30782` → after: `L30006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30006) · [Before (L30782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30782)

```diff
-             const Gs = null !== (ws = ss.toLowerCase().split("/")[1]) && void 0 !== ws ? ws : "";
+             const or = null !== (Wr = rr.toLowerCase().split("/")[1]) && void 0 !== Wr ? Wr : "";
```

#### 2021. `bundles/bloxd.io/main.js` (Changed code · before: `L30800` → after: `L30024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30024) · [Before (L30800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30800)

```diff
-                   filename: `app:///wasm/${us[1]}`,
+                   filename: `app:///wasm/${mr[1]}`,
```

#### 2022. `bundles/bloxd.io/main.js` (Changed code · before: `L30806` → after: `L30030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30030) · [Before (L30806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30806)

```diff
-                   filename: `app:///${ss.filename.slice(ws.length).split(/[?#]/)[0]}`
+                   filename: `app:///${rr.filename.slice(Wr.length).split(/[?#]/)[0]}`
```

#### 2023. `bundles/bloxd.io/main.js` (Changed code · before: `L30831-L30832` → after: `L30055-L30056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30055-L30056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30055-L30056) · [Before (L30831-L30832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30831-L30832)

```diff
-                 const ss = (null !== (ws = null === us || void 0 === us ? void 0 : us.frames) && void 0 !== ws ? ws : []).find((ss => Qs.test(ss.filename)));
-                 if (ss && (0, os.m)(ss.filename)) return null
+                 const rr = (null !== (Wr = null === mr || void 0 === mr ? void 0 : mr.frames) && void 0 !== Wr ? Wr : []).find((rr => Ur.test(rr.filename)));
+                 if (rr && (0, gr.o)(rr.filename)) return null
```

#### 2024. `bundles/bloxd.io/main.js` (Changed code · before: `L30854-L30856` → after: `L30078-L30080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30078-L30080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30078-L30080) · [Before (L30854-L30856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30854-L30856)

```diff
-               us && (Gs.longest_script_source_url = (0, Ps.n)(us));
-               ns && (Gs.longest_script_invoker = (0, Ps.g)(ns, cs));
-               Es && (Gs.longest_script_source_function_name = (0, Ps.e)(Es));
+               mr && (or.longest_script_source_url = (0, Sr.s)(mr));
+               xr && (or.longest_script_invoker = (0, Sr.l)(xr, Vr));
+               Zr && (or.longest_script_source_function_name = (0, Sr.i)(Zr));
```

#### 2025. `bundles/bloxd.io/main.js` (Changed code · before: `L30858` → after: `L30082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30082) · [Before (L30858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30858)

```diff
-               "number" === typeof Ks && Object.assign(Gs, (0, Us.c)(Ks, Gs));
+               "number" === typeof dr && Object.assign(or, (0, nr.d)(dr, or));
```

#### 2026. `bundles/bloxd.io/main.js` (Changed code · before: `L30895-L30896` → after: `L30119-L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30119-L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30119-L30120) · [Before (L30895-L30896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30895-L30896)

```diff
-             return Is ??= Gs.e(41).then((() => Gs(8942))).then((ss => ss.initializeFaro({
-               url: (0, bs.isThroughDiscordProxy)() ? `https://${cs.c.discordDomain}/jotunn/r` : xs,
+             return fr ??= or.e(42).then((() => or(8935))).then((rr => rr.initializeFaro({
+               url: (0, Rr.isThroughDiscordProxy)() ? `https://${Vr.c.discordDomain}/jotunn/r` : Er,
```

#### 2027. `bundles/bloxd.io/main.js` (Changed code · before: `L30899-L30900` → after: `L30123-L30124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30123-L30124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30123-L30124) · [Before (L30899-L30900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30899-L30900)

```diff
-                 version: String(ns.e),
-                 release: String(ns.e),
+                 version: String(xr.b),
+                 release: String(xr.b),
```

#### 2028. `bundles/bloxd.io/main.js` (Changed code · before: `L30932-L30933` → after: `L30156-L30348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30156-L30348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30156-L30348) · [Before (L30932-L30933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30932-L30933)

```diff
-           function as(ss) {
-             es = ss
+           function Hr(rr) {
+             wr = rr
+           }
+ 
+           function ur(rr) {
+             Fr = rr, null !== fr && Tr((() => {}), "Failed to name the player in Faro")
+           }
+ 
+           function Tr(rr, Wr) {
+             vr().then((Wr => {
+               ! function(rr) {
+                 var Wr, or, mr;
+                 const xr = rr.api.getSession(),
+                   Vr = null !== (Wr = (0, Xr.peekVisitSessionId)()) && void 0 !== Wr ? Wr : null === xr || void 0 === xr ? void 0 : xr.id;
+                 (null === xr || void 0 === xr ? void 0 : xr.id) === Vr && (null === xr || void 0 === xr || null === (or = xr.attributes) || void 0 === or ? void 0 : or.diag_claim) === (null === (mr = wr) || void 0 === mr ? void 0 : mr.diag_claim) || rr.api.setSession({
+                   id: Vr,
+ ... (177 more added lines; see GitHub link above)
```

#### 2029. `bundles/bloxd.io/main.js` (Changed code · before: `L30937` → after: `L30364-L30367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30364-L30367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30364-L30367) · [Before (L30937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30937)

```diff
-             ys = ss, null !== Is && Ns((() => {}), "Failed to name the player in Faro")
+             var Wr, or;
+             let xr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dr();
+             const [Vr, Rr] = null !== (Wr = null === (or = Zr(xr, rr)) || void 0 === or ? void 0 : or.split(":")) && void 0 !== Wr ? Wr : [];
+             return Vr === String(mr.b) && void 0 !== Rr ? Rr : null
```

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L30941-L30957` → after: `L30371-L30374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30371-L30374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30371-L30374) · [Before (L30941-L30957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30941-L30957)

```diff
-             Ls().then((ws => {
-               ! function(ss) {
-                 var ws, Gs, us;
-                 const ns = ss.api.getSession(),
-                   cs = null !== (ws = (0, Zs.peekVisitSessionId)()) && void 0 !== ws ? ws : null === ns || void 0 === ns ? void 0 : ns.id;
-                 (null === ns || void 0 === ns ? void 0 : ns.id) === cs && (null === ns || void 0 === ns || null === (Gs = ns.attributes) || void 0 === Gs ? void 0 : Gs.diag_claim) === (null === (us = es) || void 0 === us ? void 0 : us.diag_claim) || ss.api.setSession({
-                   id: cs,
-                   ...null !== es && {
-                     attributes: {
-                       ...es
-                     }
-                   }
-                 }), ys !== Fs && (ss.api.setUser(ys), Fs = ys)
-               }(ws), ss(ws)
-             })).catch((ss => {
-               console.warn(ws, ss)
- ... (1 more removed lines; see GitHub link above)
+             let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dr();
+             try {
+               null === or || void 0 === or || or.setItem(rr, `${String(mr.b)}:${Wr}`)
+             } catch {}
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L30961-L30966` → after: `L30378-L30383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30378-L30383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30378-L30383) · [Before (L30961-L30966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30961-L30966)

```diff
-             Cs() && Ns((Gs => {
-               Gs.api.pushLog([ss], {
-                 context: ws,
-                 skipDedupe: !0
-               })
-             }), "Failed to send a diag log item")
+             try {
+               var or;
+               return null !== (or = null === rr || void 0 === rr ? void 0 : rr.getItem(Wr)) && void 0 !== or ? or : null
+             } catch {
+               return null
+             }
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L30970-L30981` → after: `L30387-L30391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30387-L30391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30387-L30391) · [Before (L30970-L30981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30970-L30981)

```diff
-             gs && ((0, Us.g)(), Ns((() => {}), "Failed to start web vitals logging"))
-           }
- 
-           function ds(ss, ws, Gs) {
-             gs && Ns((us => {
-               us.api.pushMeasurement({
-                 type: ss,
-                 values: ws
-               }, {
-                 context: Gs
-               })
-             }), "Failed to log client measurement")
+             try {
+               return window.localStorage
+             } catch {
+               return null
+             }
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L30984-L30985` → after: `L30395-L30400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30395-L30400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30395-L30400) · [Before (L30984-L30985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30984-L30985)

```diff
-           function is(ss) {
-             gs && uw(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {})
+           function gr() {
+             try {
+               return window.sessionStorage
+             } catch {
+               return null
+             }
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L30988-L30990` → after: `L30403-L30406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30403-L30406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30403-L30406) · [Before (L30988-L30990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30988-L30990)

```diff
-           function sw(ss) {
-             let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             Cs() && uw(ss, ws)
+           function Xr(rr, Wr, or, mr) {
+             var xr;
+             const Vr = Number(null !== (xr = Zr(rr, Wr)) && void 0 !== xr ? xr : NaN);
+             return Number.isFinite(Vr) && Math.abs(or - Vr) < mr
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L30993-L30999` → after: `L30409-L30416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30409-L30416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30409-L30416) · [Before (L30993-L30999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L30993-L30999)

```diff
-           function ww(ss, ws) {
-             Cs() && Ns((Gs => {
-               Gs.api.pushLog([ss], {
-                 context: ws,
-                 skipDedupe: !0
-               })
-             }), "Failed to send a client log line")
+           function nr(rr, Wr, or) {
+             const mr = gr();
+             try {
+               null === mr || void 0 === mr || mr.setItem(rr, String(Wr))
+             } catch {
+               return !1
+             }
+             return Xr(mr, rr, Wr, or)
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L31002-L31003` → after: `L30430-L30438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30430-L30438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30430-L30438) · [Before (L31002-L31003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31002-L31003)

```diff
-           function Gw() {
-             Cs() && Ls().catch((() => {}))
+           function gr(rr) {
+             const Wr = Object.keys(Zr.i);
+             rr.onlyKnown(Wr);
+             const or = {};
+             for (const mr of Wr) {
+               const Wr = rr.oneOf(mr, Zr.i[mr].values);
+               null !== Wr && (or[mr] = Wr)
+             }
+             return or
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L31007-L31031` → after: `L30442-L30449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30442-L30449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30442-L30449) · [Before (L31007-L31031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31007-L31031)

```diff
-             try {
-               const Gs = {
-                   ...(0, Ks.c)(),
-                   ...ws
-                 },
-                 us = function(ss) {
-                   return ss instanceof Error ? ss : new Error("string" === typeof ss ? ss : String(ss))
-                 }(ss),
-                 ns = `${us.name}: ${us.message}`;
-               if ((0, os.h)(ns)) return;
-               const cs = `${ns}|${JSON.stringify(Gs)}`,
-                 Es = Bs(Gs);
-               if (Ds.has(cs) || !Es && Ds.size - Os >= ks) return;
-               Ds.add(cs), Es && Os++;
-               const bs = {
-                 ...Gs,
- ... (9 more removed lines; see GitHub link above)
+             var or, mr;
+             return rr.onlyKnown(["armId", "faro", "topics", "client", "renderer", "clientOptions"]), {
+               armId: null !== Wr && void 0 !== Wr ? Wr : rr.string("armId", Rr),
+               faro: null === (or = rr.boolean("faro")) || void 0 === or || or,
+               topics: null !== (mr = rr.list("topics", Zr.l, Zr.l.length, 0)) && void 0 !== mr ? mr : [],
+               client: rr.oneOf("client", Vr),
+               renderer: rr.oneOf("renderer", Zr.o),
+               clientOptions: gr(rr.object("clientOptions"))
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L31039-L31041` → after: `L30547-L30549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30547-L30549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30547-L30549) · [Before (L31039-L31041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31039-L31041)

```diff
-             h: () => Zs,
-             l: () => bs,
-             m: () => Es
+             j: () => Xr,
+             m: () => Rr,
+             o: () => Zr
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L31063` → after: `L30571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30571) · [Before (L31063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31063)

```diff
-         }, , , , , , , (ss, ws, Gs) => {
+         }, , , , , , , , , (rr, Wr, or) => {
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L31067` → after: `L30574-L30575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30574-L30575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30574-L30575) · [Before (L31067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31067)

```diff
-             g: () => ks
+             g: () => Dr,
+             k: () => Nr
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L31069-L31070` → after: `L30577-L30578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30577-L30578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30577-L30578) · [Before (L31069-L31070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31069-L31070)

```diff
-           var us = Gs(1513);
-           const ns = [...us.b, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
+           var mr = or(1489);
+           const xr = [...mr.c, "googletagservices.com", "adservice.google", "imasdk.googleapis.com", "nitropay", "amazon-adsystem.com", "adnxs.com", "pubmatic.com", "rubiconproject.com", "criteo", "casalemedia.com", "openx.net", "adsrvr.org", "page-kit.io", "3lift.com", "sharethr … [truncated]
```

#### 2042. `bundles/bloxd.io/main.js` (Changed code · before: `L31085-L31087` → after: `L30593-L30595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30593-L30595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30593-L30595) · [Before (L31085-L31087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31085-L31087)

```diff
-             const os = `.${bs}`,
-               Zs = ss => os.includes(`.${ss}`);
-             return ns.some(Zs) || us.c.some((ss => Gs.pathname.includes(ss))) ? "ad" : cs.some(Zs) ? "portal" : Es.some(Zs) ? "analytics" : "other"
+             const gr = `.${Rr}`,
+               Xr = rr => gr.includes(`.${rr}`);
+             return xr.some(Xr) || mr.d.some((rr => or.pathname.includes(rr))) ? "ad" : Vr.some(Xr) ? "portal" : Zr.some(Xr) ? "analytics" : "other"
```

#### 2043. `bundles/bloxd.io/main.js` (Changed code · before: `L31091` → after: `L30599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30599) · [Before (L31091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31091)

```diff
-             return "finished" === ss ? ss : ws.responseEnd <= Gs ? "finished" : "started"
+             return "finished" === rr ? rr : Wr.responseEnd <= or ? "finished" : "started"
```

#### 2044. `bundles/bloxd.io/main.js` (Changed code · before: `L31098-L31099` → after: `L30606-L30607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30606-L30607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30606-L30607) · [Before (L31098-L31099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31098-L31099)

```diff
-             const ns = null !== (Gs = ss.split(">").pop()) && void 0 !== Gs ? Gs : "",
-               cs = ns.startsWith("#") ? "" : null !== (us = ns.split(".")[0]) && void 0 !== us ? us : "";
+             const xr = null !== (or = rr.split(">").pop()) && void 0 !== or ? or : "",
+               Vr = xr.startsWith("#") ? "" : null !== (mr = xr.split(".")[0]) && void 0 !== mr ? mr : "";
```

#### 2045. `bundles/bloxd.io/main.js` (Changed code · before: `L31127` → after: `L30635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30635) · [Before (L31127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31127)

```diff
-               const ns = null !== (Gs = null === (us = performance.getEntriesByType("navigation")[0]) || void 0 === us ? void 0 : us.activationStart) && void 0 !== Gs ? Gs : 0,
+               const xr = null !== (or = null === (mr = performance.getEntriesByType("navigation")[0]) || void 0 === mr ? void 0 : mr.activationStart) && void 0 !== or ? or : 0,
```

#### 2046. `bundles/bloxd.io/main.js` (Changed code · before: `L31166` → after: `L30674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30674) · [Before (L31166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31166)

```diff
-         }, , , , , (ss, ws, Gs) => {
+         }, , , , , , , (rr, Wr, or) => {
```

#### 2047. `bundles/bloxd.io/main.js` (Changed code · before: `L31168-L31174` → after: `L30676-L30682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30676-L30682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30676-L30682) · [Before (L31168-L31174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31168-L31174)

```diff
-             b: () => us,
-             c: () => Zs,
-             e: () => os,
-             g: () => bs,
-             j: () => Es,
-             m: () => cs,
-             n: () => Ks
+             d: () => mr,
+             f: () => Xr,
+             i: () => gr,
+             l: () => Rr,
+             n: () => Zr,
+             o: () => Vr,
+             s: () => dr
```

#### 2048. `bundles/bloxd.io/main.js` (Changed code · before: `L31201` → after: `L30709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30709) · [Before (L31201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31201)

```diff
-             return "data:" === ws.protocol ? "data:" : "blob:" === ws.protocol ? `blob:${ws.origin}` : `${ws.protocol}//${ws.host}${ws.pathname}`.slice(0, Gs)
+             return "data:" === Wr.protocol ? "data:" : "blob:" === Wr.protocol ? `blob:${Wr.origin}` : `${Wr.protocol}//${Wr.host}${Wr.pathname}`.slice(0, or)
```

#### 2049. `bundles/bloxd.io/main.js` (Changed code · before: `L31206` → after: `L30714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30714) · [Before (L31206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31206)

```diff
-             return "classic-script" === ws || "module-script" === ws ? Ks(ss, Gs) : ss.replace(/(\[src=)(.*)(\][^\]]*)$/, ((ss, ws, Gs, us) => `${ws}${function(ss){let ws;try{ws=new URL(ss)}catch{return""}return""===ws.host?"":`
+             return "classic-script" === Wr || "module-script" === Wr ? dr(rr, or) : rr.replace(/(\[src=)(.*)(\][^\]]*)$/, ((rr, Wr, or, mr) => `${Wr}${function(rr){let Wr;try{Wr=new URL(rr)}catch{return""}return""===Wr.host?"":`
```

#### 2050. `bundles/bloxd.io/main.js` (Changed code · before: `L31209` → after: `L30717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/bab1cfd4a150c59f9ebb5d01818d53078198b75d...build/bloxd.io/u5xdw.1043d2f9#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/u5xdw.1043d2f9/bundles/bloxd.io/main.js#L30717) · [Before (L31209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/bab1cfd4a150c59f9ebb5d01818d53078198b75d/bundles/bloxd.io/main.js#L31209)

```diff
-                   } //${ws.host}`}(Gs)}${us}`)).slice(0,Gs)}function os(ss){return ss.slice(0,ns)}class Zs{constructor(ss,ws){this.client=ss,this.send=ws,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(ss){this.windowLo … [truncated]
+                   } //${Wr.host}`}(or)}${mr}`)).slice(0,or)}function gr(rr){return rr.slice(0,xr)}class Xr{constructor(rr,Wr){this.client=rr,this.send=Wr,this.worst=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowLongFrameCount=0}onEntry(rr){this.windowLo … [truncated]
```
