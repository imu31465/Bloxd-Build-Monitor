# Changed — Bundle Modifications Report (Part 004 / 082)

- **Updated at**: `2026-12-09T00:42 JST`
- **Part**: `4 / 82` (**274** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 003](part-003.md) · [Part 005 →](part-005.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/100.js` (0b7cto.2022fe5f → i61msn.7a9e44af · continued)

- **File**: `bundles/bloxd.io/chunks/js/100.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13)

#### 56. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L480-L485` → after: `L42402-L42414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42402-L42414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42402-L42414) · [Before (L480-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L480-L485)

```diff
-     function ag() {
-       try {
-         return globalThis.WebAssembly === wp
-       } catch {
-         return !1
-       }
+     function HP(...PP) {
+       return PP[LP[12]] = LP[0], typeof wP[PP[LP[2]]] === LP[17] ? wP[PP[LP[2]]] = function(...PP) {
+         for (YP(PP[LP[12]] = LP[0], PP[LP[0]] = '*w,9>4$#<:v6z|U%FqHOxEn2TJr{/X"ikby+N!m@I.e8Mu`VD)l7&pA0SZs3^g=G(}Q~[1RhWCP_5aY]tKcojfBL;?d', PP[LP[1]] = "" + (PP[LP[2]] || ""), PP[LP[4]] = PP[LP[1]].length, PP[LP[9]] = [], PP[-LP[7]] = LP[2], PP[LP[8]] = LP[2], PP[LP[6]] = -LP[ … [truncated]
+           if (PP[LP[5]] = PP[LP[0]].indexOf(PP[LP[1]][PP[LP[3]]]), PP[LP[5]] !== -LP[0])
+             if (PP[LP[6]] < LP[2]) PP[LP[6]] = PP[LP[5]];
+             else {
+               YP(PP[LP[6]] += PP[LP[5]] * LP[34], PP[-LP[7]] |= PP[LP[6]] << PP[LP[8]], PP[LP[8]] += (PP[LP[6]] & LP[35]) > LP[36] ? LP[37] : LP[38]);
+               do {
+                 YP(PP[LP[9]].push(PP[-LP[7]] & LP[11]), PP[-LP[7]] >>= LP[10], PP[LP[8]] -= LP[10])
+               } while (PP[LP[8]] > LP[6]);
+               PP[LP[6]] = -LP[0]
+             } return PP[LP[6]] > -LP[0] && PP[LP[9]].push((PP[-LP[7]] | PP[LP[6]] << PP[LP[8]]) & LP[11]), ZP(PP[LP[9]])
+       }(IP[PP[LP[2]]]) : wP[PP[LP[2]]]
```

#### 57. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L488-L511` → after: `L42417-L42418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42417-L42418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42417-L42418) · [Before (L488-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L488-L511)

```diff
-     function wg(xx) {
-       try {
-         return function(xx) {
-           const {
-             holder: px,
-             key: gx,
-             onNamespace: Zx,
-             inSecureContext: Px
-           } = xx, Ux = px(), bx = qp(Ux, gx);
-           if (!bx) return !(Px && !0 === globalThis.isSecureContext);
-           const Fx = gg(bx, xx);
-           if (!Zg(Fx, xx)) return !1;
-           if (Zx) {
-             const px = globalThis.WebAssembly;
-             if (px !== Ux && null !== px && ("object" === typeof px || "function" === typeof px)) {
-               const Zx = kp(px, gx);
- ... (8 more removed lines; see GitHub link above)
+     function ZP(...PP) {
+       return PP[LP[12]] = LP[0], typeof jP !== LP[17] && jP ? (new jP).decode(new vP(PP[LP[2]])) : typeof yP !== LP[17] && yP ? yP.from(PP[LP[2]]).toString("utf-8") : xP(PP[LP[2]])
```

#### 58. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L514-L516` → after: `L42421-L42431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42421-L42431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42421-L42431) · [Before (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L514-L516)

```diff
-     function Ng(xx) {
-       const px = `wh:${xx.code}`;
-       if ("punished" === xx.tier) return px;
+     function nP() {}
+     YP(wP = {}, IP = ["J^#5!teT~Zy]RJ8@N8*Au);yZ}+3)FB/Dh@)FN*", "M=*A,K._uEW~kWT/S$>laN<T*zKnwF3eHw", '=!"iH5xB[AhteJ)InXc<mc`z]z)QQ);exxL>', "D$tAppc&`3!&$gdN&90CO=.O*^.+4DHIW}[h@[kT0(`Q;ogN`$,", "I$jXl)v<m(|W%,O/GDNv", "{:d7_0{ON:}p(3V{rkW$&ce`L|`=}^$!", "Qe<:a0:1$syW}^u{i85X* … [truncated]
+       YP(PP[LP[12]] = LP[2], PP[LP[16]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], PP[LP[13]] = LP[18], PP[-LP[14]] = []);
```

#### 59. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L518-L520` → after: `L42433-L42519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42433-L42519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42433-L42519) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L518-L520)

```diff
-         return `${px}${Ax(lg(xx))}`
-       } catch {
-         return `${px}${Ax(void 0)}`
+         YP(PP[LP[13]] = Object, PP[-LP[14]][LP[26]]("".__proto__.constructor.name))
+       } catch (IP) {}
+       PP: for (PP[LP[15]] = LP[2]; PP[LP[15]] < PP[LP[16]][LP[12]]; PP[LP[15]]++) try {
+         for (PP[LP[13]] = PP[LP[16]][PP[LP[15]]](), PP[LP[9]] = LP[2]; PP[LP[9]] < PP[-LP[14]][LP[12]]; PP[LP[9]]++)
+           if (typeof PP[LP[13]][PP[-LP[14]][PP[LP[9]]]] === LP[17]) continue PP;
+         return PP[LP[13]]
+       } catch (IP) {}
+       return PP[LP[13]] || this
+     }() || {}, jP = gP.TextDecoder, vP = gP.Uint8Array, yP = gP.Ig, zP = gP.String || String, pP = gP.Array || Array, xP = function(...PP) {
+       return YP(PP[LP[12]] = LP[2], PP[LP[13]] = new pP(LP[57]), PP[LP[4]] = zP[LP[24]] || zP.fromCharCode, PP[LP[19]] = []),
+         function(...JP) {
+           for (YP(JP[LP[12]] = LP[0], JP[LP[21]] = LP[18], JP[-LP[20]] = LP[18], JP[LP[4]] = JP[LP[2]][LP[12]], PP[LP[19]][LP[12]] = LP[2]), JP[LP[9]] = LP[2]; JP[LP[9]] < JP[LP[4]];) YP(JP[-LP[20]] = JP[LP[2]][JP[LP[9]]++], JP[-LP[20]] <= LP[56] ? JP[LP[21]] = JP[-LP[20]] : JP[- … [truncated]
+           return PP[LP[19]].join("")
+         }
+     }()), HP(95) in nP && function(...PP) {
+       PP[LP[12]] = LP[2]
+ ... (71 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L524-L527` → after: `L42564-L42588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42564-L42588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42564-L42588) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L524-L527)

```diff
-     function lg(xx) {
-       const px = qp(xx.holder(), xx.key),
-         gx = void 0 === px ? void 0 : gg(px, xx);
-       return xx.onNamespace && !ag() && Zg(gx, xx) ? kp(globalThis.WebAssembly, xx.key) : gx
+     function SP(PP, JP, RP) {
+       const AP = Math.floor(JP.base[0] + fP),
+         SP = Math.floor(JP.max[0] - fP),
+         GP = Math.floor(JP.base[2] + fP),
+         lP = Math.floor(JP.max[2] - fP);
+       let wP = -1 / 0;
+       for (let IP = AP; IP <= SP; IP++)
+         for (let AP = GP; AP <= lP; AP++) {
+           const SP = PP(IP, RP, AP);
+           if (!SP) continue;
+           const GP = Array.isArray(SP) ? SP : sP;
+           for (let PP = 0; PP < GP.length; PP += 6) JP.base[0] < IP + GP[PP + 3] - fP && JP.max[0] > IP + GP[PP] + fP && JP.base[1] < RP + GP[PP + 4] - fP && JP.max[1] > RP + GP[PP + 1] + fP && JP.base[2] < AP + GP[PP + 5] - fP && JP.max[2] > AP + GP[PP + 2] + fP && RP + GP[PP +  … [truncated]
+         }
+       return wP
+     }
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L531-L535` → after: `L42592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42592) · [Before (L531-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L531-L535)

```diff
-       if (Ap(xx)) return 5;
-       const px = xp(xx);
-       return Ep(px) ? 4 : Rp(xx) ? 3 : Op(px) ? function(xx) {
-         return yx(Fp, Jp, [xx])
-       }(px) ? -1 : px === Kp ? 0 : 1 : 2
+       return PP.N_ && PP.Rg > 0 && PP.depenetrate && null === PP.F_
```

#### 62. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L538-L562` → after: `L42599-L42657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42599-L42657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42599-L42657) · [Before (L538-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L538-L562)

```diff
-     function cg() {
-       const xx = function() {
-         const xx = Dx();
-         return nx === vx || nx === dx ? (yx = Xx, ex = Hx) : yx = bx, xx
-       }();
-       try {
-         if (null === Ug || !Ap(Ug)) {
-           const xx = function() {
-             if (void 0 === wp) return null;
-             let xx = ag() ? null : "wh:wa";
-             const px = px => {
-               null !== px && (null === xx || Ig(px) > Ig(xx)) && (xx = px)
-             };
-             for (let gx = 0; gx < hp.length; gx++) {
-               const xx = hp[gx];
-               void 0 === xx || wg(xx) || px(Ng(xx))
- ... (9 more removed lines; see GitHub link above)
+     function IP(PP, JP, RP) {
+       const sP = RP.base[1],
+         lP = Math.floor(sP),
+         IP = SP(PP, RP, lP),
+         gP = IP - sP;
+       if (!(gP >= AP)) return 0;
+       if (GP(JP, RP, lP)) return 0;
+       const jP = wP;
+       for (let AP = 0; AP < 3; AP++) jP.base[AP] = RP.base[AP], jP.max[AP] = RP.max[AP];
+       jP.base[1] += gP, jP.max[1] += gP;
+       const vP = Math.floor(jP.max[1] - fP);
+       for (let AP = Math.floor(IP); AP <= vP; AP++)
+         if (GP(JP, jP, AP) || SP(PP, jP, AP) !== -1 / 0) return 0;
+       return gP
+     }
+   },
+ ... (43 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L564-L565` → after: `L42659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42659) · [Before (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L564-L565)

```diff
-       } finally {
-         Qx(xx)
+         return sP
```

#### 64. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L570-L574` → after: `L42764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42764) · [Before (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L570-L574)

```diff
-       if ("load" === px) return void(bg ??= (0, gp.h)(xx, px));
-       const gx = (0, gp.h)(xx, px);
-       for (let Zx = 0; Zx < fg; Zx++)
-         if (Fg[Zx] === gx) return;
-       fg < kg && (Fg[fg++] = gx)
+       return lP(PP) + 4 * lP(JP)
```

#### 65. `bundles/bloxd.io/chunks/js/100.js` (Changed code · before: `L577-L593` → after: `L42767-L42768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13R42767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-b32bcd4ebbcfa8cee5cd66c58273fbe9c13a7c720560ff697f05db476037ba13) · [After (L42767-L42768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/100.js#L42767-L42768) · [Before (L577-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/100.js#L577-L593)

```diff
-     function dg() {
-       let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if (null !== bg) return bg;
-       if (xx && cg(), null !== Ug) return Ug;
-       if (void 0 === wp) return "wn:unsupported";
-       const px = (0, Zx.m)();
-       return null === px ? function(xx) {
-         if (0 === fg) return null;
-         if (xx || null === zg) {
-           let xx = 0;
-           try {
-             xx = (ap() / sg | 0) % fg
-           } catch {}
-           zg = Fg[xx] ?? Fg[0]
-         }
-         return zg
- ... (1 more removed lines; see GitHub link above)
+     function lP(PP) {
+       return (Math.round(PP / (Math.PI / 2)) % 4 + 4) % 4
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/101.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/101.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8)

#### 1. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L2)

```diff
- export const ids = [101, 253];
+ export const ids = [101];
```

#### 2. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L4-L6` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L4-L10) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L4-L6)

```diff
-   36787: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       EverythingMenu: () => Iw
+   6695: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => wP,
+       f: () => GP,
+       g: () => lP,
+       k: () => fP,
+       l: () => sP
```

#### 3. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L8-L17` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L12) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L8-L17)

```diff
-     var Zx = gx(74),
-       Px = gx(92),
-       Ux = gx(1352),
-       bx = gx.n(Ux),
-       Fx = gx(1693),
-       fx = gx(1429),
-       zx = gx(2616),
-       kx = gx(1770),
-       sx = gx(1363),
-       ax = gx(1526);
+     var AP = RP(6697);
```

#### 4. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L19-L20` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L14-L15) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L19-L20)

```diff
-     function wx(xx) {
-       return !!xx.iconElement || !!xx.faIcon
+     function fP(PP, JP) {
+       return "load" === JP ? `wb:${PP}` : `wb:${PP}:${JP}`
```

#### 5. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L24-L102` → after: `L19-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L19-L24) · [Before (L24-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L24-L102)

```diff
-       let {
-         items: px,
-         link: gx,
-         onClick: Zx,
-         selectedItemId: Px,
-         className: Ux,
-         padStartsOnTab: Nx = !0
-       } = xx;
-       const {
-         t: lx
-       } = (0, fx.D)(), Ix = (0, sx.m)(), cx = [];
-       for (const bx of px) {
-         var vx;
-         const xx = cx[cx.length - 1];
-         var dx;
-         if (xx && xx.title === (null !== (vx = bx.section) && void 0 !== vx ? vx : null)) xx.items.push(bx);
- ... (63 more removed lines; see GitHub link above)
+       if (PP.length < 2 || "w" !== PP[0] || "b" !== PP[1]) return null;
+       if (2 === PP.length) return "load";
+       if (3 === PP.length || ":" !== PP[2]) return null;
+       let JP = 3;
+       for (; JP < PP.length && ":" !== PP[JP];) JP++;
+       return JP === PP.length ? "load" : SP(PP, JP + 1, "ahead") ? "ahead" : SP(PP, JP + 1, "reload") ? "reload" : "optional"
```

#### 6. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L106-L144` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L27-L31) · [Before (L106-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L106-L144)

```diff
-     function Ix(xx) {
-       let {
-         columnRef: px,
-         shown: gx = !0,
-         ...Px
-       } = xx;
-       const Ux = (0, Zx.useRef)(null),
-         {
-           before: fx,
-           after: zx
-         } = (0, lx.f)(Ux, "y");
-       return (0, Zx.useLayoutEffect)((() => {
-         const xx = Ux.current,
-           px = xx.querySelector(".ActiveMenuSideBarBodyTab");
-         if (!px || 0 === xx.clientHeight) return;
-         const gx = parseFloat(getComputedStyle(xx).scrollPaddingTop) || 0,
- ... (23 more removed lines; see GitHub link above)
+     function SP(PP, JP, RP) {
+       if (PP.length - JP !== RP.length) return !1;
+       for (let AP = 0; AP < RP.length; AP++)
+         if (PP[JP + AP] !== RP[AP]) return !1;
+       return !0
```

#### 7. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L161-L283` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L35-L38) · [Before (L161-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L161-L283)

```diff
-       let {
-         setApplySettingsCallback: px
-       } = xx;
-       const {
-         clientEscMenuOptions: gx
-       } = (0, Hx.p)(["clientEscMenuOptions"]), [Px, Ux] = (0, Zx.useState)(!1), [bx, Fx] = (0, Zx.useState)(!1), [fx, zx] = (0, Zx.useState)(6400), [sx, wx] = (0, Zx.useState)(3600), [Nx, lx] = (0, Zx.useState)(!1), [Ix, cx] = (0, Zx.useState)(!1);
- 
-       function vx(xx) {
-         const px = "screenshot" === xx ? Fx : Ux;
-         px(!0);
-         const gx = Nx ? "normals" : Ix ? "depth" : null;
-         Bx.devTools.downloadScene(xx, {
-           width: fx,
-           height: sx,
-           colouring: gx
-         }).catch((xx => {
- ... (107 more removed lines; see GitHub link above)
+       if (null === sP(PP) || 2 === PP.length) return null;
+       const JP = PP.indexOf(":", 3),
+         RP = -1 === JP ? PP.slice(3) : PP.slice(3, JP);
+       return Object.prototype.hasOwnProperty.call(AP.d, RP) ? RP : "other"
```

#### 8. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L305-L322` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L42-L43) · [Before (L305-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L305-L322)

```diff
-       let {
-         until: px,
-         className: gx
-       } = xx;
-       const {
-         t: Zx,
-         selectedLanguage: Px
-       } = (0, fx.D)(), Ux = new Date(px).toLocaleDateString((0, fx.o)(Px.code, Ex), {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       });
-       return (0, ax.jsx)("span", {
-         className: gx,
-         children: Zx(Ex, {
-           date: Ux
- ... (2 more removed lines; see GitHub link above)
+       const JP = "bloxd_wasm_";
+       return "bloxd_wasm" === PP ? "core" : PP.startsWith(JP) ? PP.slice(11) : PP
```

#### 9. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L331-L342` → after: `L47-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L47-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L47-L66) · [Before (L331-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L331-L342)

```diff
-       let {
-         preview: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, fx.D)(), Zx = (0, gp.i)(px, "store:retiredRankRefundText");
-       return (0, ax.jsx)(ax.Fragment, {
-         children: gx("store:retiredRankRefundText", {
-           time: Zx,
-           amount: px.premiumCurrency.toLocaleString()
-         })
-       })
+       return "load" === sP(PP)
+     }
+   },
+   6697: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => AP
+     });
+     const AP = {
+       bloxd_wasm: () => "c9b29bb8051f92b671f7034d5c522e04a6e028eb1f1731a7ed200b7f5f8ed8a1",
+       bloxd_wasm_client: () => "83f5b7b13745d576e1c494a92feba90187f2aabcb3f19007298c6c3781713cdb",
+       bloxd_wasm_workers: () => "b418c70f677b9af77d72d17ec14ddf4d04324b9ac55723904833c9a7d1a52d72",
+       bloxd_wasm_models: () => "ade2593cbc057db217b1cfeaa849b0147a7032addecf707e15bb39699124e986",
+       bloxd_wasm_webgpu: () => "795a4a9f0504d0a1da9655e39cbb0e396e8dcb58be8a203f6303c62731fb6bc9",
+       bloxd_wasm_webgl: () => "770485a895076e155dc13419bc6c818063663a6cd94e22cd762012eaee791213",
+       bloxd_wasm_webgl1: () => "fe0540a7df6f2dd02c1dba96fcd8a365b6db05bf3406f2ab729f864ce778b3d4",
+       bloxd_wasm_replay: () => "a4bd71eef0a1083decce27d1fee9939a63b17b6750b4ee50e88e54d61177247d",
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L346-L351` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L124) · [Before (L346-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L346-L351)

```diff
-       xp.NotificationProvider.showAlertPopup({
-         title: xx,
-         textOpts: px,
-         confirmText: "general:ok",
-         unlockPointerKey: "retiredRankRefund"
-       })
+       return PP === `function ${JP}() { [native code] }` || PP === `function ${JP}() {\n    [native code]\n}`
```

#### 11. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L355-L356` → after: `L132-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L132-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L132-L164) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L355-L356)

```diff
-       const Zx = px instanceof Rx.b ? px.errorMessageForUser : null;
-       null === Zx && console.error(`Retired rank refund: ${xx} failed:`, px), Pp(null !== Zx && void 0 !== Zx ? Zx : gx)
+       if (OP === mP && TP === HP && ! function() {
+           const PP = DP;
+           return aP >= xP && (hP(vP, jP, [PP]), aP = 0), PP[aP++] < 256 / pP
+         }()) return function(PP, JP, RP) {
+         return hP(PP, JP, RP ?? 0)
+       }(...arguments);
+       if (OP === iP || TP === ZP) return SP(PP, JP, RP);
+       let AP;
+       OP = iP;
+       try {
+         TP === LP && (TP = nP, TP = function() {
+           const PP = SP(fP, SP, []);
+           if (YP(PP, "apply")) return ZP;
+           if (null === SP(sP, /\(\.\.\.arguments\)/, [PP]) && null === SP(sP, /^function\s*\(\.\.\.[\w$]+\)/, [PP])) return ZP;
+           if ("function" !== typeof zP || "function" !== typeof GP || "function" !== typeof lP || "function" !== typeof wP || "function" !== typeof IP || "function" !== typeof vP || "function" !== typeof gP || !YP(SP(fP, GP, []), "call") || !YP(SP(fP, lP, []), "apply") || !YP(SP( … [truncated]
+           const JP = zP,
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L359-L403` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L168-L169) · [Before (L359-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L359-L403)

```diff
-     function bp(xx) {
-       let {
-         className: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, fx.D)(), [Px, Ux] = (0, Zx.useState)(!1);
-       return (0, ax.jsx)(kx.j, {
-         className: px,
-         loading: Px,
-         analyticsClick: {
-           id: "store.retired_rank_refund"
-         },
-         onClick: () => {
-           Ux(!0), async function() {
-             let xx;
- ... (29 more removed lines; see GitHub link above)
+     function oP() {
+       return (XP === SP ? 0 : 3) + OP
```

#### 13. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L417-L419` → after: `L172-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L172-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L172-L222) · [Before (L417-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L417-L419)

```diff
-     function Np(xx, px) {
-       return null !== px && void 0 !== px ? px : zp.n[xx]
-     }
+     function NP() {
+       const PP = oP();
+       return XP = SP, PP
+     }
+ 
+     function cP(PP) {
+       XP = PP >= 3 ? rP : SP, OP = PP % 3
+     }
+     const FP = Function.prototype.toString,
+       kP = Object.getOwnPropertyDescriptor,
+       qP = Object.prototype.hasOwnProperty,
+       eP = RegExp.prototype.exec,
+       dP = TextEncoder.prototype.encodeInto,
+       KP = String.prototype.startsWith,
+       BP = Number.prototype.toString,
+       QP = WeakMap.prototype.get,
+ ... (35 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L421-L426` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L224) · [Before (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L421-L426)

```diff
-     function lp(xx, px) {
-       let {
-         store: gx,
-         managementUrl: Zx
-       } = xx;
-       if (!(0, zp.h)(gx)) return null;
+     function yJ(PP, JP, RP) {
```

#### 15. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L428-L452` → after: `L226-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L226-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L226-L230) · [Before (L428-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L428-L452)

```diff
-         store: gx,
-         url: gx === px || !(0, kp.b)(px) ? Np(gx, Zx) : null
-       }
-     }
-     async function Ip() {
-       try {
-         return function(xx) {
-           const px = new Map;
-           for (const {
-               store: gx,
-               status: Zx,
-               autoRenewStatus: Px,
-               managementUrl: Ux
-             }
-             of Object.values(xx.subscriptions)) !(0, zp.h)(gx) || (0, zp.l)(Zx) || "willNotRenew" === Px || px.has(gx) || px.set(gx, Np(gx, Ux));
-           return Array.from(px, (xx => {
- ... (9 more removed lines; see GitHub link above)
+         code: PP,
+         holder: JP,
+         key: RP,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${RP}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 16. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L463-L472` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L234-L235) · [Before (L463-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L463-L472)

```diff
-     function op(xx, px, gx) {
-       const Zx = ix.m[(0, ix.i)(ix.m, px)],
-         Px = void 0 === Zx ? void 0 : (0, vp.d)(xx.entitlements, Zx.entitlementId);
-       return void 0 === Px || null === Px.expiresAt || (0, zp.e)(Px) <= gx ? null : Px.willRenew && null === Px.billingIssueDetectedAt ? {
-         renews: !0,
-         at: Math.max(Px.expiresAt, gx)
-       } : {
-         renews: !1,
-         at: (0, zp.e)(Px)
-       }
+     function zJ() {
+       return vJ
```

#### 17. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L474-L479` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L237-L238) · [Before (L474-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L474-L479)

```diff
-     var Lp = gx(4253);
-     const Tp = {
-       cancel: !1,
-       resume: !1,
-       manage: !1
-     };
+     const pJ = vJ?.Instance.prototype,
+       xJ = vJ?.Memory.prototype;
```

#### 18. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L482-L484` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L241) · [Before (L482-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L482-L484)

```diff
-       (0, dp.c)({
-         titleKey: "payments:logInToManageSubscription"
-       })
+       return xJ
```

#### 19. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L486-L494` → after: `L243-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L243-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L243-L253) · [Before (L486-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L486-L494)

```diff
-     async function Hp() {
-       try {
-         var xx;
-         const {
-           offering: px
-         } = await (0, ap.getBillingClient)().getOfferings((0, rx.n)(ix.d.id).placementId);
-         return null !== (xx = null === px || void 0 === px ? void 0 : px.packages.find(Lp.isPricedPackage)) && void 0 !== xx ? xx : null
-       } catch (px) {
-         return console.warn("Billing: loading the rank plan's price failed:", px), null
+     let HJ, ZJ;
+     try {
+       const PP = globalThis.crypto,
+         JP = PP?.subtle;
+       HJ = PP ? gJ(PP) : void 0, ZJ = JP ? gJ(JP) : void 0
+     } catch {}
+ 
+     function nJ(PP, JP) {
+       for (let RP = PP; void 0 !== RP && null !== RP; RP = gJ(RP)) {
+         const PP = fJ(RP, JP);
+         if (PP) return PP
```

#### 20. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L499-L551` → after: `L312-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L312-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L312-L318) · [Before (L499-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L499-L551)

```diff
-       const {
-         userContext: px
-       } = (0, vx.c)(), {
-         superRankInfo: gx
-       } = px, Px = (0, fp.usePurchasesAllowed)(), Ux = (0, ux.Rc)(gx), bx = xx && Px && (Ux || px.ranksMayChange), [Fx, fx] = (0, Zx.useState)(null), [zx, kx] = (0, Zx.useState)(!1), [sx, ax] = (0, Zx.useState)(!1), [wx, Nx] = (0, Zx.useState)(null);
-       (0, Zx.useEffect)((() => {
-         if (!bx) return;
-         let xx = !1;
-         const gx = () => {
-           Promise.all([(0, ap.getBillingClient)().getSubscriptions(), Hp()]).then((gx => {
-             let [Zx, Px] = gx;
-             xx || (fx({
-               for: px,
-               answer: Zx,
-               pkg: Px
-             }), kx(!1))
- ... (37 more removed lines; see GitHub link above)
+       let JP;
+       try {
+         const RP = IJ(globalThis, PP);
+         JP = "function" === typeof RP ? RP.prototype : void 0
+       } catch {}
+       return () => JP
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L553-L594` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L320-L321) · [Before (L553-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L553-L594)

```diff
-       function cx(xx) {
-         xx instanceof cp.b && "loginRequired" === xx.code ? Cp() : Nx(function(xx) {
-           return xx instanceof cp.b && "storeUnavailable" === xx.code ? (console.warn("Billing: the store didn't take a subscription change:", xx), "store:subscriptionStoreUnavailable") : xx instanceof cp.b && "subscriptionActionUnavailable" === xx.code ? (console.warn("Billing:  … [truncated]
-         }(xx))
-       }
-       return {
-         subscription: lx,
-         loadFailed: bx && Ux && zx,
-         busy: sx,
-         errorKey: wx,
-         change: async function(xx, gx) {
-           if (null === lx || sx || Ix()) return;
-           if (void 0 !== gx && !await gx()) return;
-           ax(!0), Nx(null);
-           const Zx = (0, ap.getBillingClient)();
-           try {
- ... (26 more removed lines; see GitHub link above)
+     function hJ(PP, JP, RP) {
+       return RP.map((RP => yJ(PP, JP, RP)))
```

#### 22. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L596` → after: `L323-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L323-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L323-L331) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L596)

```diff
-     var ep = gx(4477);
+     const aJ = yJ("rx", TJ("HTMLCanvasElement"), "getContext"),
+       YJ = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       iJ = {
+         webgpu: [...hJ("gd", TJ("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...hJ("gq", TJ("GPUQueue"), ["submit", "writeBuffer"]), ...hJ("ge", TJ("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...hJ("gp", TJ("GPURenderPassEncoder … [truncated]
+         webgl: [...hJ("g2", TJ("WebGL2RenderingContext"), [...YJ, "drawArraysInstanced", "drawElementsInstanced"]), aJ],
+         webgl1: [...hJ("g1", TJ("WebGLRenderingContext"), YJ), aJ]
+       };
+     let WJ = [];
+     const mJ = new WeakMap;
```

#### 23. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L599-L603` → after: `L334-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L334-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L334-L339) · [Before (L599-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L599-L603)

```diff
-       return new Date(xx).toLocaleDateString(px, {
-         year: "numeric",
-         month: "short",
-         day: "numeric"
-       })
+       const RP = NP();
+       try {
+         XP(wJ, mJ, [PP, JP])
+       } finally {
+         cP(RP)
+       }
```

#### 24. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L607` → after: `L343-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L343-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L343-L352) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L607)

```diff
-       var px;
+       try {
+         const JP = yR(PP),
+           RP = XP(lJ, mJ, [JP]);
+         return RR(RP, PP) ? XJ(PP, !0) : `${XJ(PP,!1)}${uP(RP??JP)}`
+       } catch {
+         return `${XJ(PP,!1)}${uP(void 0)}`
+       }
+     }
+ 
+     function XJ(PP, JP) {
```

#### 25. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L609-L610` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L354-L355) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L609-L610)

```diff
-         showing: gx,
-         className: Zx
+         code: RP,
+         key: AP
```

#### 26. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L612-L709` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L357) · [Before (L612-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L612-L709)

```diff
-       const {
-         t: Px,
-         selectedLanguage: Ux
-       } = (0, fx.D)(), {
-         subscription: zx,
-         loadFailed: sx,
-         busy: wx,
-         errorKey: Nx,
-         change: lx,
-         openManagePage: Ix
-       } = Bp(gx);
-       if (sx) return (0, ax.jsx)("div", {
-         className: bx()("RankSubscriptionManage SmallTextBold RankSubscriptionManageError", Zx),
-         children: Px("store:subscriptionLoadFailed")
-       });
-       if (null === zx) return null;
- ... (82 more removed lines; see GitHub link above)
+       return `wh:${RP}${JP?"-dbg":""}:${AP}`
```

#### 27. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L716-L750` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L361) · [Before (L716-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L716-L750)

```diff
-       const {
-         t: px,
-         selectedLanguage: gx
-       } = (0, fx.D)(), {
-         userContext: Px
-       } = (0, vx.c)(), {
-         superRankInfo: Ux
-       } = Px, bx = (0, fp.usePurchasesAllowed)(), Fx = xx && ((0, ux.Rc)(Ux) || Px.ranksMayChange) && bx, {
-         accountId: zx,
-         data: kx
-       } = (0, Qp.g)(np.c, Fx);
-       if ((0, Zx.useEffect)((() => {
-           if (Fx) return np.c.watchAccount(), Yp.e.addRefetchListener("billing", ((xx, px) => {
-             "reconnected" === xx ? np.c.refreshAfterReconnect(px) : np.c.refresh()
-           }))
-         }), [Fx]), !Fx || !(0, ux.Rc)(Ux) || null === kx || zx !== Px.whamm) return null;
- ... (19 more removed lines; see GitHub link above)
+       return Object.values(iJ).flatMap((JP => JP.map((JP => XJ(JP, PP)))))
```

#### 28. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L752-L753` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L363-L365) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L752-L753)

```diff
-     var Wp = gx(4611),
-       tp = gx(4637);
+     const NJ = new Set(oJ(!0)),
+       cJ = new Set([...oJ(!1), ...NJ]),
+       FJ = XJ(aJ, !1);
```

#### 29. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L756-L787` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L368) · [Before (L756-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L756-L787)

```diff
-       let {
-         subscribable: px,
-         days: gx,
-         price: Px,
-         buying: Ux,
-         onBuyDays: bx
-       } = xx;
-       const {
-         t: Fx
-       } = (0, fx.D)(), [zx, sx] = (0, Zx.useState)(fp.subscriptionsSold), wx = px && zx;
-       return (0, ax.jsxs)(ax.Fragment, {
-         children: [px && (0, ax.jsx)("div", {
-           className: "AccountSettingsSuperRankSubscribe",
-           children: (0, ax.jsx)(tp.b, {
-             onOfferedChange: sx,
-             source: "accountSettings"
- ... (16 more removed lines; see GitHub link above)
+       WJ = iJ[PP]
```

#### 30. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L796-L849` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L372-L376) · [Before (L796-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L796-L849)

```diff
-       let {
-         showing: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, fx.D)(), {
-         data: Zx,
-         failed: Px
-       } = (0, Qp.g)(Sp.d, px);
-       return 0 === (null === Zx || void 0 === Zx ? void 0 : Zx.length) || null === Zx && !Px ? null : (0, ax.jsxs)("div", {
-         className: "SettingBox AccountSettingsPaymentHistory",
-         children: [(0, ax.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: gx("paymentHistory:title")
-         }), null === Zx && Px && (0, ax.jsx)("div", {
-           className: "AccountSettingsPaymentHistoryError",
- ... (38 more removed lines; see GitHub link above)
+       const JP = NP();
+       try {
+         return eJ(PP) || eJ(PJ(PP))
+       } finally {
+         cP(JP)
```

#### 31. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L851` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L378) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L851)

```diff
-     };
+     }
```

#### 32. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L854-L886` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L381) · [Before (L854-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L854-L886)

```diff
-       let {
-         warning: px,
-         subscriptions: gx
-       } = xx;
-       const {
-         t: Zx
-       } = (0, fx.D)();
-       return null !== gx && 0 === gx.length ? (0, ax.jsx)(ax.Fragment, {
-         children: Zx(px)
-       }) : (0, ax.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [Zx(px), null === gx && (0, ax.jsx)("div", {
-           className: "DeleteAccountSubtitleNote",
-           children: Zx("auth:deleteAccountSubscriptionsLoadFailed")
-         }), null !== gx && (0, ax.jsxs)(ax.Fragment, {
-           children: [(0, ax.jsx)("div", {
- ... (17 more removed lines; see GitHub link above)
+       return XP(GJ, cJ, [PP])
```

#### 33. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L890-L909` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L385) · [Before (L890-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L890-L909)

```diff
-       let {
-         deletion: px
-       } = xx;
-       const {
-         t: gx,
-         selectedLanguage: Zx
-       } = (0, fx.D)(), Px = xx => null === xx ? "" : (0, fx.f)(Zx.code, px.message, xx, {
-         dateStyle: "medium"
-       });
-       return (0, ax.jsxs)("div", {
-         className: "DeleteAccountSubtitle",
-         children: [gx(px.message, {
-           date: Px(px.erasesAt),
-           until: Px(px.keptUntil),
-           reviewDate: Px(px.reviewAt)
-         }), (0, ax.jsx)("div", {
- ... (4 more removed lines; see GitHub link above)
+       return new Set(DJ.filter((JP => JP.tier === PP)).map((PP => `wh:${PP.code}`)))
```

#### 34. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L911` → after: `L387-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L387-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L387-L390) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L911)

```diff
-     var Pg = gx(6303);
+     const KJ = dJ("punished"),
+       BJ = !1,
+       QJ = new Set(JJ.c),
+       CJ = dJ("weighted");
```

#### 35. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L914-L1000` → after: `L393-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L393-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L393-L398) · [Before (L914-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L914-L1000)

```diff
-       let {
-         showing: px
-       } = xx;
-       const {
-         userContext: gx,
-         isUserContextUpdating: Px
-       } = (0, vx.c)(), {
-         t: Ux
-       } = (0, fx.D)(), [bx, Fx] = (0, Zx.useState)(!1), [zx, sx] = (0, Zx.useState)(null), [wx, Nx] = (0, Zx.useState)(null), lx = (0, Zx.useRef)(px);
-       (0, Zx.useEffect)((() => (lx.current = px, () => {
-         lx.current = !1
-       })), [px]);
-       const Ix = Px || bx,
-         cx = bx || Px && (null === wx || void 0 === wx ? void 0 : wx.account) === gx.whamm;
-       return (0, ax.jsxs)("div", {
-         className: "AccountSettingsDeleteAccountButtonContainer",
- ... (71 more removed lines; see GitHub link above)
+       const JP = NP();
+       try {
+         return tJ(PJ(PP))
+       } finally {
+         cP(JP)
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1003-L1006` → after: `L401-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L401-L402) · [Before (L1003-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1003-L1006)

```diff
-     function bg(xx, px) {
-       return (0, yx.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : xx ? "auth:deleteAccountLossWarning" : px ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
-     }
-     async function Fg(xx) {
+     function UJ(PP) {
+       const JP = NP();
```

#### 37. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1008-L1015` → after: `L404-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L404-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L404-L406) · [Before (L1008-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1008-L1015)

```diff
-         const {
-           accountCreatedAt: px
-         } = await (0, sp.k)(Sx.e.getPlayerProfile(xx, {
-           lowerCaseName: xx.getPlayerName().toLowerCase()
-         }), 5e3, "The player's profile got no answer in 5 s");
-         return null !== px && Date.now() - px >= 7 * ux.h
-       } catch (px) {
-         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", px), !0
+         return PJ(PP)
+       } finally {
+         cP(JP)
```

#### 38. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1023-L1074` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L411) · [Before (L1023-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1023-L1074)

```diff
-       let {
-         showing: px
-       } = xx;
-       const {
-         t: gx
-       } = (0, fx.D)(), {
-         data: Zx,
-         failed: Px
-       } = (0, Qp.g)(fg.b, px), Ux = null === Zx ? null : (0, fg.f)(Zx);
-       return (0, ax.jsxs)("div", {
-         className: "SettingBox BlockedAndIgnoredPlayers",
-         children: [(0, ax.jsx)("div", {
-           className: "AccountSettingsLabel",
-           children: gx("settingsMenu:blockedAndIgnoredPlayers")
-         }), null === Ux && !Px && (0, ax.jsx)(Tx.e, {}), null === Ux && Px && (0, ax.jsxs)("div", {
-           className: "BlockedAndIgnoredPlayersError",
- ... (36 more removed lines; see GitHub link above)
+       return XP(GJ, CJ, [PP])
```

#### 39. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1150-L1151` → after: `L414-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L414-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L414-L419) · [Before (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1150-L1151)

```diff
-       function Qp(xx) {
-         xx !== hx && ((0, Ox.m)(xx) ? (xx = (0, Ox.p)(xx), Bx(zx("homePage:nameCharacters"))) : Bx(null), dp.current && (dp.current.value = xx), nx(xx))
+     function bJ(PP) {
+       const JP = NP();
+       try {
+         return VJ(PP)
+       } finally {
+         cP(JP)
```

#### 40. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1412-L1421` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L423-L424) · [Before (L1412-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1412-L1421)

```diff
-     function Yg() {
-       const {
-         t: xx
-       } = (0, fx.D)();
-       return (0, cg.g)("localPlayerAlive") ? (0, ax.jsx)(vg.b, {
-         icon: "camera-alt",
-         title: xx("screenshotMode:title"),
-         sub: xx("screenshotMode:entrySub"),
-         onClick: dg.e
-       }) : null
+     function VJ(PP) {
+       return XP(GJ, QJ, [PP])
```

#### 41. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1628-L1690` → after: `L427-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L427-L428) · [Before (L1628-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1628-L1690)

```diff
-     function eg() {
-       const {
-         t: xx
-       } = (0, fx.D)(), px = (0, Hg.c)(), {
-         mobilePushNotificationsCanAsk: gx
-       } = (0, Hx.p)(["mobilePushNotificationsCanAsk"]), [Px, Ux] = (0, Zx.useState)(null), [bx, Fx] = (0, Zx.useState)(!1), [zx, sx] = (0, Zx.useState)(null), [wx, Nx] = (0, Zx.useState)(!1), lx = (0, Zx.useCallback)((() => {
-         (0, Tg.b)().then((xx => {
-           px.current && (Ux(xx), Fx(!1))
-         })).catch((xx => {
-           console.error("Failed to load push notification targets:", xx), px.current && Fx(!0)
-         }))
-       }), [px]), Ix = (0, Zx.useCallback)((() => {
-         (0, Cg.e)().then((xx => {
-           px.current && sx((() => xx))
-         }))
-       }), [px]);
- ... (47 more removed lines; see GitHub link above)
+     function EJ(PP) {
+       return (0, RJ.c)(PP) || XP(GJ, KJ, [PP])
```

#### 42. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1694-L1705` → after: `L432-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L432-L437) · [Before (L1694-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1694-L1705)

```diff
-       return async function(xx) {
-         if (xx.remindersOn || (0, Hx.g)(Hx.e.get("gameState"))) return null;
-         const px = await Qg();
-         if (null !== Jg.e.getItem(px)) return null;
-         const [gx, Zx] = await Promise.all([(0, Cg.e)().catch((xx => (console.error("Couldn't tell whether this device can take push notifications:", xx), null))), Wg()]);
-         if (null === gx && !Zx) return null;
-         if (null !== gx && ((0, yg.d)() || (0, Cg.h)())) return null;
-         return {
-           askedKey: px,
-           requester: gx
-         }
-       }(xx).catch((xx => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", xx), null)))
+       const JP = NP();
+       try {
+         return EJ(PP) || VJ(PP)
+       } finally {
+         cP(JP)
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1708-L1719` → after: `L440-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L440-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L440-L446) · [Before (L1708-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1708-L1719)

```diff
-     function Wg() {
-       return (0, Tg.b)().then((xx => xx.app + xx.browser + xx.msnPlay > 0), (xx => (console.error("Couldn't tell where push notifications reach this account:", xx), !0)))
-     }
-     async function tg(xx) {
-       const px = (0, Xg.s)({
-           remindersOn: !0
-         }),
-         gx = null === xx ? Promise.resolve() : xx(),
-         [Zx, Px] = await Promise.allSettled([px, gx]);
-       "rejected" === Zx.status && console.error("Failed to turn on Lucky Skin Block reminders:", Zx.reason), "rejected" === Px.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Px.reason), "rejected" !== Zx.status && "rejected" !== Px … [truncated]
-         translationKey: "dailyDrop:remindFailed"
-       })
+     function PR(PP) {
+       const JP = NP();
+       try {
+         return (0, RJ.c)(PP) || BJ && EJ(PP)
+       } finally {
+         cP(JP)
+       }
```

#### 44. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1746` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L449) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1746)

```diff
-     function Mg(xx) {
+     function JR(PP, JP) {
```

#### 45. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1748-L1749` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L451) · [Before (L1748-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1748-L1749)

```diff
-         setting: px,
-         value: gx
+         isGetter: RP
```

#### 46. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1751-L1784` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L453-L454) · [Before (L1751-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1751-L1784)

```diff
-       const {
-         t: Px
-       } = (0, fx.D)(), Ux = (0, Hg.c)(), [Fx, zx] = (0, Zx.useState)(null), [kx, sx] = (0, Zx.useState)(!1), [wx, Nx] = (0, Zx.useState)(null);
-       return (0, Zx.useEffect)((() => {
-         "remindersOn" === px && (0, Cg.e)().then((xx => {
-           Ux.current && Nx((() => xx))
-         }), (xx => {
-           console.error("Couldn't tell whether this device can take push notifications:", xx)
-         }))
-       }), [px, Ux]), (0, ax.jsx)(Cx.b, {
-         className: bx()({
-           DailyDropSettingFailed: kx
-         }),
-         label: Px(Vg[px].label),
-         checked: null !== Fx && void 0 !== Fx ? Fx : gx,
-         note: kx ? Px("dailyDrop:settingFailed") : void 0,
- ... (18 more removed lines; see GitHub link above)
+       const AP = fJ(PP, RP ? "get" : "value");
+       return void 0 === AP ? void 0 : AP.value
```

#### 47. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1840-L1875` → after: `L457-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L457-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L457-L462) · [Before (L1840-L1875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1840-L1875)

```diff
-     function ZZ() {
-       const {
-         t: xx
-       } = (0, fx.D)(), {
-         clientEscMenuOptions: px
-       } = (0, Hx.p)(["clientEscMenuOptions"]), gx = (0, gZ.o)(xZ.r), Px = (0, Zx.useRef)({
-         landscape: !1,
-         portrait: !1
-       });
-       Px.current.landscape ||= (0, pZ.e)(), Px.current.portrait ||= (0, pZ.i)();
-       const Ux = function(xx, px, gx) {
-         return xx ? px ? ["portrait", "landscape"] : ["portrait"] : gx ? ["landscape", "portrait"] : ["landscape"]
-       }(gx, Px.current.landscape, Px.current.portrait);
-       return (0, ax.jsx)(ax.Fragment, {
-         children: Ux.map((gx => {
-           const Zx = function(xx) {
- ... (20 more removed lines; see GitHub link above)
+     function RR(PP, JP) {
+       let {
+         isConstructor: RP,
+         native: AP
+       } = JP;
+       return "function" === typeof PP && (!(!RP && XP(SJ, PP, ["prototype"])) && null !== XP(sJ, AP, [XP(AJ, PP, [])]))
```

#### 48. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1886-L1887` → after: `L465-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L465-L468) · [Before (L1886-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1886-L1887)

```diff
-     function zZ(xx) {
-       return fZ.has(xx) ? hx.gameBridge.lookup("sL", null) : null
+     function AR(PP, JP) {
+       return RR(PP, yJ("", (() => {}), JP, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 49. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1890-L1893` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L480-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L480-L485) · [Before (L1890-L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1890-L1893)

```diff
-     function kZ(xx) {
-       if (!(0, Rg.P)(Hx.e.get("clientEscMenuOptions")[xx])) return Hx.e.get("clientEscMenuOptions")[xx];
-       const px = zZ(xx);
-       return null !== px ? px[fZ.get(xx)] : Jg.e.getItem(xx)
+     function gR() {
+       try {
+         return globalThis.WebAssembly === vJ
+       } catch {
+         return !1
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1896-L1897` → after: `L488-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L488-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L488-L511) · [Before (L1896-L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1896-L1897)

```diff
-     function sZ(xx, px, gx) {
-       return null !== gx && xx >= px && gx > xx
+     function jR(PP) {
+       try {
+         return function(PP) {
+           const {
+             holder: JP,
+             key: RP,
+             onNamespace: AP,
+             inSecureContext: fP
+           } = PP, sP = JP(), SP = nJ(sP, RP);
+           if (!SP) return !(fP && !0 === globalThis.isSecureContext);
+           const GP = JR(SP, PP);
+           if (!RR(GP, PP)) return !1;
+           if (AP) {
+             const JP = globalThis.WebAssembly;
+             if (JP !== sP && null !== JP && ("object" === typeof JP || "function" === typeof JP)) {
+               const AP = IJ(JP, RP);
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1901-L1916` → after: `L515-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L515-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L515-L521) · [Before (L1901-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1901-L1916)

```diff
-       let px, gx = null;
-       const Zx = {
-         own(Zx) {
-           const Px = function(xx, px) {
-             if ((0, Rg.P)(Jg.e.getItem(xx))) return null;
-             const gx = "vertical" === fZ.get(xx) ? 1 : 0;
-             return (0, UZ.e)((0, bZ.c)()[gx], px[gx], (0, Sg.h)(px)[gx])
-           }(xx, Zx);
-           return void 0 !== px && Px === px || (gx = Px), gx
-         },
-         toSave(xx, gx, Px) {
-           const Ux = Zx.own(Px);
-           return px = sZ(xx, gx, Ux) ? Ux : xx, px
-         }
-       };
-       return Zx
+       const JP = `wh:${PP.code}`;
+       if ("punished" === PP.tier) return JP;
+       try {
+         return `${JP}${uP(yR(PP))}`
+       } catch {
+         return `${JP}${uP(void 0)}`
+       }
```

#### 52. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1919-L1923` → after: `L524-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L524-L527) · [Before (L1919-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1919-L1923)

```diff
-     function wZ(xx, px, gx) {
-       return Zx => {
-         const Px = px.own(gx);
-         return sZ(Zx, xx, Px) ? `\u2066${`${Px}\xa0\u2192\xa0${Zx}`}\u2069` : String(Zx)
-       }
+     function yR(PP) {
+       const JP = nJ(PP.holder(), PP.key),
+         RP = void 0 === JP ? void 0 : JR(JP, PP);
+       return PP.onNamespace && !gR() && RR(RP, PP) ? IJ(globalThis.WebAssembly, PP.key) : RP
```

#### 53. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1926-L1931` → after: `L530-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L530-L531) · [Before (L1926-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1926-L1931)

```diff
-     function NZ(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : px;
-       if ("useTouchControls" === xx) return void(0, FZ.e)(px);
-       xx in Hx.e.get("clientEscMenuOptions") && Hx.e.setClientEscMenuOptions({
-         [xx]: px
-       });
+     function zR(PP) {
+       if (EJ(PP)) return 5;
```

#### 54. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L1933-L1936` → after: `L533-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L533-L535) · [Before (L1933-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L1933-L1936)

```diff
-       null !== Zx && hx.gameBridge.send("setChunkAddDistance", {
-         ...Zx,
-         [fZ.get(xx)]: px
-       }), Jg.e.setItem(xx, gx)
+       return tJ(JP) ? 4 : VJ(PP) ? 3 : eJ(JP) ? function(PP) {
+         return XP(GJ, NJ, [PP])
+       }(JP) ? -1 : JP === FJ ? 0 : 1 : 2
```

#### 55. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3370-L3494` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L541-L542) · [Before (L3370-L3494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L3370-L3494)

```diff
-         vU = xx, nU() !== px && oU()
-       }))), nU()
-     }
- 
-     function TU(xx) {
-       const {
-         maxAttachments: px,
-         contentTypes: gx
-       } = function(xx) {
-         return xx ? {
-           maxAttachments: 2,
-           contentTypes: rP
-         } : {
-           maxAttachments: 5,
-           contentTypes: mP
-         }
- ... (109 more removed lines; see GitHub link above)
+         return TP === LP || TP === HP ? (XP = rP, OP = WP) : XP = SP, PP
+       }();
```

#### 56. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3496-L3533` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L544-L553) · [Before (L3496-L3533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L3496-L3533)

```diff
-         if (!1 === vU || dU) return {
-           ok: !1,
-           reason: "disabled"
-         };
-         const gx = {
-             ...xx,
-             text: xx.text.trim(),
-             files: [...xx.files]
-           },
-           Zx = HU(gx, CU());
-         if (null !== Zx) return {
-           ok: !1,
-           reason: "refused",
-           refusal: Zx
-         };
-         const Px = gx.files.map((xx => ({
- ... (22 more removed lines; see GitHub link above)
+         if (null === fR || !EJ(fR)) {
+           const PP = function() {
+             if (void 0 === vJ) return null;
+             let PP = gR() ? null : "wh:wa";
+             const JP = JP => {
+               null !== JP && (null === PP || zR(JP) > zR(PP)) && (PP = JP)
+             };
+             for (let RP = 0; RP < DJ.length; RP++) {
+               const PP = DJ[RP];
+               void 0 === PP || jR(PP) || JP(vR(PP))
```

#### 57. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3535-L3550` → after: `L555-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L555-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L555-L562) · [Before (L3535-L3550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L3535-L3550)

```diff
-           }(bx)
-         } catch (px) {
-           return eU(px)
-         }
-         const fx = !0 === Fx.attachmentsRefused,
-           zx = fx ? [] : await BU(Array.isArray(Fx.uploads) ? Fx.uploads : [], gx.files);
-         return {
-           ok: !0,
-           reportId: String(Fx.reportId),
-           attachmentsFailed: zx.length,
-           attachmentsRefused: fx
-         }
-       } catch (gx) {
-         return console.warn("A player report couldn't be sent", gx instanceof Error ? gx.name : ""), {
-           ok: !1,
-           reason: "failed"
+             JP((0, JJ.m)());
+             for (let RP = 0; RP < WJ.length; RP++) {
+               const PP = WJ[RP];
+               void 0 === PP || jR(PP) || JP(rJ(PP))
+             }
+             return PP
+           }();
+           (null === fR || null !== PP && zR(PP) > zR(fR)) && (fR = PP)
```

#### 58. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3552-L3587` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L564-L565) · [Before (L3552-L3587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L3552-L3587)

```diff
-       }
-     }
-     var DU = gx(4507);
-     const JU = {
-       kind: "bug",
-       categories: {
-         bug: null,
-         feedback: null
-       },
-       severities: {
-         bug: "minor",
-         feedback: null
-       },
-       text: "",
-       game: ""
-     };
- ... (20 more removed lines; see GitHub link above)
+       } finally {
+         cP(PP)
```

#### 59. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3592-L3599` → after: `L570-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L570-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L570-L574) · [Before (L3592-L3599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L3592-L3599)

```diff
-       QU = function(xx) {
-         let {
-           categories: px,
-           text: gx,
-           game: Zx
-         } = xx;
-         return null === px.bug && null === px.feedback && "" === gx && "" === Zx
-       }(xx) ? JU : xx, KU = null !== px && void 0 !== px ? px : tU()
+       if ("load" === JP) return void(sR ??= (0, RJ.k)(PP, JP));
+       const RP = (0, RJ.k)(PP, JP);
+       for (let AP = 0; AP < GR; AP++)
+         if (SR[AP] === RP) return;
+       GR < wR && (SR[GR++] = RP)
```

#### 60. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3603-L3683` → after: `L578-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L578-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L578-L593) · [Before (L3603-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L3603-L3683)

```diff
-       QU = JU, KU = null
-     }
-     const SU = {
-         bug: "feedback:kindBug",
-         feedback: "feedback:kindFeedback"
-       },
-       uU = {
-         performance: "feedback:bugPerformance",
-         connection: "feedback:bugConnection",
-         gameplay: "feedback:bugGameplay",
-         controls: "feedback:bugControls",
-         graphics: "feedback:bugGraphics",
-         ui: "feedback:bugUi",
-         audio: "feedback:bugAudio",
-         account: "feedback:bugAccount",
-         shop: "feedback:bugShop",
- ... (65 more removed lines; see GitHub link above)
+       let PP = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== sR) return sR;
+       if (PP && pR(), null !== fR) return fR;
+       if (void 0 === vJ) return "wn:unsupported";
+       const JP = (0, AP.o)();
+       return null === JP ? function(PP) {
+         if (0 === GR) return null;
+         if (PP || null === lR) {
+           let PP = 0;
+           try {
+             PP = (jJ() / IR | 0) % GR
+           } catch {}
+           lR = SR[PP] ?? SR[0]
+         }
+         return lR
+       }(PP) : `wn:${JP}`
```

#### 61. `bundles/bloxd.io/chunks/js/101.js` (Changed code · before: `L3685-L15176` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-560447759479365adebbef4417c855db5619876af6abc240e04a965e7fd8a8b8) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/101.js#L595) · [Before (L3685-L15176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/101.js#L3685-L15176)

```diff
- 
-     function Pb(xx, px) {
-       return xx.contentTypes.some((xx => xx === px))
-     }
- 
-     function Ub(xx) {
-       let {
-         files: px,
-         onChange: gx,
-         limits: Px,
-         disabled: Ux
-       } = xx;
-       const {
-         t: bx
-       } = (0, fx.D)(), zx = (0, Zx.useRef)(null), [sx, wx] = (0, Zx.useState)(null), Nx = RU(Px);
-       return (0, ax.jsxs)("div", {
- ... (11476 more removed lines; see GitHub link above)
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/102.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/102.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4)

#### 1. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L2)

```diff
- export const ids = [102];
+ export const ids = [102, 254];
```

#### 2. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L4)

```diff
-   8810: (xx, px, gx) => {
+   36932: (PP, JP, RP) => {
```

#### 3. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L6)

```diff
-       AdinPlaySdkAdaptor: () => sx
+       EverythingMenu: () => nv
```

#### 4. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L8-L12` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L8-L17) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L8-L12)

```diff
-     var Zx = gx(1622),
-       Px = gx(1412),
-       Ux = gx(917),
-       bx = gx(5011),
-       Fx = gx(5014);
+     var AP = RP(71),
+       fP = RP(93),
+       sP = RP(1337),
+       SP = RP.n(sP),
+       GP = RP(1706),
+       lP = RP(1442),
+       wP = RP(2623),
+       IP = RP(1784),
+       gP = RP(1348),
+       jP = RP(1536);
```

#### 5. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L15-L18` → after: `L20-L11715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L20-L11715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L20-L11715) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L15-L18)

```diff
-       let px = 0;
-       xx("addEventListener", 2, ((xx, gx) => {
-         if (!gx) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === xx.gdprApplies && (0, bx.noteNoGdprChoiceComing)();
+       return !!PP.iconElement || !!PP.faIcon
+     }
+ 
+     function yP(PP) {
+       let {
+         items: JP,
+         link: RP,
+         onClick: AP,
+         selectedItemId: fP,
+         className: sP,
+         padStartsOnTab: yP = !0
+       } = PP;
+       const {
+         t: zP
+       } = (0, lP.A)(), pP = (0, gP.o)(), xP = [];
+       for (const SP of JP) {
+ ... (11680 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L20-L21` → after: `L11717-L11730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R11717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L11717-L11730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L11717-L11730) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L20-L21)

```diff
-           const px = "useractioncomplete" === xx.eventStatus || "tcloaded" === xx.eventStatus && !!xx.tcString;
-           return xx.gdprApplies && px ? Fx.c.every((px => !0 === xx.purpose.consents[px])) : null
+           const JP = PP.getBoundingClientRect();
+           let RP = 1 / 0,
+             AP = -1 / 0;
+           for (const fP of PP.querySelectorAll(".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)")) {
+             const PP = fP.getBoundingClientRect();
+             if (PP.right > JP.left && PP.left < JP.right && PP.bottom > JP.top && PP.top < JP.bottom) {
+               const PP = Number(fP.getAttribute("data-tier"));
+               RP = Math.min(RP, PP - 1), AP = Math.max(AP, PP + 1)
+             }
+           }
+           return {
+             from: RP,
+             to: AP
+           }
```

#### 7. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L23-L27` → after: `L11732-L14539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R11732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L11732-L14539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L11732-L14539) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L23-L27)

```diff
-         if (null === Zx) return;
-         const Px = ++px;
-         if (!Zx) return void(0, bx.updateAnalyticsConsent)(!1);
-         const Ux = window.__tcfapi;
-         Ux ? Ux("getNonIABVendorConsents", 2, ((xx, gx) => {
+         YP((PP => JP.from >= PP.from && JP.to <= PP.to ? PP : {
+           from: Math.min(PP.from, JP.from),
+           to: Math.max(PP.to, JP.to)
+         }))
+       }), [hP, fP.placeholder]);
+       const mP = yP.tierCount;
+       (0, Nj.e)((() => {
+         let PP, JP = Math.ceil(mP / qj),
+           RP = 0;
+         return function AP() {
+           if (JP--, JP <= 0) return iP.current = !0, void YP(kj);
+           YP((PP => Number.isFinite(PP.from) ? {
+             from: PP.from - qj,
+             to: PP.to + qj
+           } : kj)), RP = requestAnimationFrame((() => {
+             PP = setTimeout(AP, 0)
+ ... (2792 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L29-L30` → after: `L14541-L14566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14541-L14566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14541-L14566) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L29-L30)

```diff
-           Px === px && (0, bx.updateAnalyticsConsent)(gx && !0 === (null === (Zx = xx.nonIabVendorConsents) || void 0 === Zx ? void 0 : Zx[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+           if ((null === fP || void 0 === fP ? void 0 : fP.name) === JP) RP += null !== (AP = fP.amount) && void 0 !== AP ? AP : 1
+         }
+         return RP
+       })).join(",")
+     }
+ 
+     function pP(PP) {
+       return PP.split(",").map(Number)
+     }
+ 
+     function xP(PP, JP) {
+       const RP = null === JP ? void 0 : pP(JP);
+       return Object.fromEntries(sP.map(((JP, AP) => {
+         var fP;
+         const sP = PP[JP],
+           SP = null !== (fP = null === sP || void 0 === sP ? void 0 : sP.amount) && void 0 !== fP ? fP : 0,
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L33-L35` → after: `L14569-L14588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14569-L14588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14569-L14588) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L33-L35)

```diff
-     var zx = gx(6699);
-     const kx = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
-     class sx extends Zx.d {
+   },
+   37001: (PP, JP, RP) => {
+     function AP(PP, JP) {
+       return PP && !JP
+     }
+     RP.d(JP, {
+       d: () => AP
+     })
+   },
+   37023: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => sP
+     });
+     var AP = RP(1556);
+ 
+     function fP() {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L37-L90` → after: `L14590-L14592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14590-L14592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14590-L14592) · [Before (L37-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L37-L90)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = kx
-       }
-       static async setup() {
-         return (0, Ux.canonicaliseZonesWhenIdle)(kx), (0, bx.setUpGtag)({
-             tcfCmp: !0
-           }), await (0, Px.b)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void fx(window.__tcfapi);
-             let xx = 0;
-             const px = window.setInterval((() => {
-               xx++;
-               const gx = window.__tcfapi;
-               gx ? (window.clearInterval(px), fx(gx)) : xx >= 150 && window.clearInterval(px)
-             }), 200)
-           }(), new sx
-       }
- ... (38 more removed lines; see GitHub link above)
+         this.holding = !1, this.heldOrientation = "", this.releaseTimer = void 0, this.longHoldTimer = void 0, this.resizers = new Set, this.releaseWhenShown = () => {
+           document.hidden || (document.removeEventListener("visibilitychange", this.releaseWhenShown), this.release())
+         }
```

#### 11. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L92-L95` → after: `L14594-L14595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14594-L14595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14594-L14595) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L92-L95)

```diff
-       clearBanner(xx) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(xx.divId)
-         })), console.log(`AD: Clearing aip banner ad ${xx.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       isHeld() {
+         return this.holding && fP() !== this.heldOrientation && (this.holding = !1), this.holding
```

#### 12. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L97-L100` → after: `L14597-L14600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14597-L14600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14597-L14600) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L97-L100)

```diff
-       setBannerAutoRefreshEnabled(xx, px) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(xx.divId, px)
-         }))
+       hold() {
+         this.heldOrientation = fP(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
+           this.holding && (0, AP.kz)(new Error("Game view size held for 60 s"))
+         }), 6e4)
```

#### 13. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L102-L107` → after: `L14602-L14622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14602-L14622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14602-L14622) · [Before (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L102-L107)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(xx, px) {
-             px.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       release() {
+         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
+           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
+           else {
+             this.holding = !1;
+             for (const PP of this.resizers) PP()
+           }
+         }), 1e3)
+       }
+       heldSizer(PP) {
+         let JP = !1;
+         return () => {
+           if (JP && this.isHeld()) return null;
+           const RP = PP();
+           return JP ||= null !== RP, RP
+         }
+ ... (5 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L111` → after: `L14626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14626) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L111)

```diff
-   6699: (xx, px, gx) => {
+   36954: (PP, JP, RP) => {
```

#### 15. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L113-L114` → after: `L14628-L14631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14628-L14631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14628-L14631) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L113-L114)

```diff
-       e: () => ax,
-       i: () => Zx
+       d: () => LP,
+       g: () => wP,
+       k: () => zP,
+       m: () => yP
```

#### 16. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L116-L121` → after: `L14633-L14643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14633-L14643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14633-L14643) · [Before (L116-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L116-L121)

```diff
-     const Zx = "preroll",
-       Px = "PrerollWaiting",
-       Ux = 1e4,
-       bx = /click the play icon/i,
-       Fx = 200;
-     let fx = 0;
+     var AP = RP(756),
+       fP = RP(1509),
+       sP = RP(1453),
+       SP = RP(1364),
+       GP = RP(2152);
+     const lP = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 17. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L124-L130` → after: `L14646-L14669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14646-L14669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14646-L14669) · [Before (L124-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L124-L130)

```diff
-       const px = [...xx.querySelectorAll("video")];
-       for (const gx of xx.querySelectorAll("iframe")) {
-         let xx = null;
-         try {
-           xx = gx.contentDocument
-         } catch {}
-         null !== xx && px.push(...zx(xx))
+       return lP[PP]
+     }
+ 
+     function IP(PP) {
+       return (0, GP.e)(PP) ? "outdated" : PP instanceof AP.d ? 429 === PP.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function gP(PP, JP, RP) {
+       return (0, SP.postJsonWithMetricsCookiesAndJsonResponse)(`${sP.clientSideServerUrls.indexUrl}${JP}`, RP, {
+         retries: 3
+       }, PP.getMetricsCookies()).catch((PP => (console.error("Bad response from the server when trying to change name:", JP, PP), {
+         outcome: "failed",
+         failure: IP(PP)
+       })))
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L132` → after: `L14671-L14764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14671-L14764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14671-L14764) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L132)

```diff
-       return px
+     }
+     async function yP(PP) {
+       const JP = await gP(PP, "/index/name/random", {});
+       return jP(JP) ? JP : "err" in JP ? vP(JP.err) : (PP.setPlayerName(JP.name), {
+         outcome: "changed",
+         name: JP.name
+       })
+     }
+     async function zP(PP, JP) {
+       const RP = await gP(PP, "/index/name/update", {
+         name: JP
+       });
+       return jP(RP) ? RP : "err" in RP ? vP(RP.err) : RP.nameExists ? {
+         outcome: "taken"
+       } : (PP.setPlayerName(JP), {
+         outcome: "changed",
+ ... (78 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L136` → after: `L14768-L14786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14768-L14786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14768-L14786) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L136)

```diff
-       return xx.clientWidth > 1 && xx.clientHeight > 1
+       const {
+         vendor: JP,
+         architecture: RP
+       } = (0, sP.b)(PP);
+       return "powervr_rogue" !== (0, AP.f)(JP, RP) || "powervr_b_d" === (0, AP.m)()
+     }
+     async function jP(PP) {
+       try {
+         const JP = IP(PP ? "setting" : "default", wP),
+           RP = navigator.gpu;
+         if (void 0 === JP || JP === lP || void 0 === RP) return !1;
+         const AP = await (0, sP.o)(RP, {
+           seed: !1,
+           compatibility: JP
+         });
+         return "string" !== typeof AP && AP.compatibility && !(0, sP.i)(AP.adapter)
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L140` → after: `L14977-L15003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R14977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L14977-L15003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L14977-L15003) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L140)

```diff
-       return !xx.paused && xx.currentTime > 0
+       let JP, RP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof PP) {
+         if (!Number.isFinite(PP)) return "0";
+         if (Math.abs(PP) < 100) {
+           const JP = PP < 0 ? "-" : "",
+             RP = Math.abs(PP);
+           return RP >= 10 ? `${JP}${RP.toFixed(1).replace(/\.0$/,"")}` : `${JP}${RP.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         JP = BigInt(Math.floor(PP))
+       } else JP = PP;
+       const fP = JP < 0n ? -JP : JP,
+         sP = JP < 0n ? "-" : "",
+         SP = fP.toString();
+       if (SP.length <= RP) return `${sP}${SP}`;
+       const GP = 3 * Math.floor((SP.length - 1) / 3);
+       if (GP < 3) return `${sP}${SP}`;
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L144-L149` → after: `L15022-L15050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R15022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L15022-L15050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L15022-L15050) · [Before (L144-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L144-L149)

```diff
-       let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ux;
-       const gx = document.getElementById(Zx);
-       if (null === gx) return xx(), () => {};
-       let ax = !1;
-       const wx = px => {
-           ax || (ax = !0, clearInterval(nx), clearTimeout(ox), hx.disconnect(), Ix.clear(), dx.abort(), fx--, 0 === fx && gx.classList.remove(Px), px && xx())
+       const JP = Math.abs(PP),
+         RP = PP < 0 ? "-" : "";
+       for (const {
+           threshold: AP,
+           suffix: fP
+         }
+         of sP)
+         if (JP >= AP) {
+           const PP = JP / AP;
+           if (PP >= 1e3) return `${RP}${JP.toExponential(2).replace("e+","e")}`;
+           let sP;
+           return sP = PP >= 100 ? Math.floor(PP).toString() : PP >= 10 ? PP.toFixed(1).replace(/\.0$/, "") : PP.toFixed(2).replace(/\.?0+$/, ""), `${RP}${sP}${fP}`
+         } return `${RP}${JP}`
+     }
+   },
+   37107: (PP, JP, RP) => {
+ ... (13 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L151-L161` → after: `L15052-L15053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R15052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L15052-L15053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L15052-L15053) · [Before (L151-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L151-L161)

```diff
-         Nx = new WeakSet,
-         lx = new WeakSet,
-         Ix = new Set,
-         cx = xx => {
-           hx.observe(xx, {
-             subtree: !0,
-             childList: !0,
-             characterData: !0,
-             attributeFilter: ["autoplay"],
-             attributeOldValue: !0
-           })
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
```

#### 23. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L163-L179` → after: `L15055-L15092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R15055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L15055-L15092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L15055-L15092) · [Before (L163-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L163-L179)

```diff
-         vx = new WeakSet,
-         dx = new AbortController,
-         Yx = xx => {
-           if (ax) return;
-           vx.has(xx) || (vx.add(xx), xx.addEventListener("load", (() => {
-             Yx(xx)
-           }), {
-             signal: dx.signal
-           }));
-           let px = null;
-           try {
-             px = xx.contentDocument
-           } catch {}
-           if (null !== px && !Ix.has(px)) {
-             Ix.add(px), cx(px);
-             for (const xx of px.querySelectorAll("iframe")) Yx(xx)
- ... (1 more removed lines; see GitHub link above)
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
+         },
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
+         },
+         Health: {
+           translationKey: "enchantments:healthDescription"
+         },
+         "Health Regen": {
+           translationKey: "enchantments:healthRegenDescription"
+         },
+         "Stomp Damage": {
+           translationKey: "enchantments:stompDamageDescription"
+         },
+         "Knockback Resist": {
+ ... (22 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L182-L191` → after: `L15201-L15206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R15201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L15201-L15206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L15201-L15206) · [Before (L182-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L182-L191)

```diff
-           let px = !1;
-           for (const Px of xx) {
-             var gx;
-             "characterData" === Px.type && bx.test(null !== (gx = Px.target.textContent) && void 0 !== gx ? gx : "") && (px = !0), "attributes" === Px.type && (null === Px.oldValue || Px.target.hasAttribute("autoplay") || Nx.add(Px.target));
-             for (const xx of Px.addedNodes) {
-               var Zx;
-               if (bx.test(null !== (Zx = xx.textContent) && void 0 !== Zx ? Zx : "") && (px = !0), "IFRAME" === xx.nodeName) Yx(xx);
-               else if (xx.nodeType === Node.ELEMENT_NODE)
-                 for (const px of xx.querySelectorAll("iframe")) Yx(px)
-             }
+           if (PP <= 0) return 0;
+           if (PP > 1) return 1;
+           let JP = 0;
+           const RP = [1, 7, 21, 35, 35, 21, 7, 1];
+           for (let AP = 0; AP < RP.length; AP++) {
+             JP += (AP % 2 === 0 ? 1 : -1) * RP[AP] * Math.pow(PP, 2 + AP) / (2 + AP)
```

#### 25. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L193` → after: `L15208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R15208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L15208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L15208) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L193)

```diff
-           px && wx(!0)
+           return 72 * JP
```

#### 26. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L195-L210` → after: `L15210-L15235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R15210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L15210-L15235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L15210-L15235) · [Before (L195-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L195-L210)

```diff
-         hx = new MutationObserver(qx);
-       cx(gx);
-       for (const Zx of gx.querySelectorAll("iframe")) Yx(Zx);
-       fx++, gx.classList.add(Px);
-       const nx = setInterval((() => {
-           if (qx(hx.takeRecords()), !ax) {
-             for (const xx of gx.querySelectorAll("iframe")) Yx(xx);
-             for (const xx of zx(gx))
-               if (xx.autoplay ? lx.add(xx) : lx.has(xx) && Nx.add(xx), kx(xx) && (sx(xx) || Nx.has(xx) && !xx.autoplay)) return void wx(!0)
-           }
-         }), Fx),
-         ox = setTimeout((() => {
-           console.warn(`AD: no ad video played in #preroll within ${px/1e3}s, letting it take clicks`), wx(!0)
-         }), px);
-       return () => {
-         wx(!1)
+         AP = .3 - .78 * JP,
+         fP = .5 - .78 * JP,
+         sP = .6 - .7 * JP,
+         SP = .8 - .6 * JP;
+       let GP = RP(AP),
+         lP = RP(fP) - GP,
+         wP = RP(sP) - lP - GP,
+         IP = RP(SP) - wP - lP - GP;
+       AP < .041 && (lP /= 1 - GP, wP /= 1 - GP, IP /= 1 - GP, GP = 0), fP < .041 && (GP /= 1 - lP, wP /= 1 - lP, IP /= 1 - lP, lP = 0), sP < .041 && (GP /= 1 - wP, lP /= 1 - wP, IP /= 1 - wP, wP = 0), SP < .041 && (GP /= 1 - IP, lP /= 1 - IP, wP /= 1 - IP, IP = 0);
+       return {
+         commonProb: GP,
+         uncommonProb: lP,
+         rareProb: wP,
+         epicProb: IP,
+         legendaryProb: 1 - (IP + wP + lP + GP)
+       }
+ ... (10 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/102.js` (Changed code · before: `L213` → after: `L15238-L15284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4R15238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-43192cd6ec22bc7657b3715bbdbc15c35cd0833bef9279637318b762dd0507c4) · [After (L15238-L15284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/102.js#L15238-L15284) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/102.js#L213)

```diff
-   }
+   },
+   37218: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => AP
+     });
+     const AP = 10
+   },
+   37086: (PP, JP, RP) => {
+     RP.d(JP, {
+       c: () => AP,
+       e: () => fP,
+       g: () => GP,
+       i: () => sP,
+       k: () => SP
+     });
+     const AP = 4194304,
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/103.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/103.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e)

#### 1. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L4-L11` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L4-L6) · [Before (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L4-L11)

```diff
-   6710: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Fx,
-       f: () => fx,
-       g: () => ax,
-       h: () => bx,
-       i: () => wx,
-       m: () => Nx
+   8832: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       AdinPlaySdkAdaptor: () => pP
```

#### 2. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L13-L15` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L8-L36) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L13-L15)

```diff
-     var Zx = gx(1626),
-       Px = gx(6714);
-     const Ux = "skyblock_hub";
+     var AP = RP(1635),
+       fP = RP(1409),
+       sP = RP(900),
+       SP = RP(5129),
+       GP = RP(5133);
+ 
+     function lP(PP) {
+       let JP = 0;
+       PP("addEventListener", 2, ((PP, RP) => {
+         if (!RP) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === PP.gdprApplies && (0, SP.noteNoGdprChoiceComing)();
+         const AP = function(PP) {
+           const JP = "useractioncomplete" === PP.eventStatus || "tcloaded" === PP.eventStatus && !!PP.tcString;
+           return PP.gdprApplies && JP ? GP.d.every((JP => !0 === PP.purpose.consents[JP])) : null
+         }(PP);
+         if (null === AP) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L18-L75` → after: `L39-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L39-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L39-L170) · [Before (L18-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L18-L75)

```diff
-       var xx;
-       const px = (0, Zx.c)();
-       return px.gameNameWithVariation !== Ux || null === px.websocketUrl ? null : `${px.websocketUrl} ${null!==(xx=px.lobbyName)&&void 0!==xx?xx:""}`
-     }
-     const Fx = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
-       ]),
-       fx = "other",
-       zx = new Map;
-     let kx = null,
-       sx = new Map;
- ... (42 more removed lines; see GitHub link above)
+       const PP = document.getElementById(wP.g);
+       if (null === PP) return () => {};
+       let JP = !1,
+         RP = null;
+       const AP = () => {
+           if (JP) return;
+           ! function(PP) {
+             const JP = PP.ownerDocument.defaultView;
+             if (null === JP) return;
+             const RP = (PP, AP) => {
+               const fP = AP * (0, IP.g)(PP, JP),
+                 sP = fP < IP.h;
+               sP !== PP.hasAttribute(jP) && (sP ? PP.setAttribute(jP, "") : PP.removeAttribute(jP));
+               for (const JP of PP.children) RP(JP, fP)
+             };
+             RP(PP, 1)
+ ... (116 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L78-L89` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L173) · [Before (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L78-L89)

```diff
-   39289: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => Zx
-     });
-     const Zx = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
-       Leaderboard: 4
-     }
-   },
-   39293: (xx, px, gx) => {
+   6720: (PP, JP, RP) => {
```

#### 5. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L92` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L176) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L92)

```diff
-       f: () => Xx,
+       g: () => fP,
```

#### 6. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L95-L100` → after: `L179-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L179-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L179-L318) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L95-L100)

```diff
-     var Zx = gx(39382),
-       Px = gx(6710),
-       Ux = gx(4468),
-       bx = gx(39295),
-       Fx = gx(39298),
-       fx = gx(39307);
+     var AP = RP(6722);
+     const fP = "preroll",
+       sP = "PrerollWaiting",
+       SP = 1e4,
+       GP = /click the play icon/i,
+       lP = 200;
+     let wP = 0;
+ 
+     function IP(PP) {
+       const JP = [...PP.querySelectorAll("video")];
+       for (const RP of PP.querySelectorAll("iframe")) {
+         let PP = null;
+         try {
+           PP = RP.contentDocument
+         } catch {}
+         null !== PP && JP.push(...IP(PP))
+ ... (124 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L103-L259` → after: `L321-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L321-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L321-L331) · [Before (L103-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L103-L259)

```diff
-       const Zx = "object" === typeof xx && null !== xx ? xx : {},
-         Px = function(xx, px, gx) {
-           if (!Array.isArray(xx) || 0 === xx.length) return [];
-           const Zx = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const Ux of (0, fx.g)(xx, fx.e.DEFAULT_FONT_SIZE, gx)) {
-             if ("text" !== Ux.kind) {
-               Zx[Zx.length - 1].items.push({
-                 content: Ux,
-                 chars: 1,
-                 size: {
-                   x: 0,
- ... (141 more removed lines; see GitHub link above)
+       let AP = 1,
+         fP = PP;
+       for (; null !== fP;) AP *= sP(fP, RP), fP = fP === JP ? null : fP.parentElement;
+       return AP
+     }
+ 
+     function GP(PP) {
+       const JP = PP.ownerDocument.defaultView;
+       if (null === JP) return !1;
+       const RP = JP.innerWidth * JP.innerHeight * fP;
+       for (const fP of PP.querySelectorAll("iframe")) {
```

#### 8. `bundles/bloxd.io/chunks/js/103.js` (Changed code · before: `L261-L415` → after: `L333-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4eR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-4be28ecaad83aac00c9bdb493b6f2ea515737b1089d0d91a0f97ceab6395ca4e) · [After (L333-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/103.js#L333-L337) · [Before (L261-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/103.js#L261-L415)

```diff
-         px && (gx = px.canvas, Dx.map((xx => Gx(xx, gx))))
-       }))
-     }
-     let Qx = cx.u;
- 
-     function Kx() {
-       Cx.clear(), Hx.clear()
-     }
- 
-     function Wx(xx, px) {
-       const gx = xx.get(px);
-       return void 0 !== gx && (xx.delete(px), xx.set(px, gx)), gx
-     }
- 
-     function tx(xx, px, gx) {
-       xx.set(px, gx), xx.size > Yx && xx.delete(xx.keys().next().value)
- ... (139 more removed lines; see GitHub link above)
+         if (!(fP.clientWidth * fP.clientHeight < RP || !1 === (null === (sP = fP.checkVisibility) || void 0 === sP ? void 0 : sP.call(fP, {
+             visibilityProperty: !0
+           }))) && SP(fP, PP, JP) >= AP) return !0
+       }
+       return !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/104.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/104.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9)

#### 1. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L4` → after: `L4-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L4-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L4-L78) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L4)

```diff
-   39379: (xx, px, gx) => {
+   6746: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP,
+       g: () => lP,
+       j: () => jP,
+       m: () => SP,
+       n: () => vP,
+       r: () => yP
+     });
+     var AP = RP(1637),
+       fP = RP(6752);
+     const sP = "skyblock_hub";
+ 
+     function SP() {
+       var PP;
+       const JP = (0, AP.c)();
+ ... (59 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L20-L42` → after: `L83-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L83-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L83-L145) · [Before (L20-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L20-L42)

```diff
-       debug: !1,
-       align: "center",
-       vAlign: "middle",
-       fontSize: 14,
-       fontWeight: "",
-       fontStyle: "",
-       fontVariant: "",
-       font: "Arial",
-       lineHeight: null,
-       justify: !1,
-       drawText: function(xx, px, Zx, Fx, fx, zx) {
-         if (fx <= 0 || zx <= 0 || this.fontSize <= 0) return {
-           height: 0
-         };
-         const {
-           fontStyle: kx,
- ... (7 more removed lines; see GitHub link above)
+       Nametag: 1,
+       MultilineText: 2,
+       Board: 3,
+       Leaderboard: 4
+     }
+   },
+   39524: (PP, JP, RP) => {
+     RP.d(JP, {
+       d: () => BP,
+       f: () => rP,
+       g: () => NP
+     });
+     var AP = RP(39603),
+       fP = RP(6746),
+       sP = RP(4492),
+       SP = RP(39530),
+ ... (47 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L44-L47` → after: `L147-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L147-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L147-L155) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L44-L47)

```diff
-             xx.font = Zx;
-             const px = Px(xx.font),
-               bx = Ux(Zx);
-             if (null !== px && Math.abs(px - gx) <= .5 && xx.font.toLowerCase().includes(bx.toLowerCase())) return Zx
+             if (0 === sP.items.length) continue;
+             const {
+               width: PP,
+               height: AP,
+               sizes: SP
+             } = (0, lP.d)(sP.items.map((PP => PP.content)), JP, RP);
+             sP.items.forEach(((PP, JP) => {
+               PP.size = SP[JP]
+             })), sP.width = PP, sP.height = AP, sP.y = fP, fP += AP + lP.c.LINE_SPACING
```

#### 4. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L49-L143` → after: `L157-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L157-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L157-L164) · [Before (L49-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L49-L143)

```diff
-           return null
-         }(xx, [lx, ...Ix], wx);
-         vx !== lx && function(xx, px, Zx) {
-           bx || (bx = !0, Promise.resolve().then((() => gx(1551))).then((gx => {
-             let {
-               Jl: Px
-             } = gx;
-             Px(new Error("A canvas didn't take canvasTxt's font"), {
-               font: xx,
-               gs: px,
-               drawnWith: null !== Zx && void 0 !== Zx ? Zx : "the kept font, scaled"
-             })
-           })).catch((() => {})))
-         }(lx, cx, vx);
-         const dx = Px(xx.font);
-         if (null === vx && null !== dx && dx > 0) {
- ... (79 more removed lines; see GitHub link above)
+           return AP
+         }(AP.content, JP, RP);
+       let sP = 0,
+         SP = lP.c.VERTICAL_PADDING,
+         wP = 0;
+       for (const GP of fP) {
+         sP = Math.max(sP, GP.width + 2 * lP.c.HORIZONTAL_PADDING), SP += GP.height + lP.c.LINE_SPACING;
+         for (const PP of GP.items) wP += PP.chars
```

#### 5. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L145-L197` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L166) · [Before (L145-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L145-L197)

```diff
-     }
-   },
-   6714: (xx, px, gx) => {
-     gx.d(px, {
-       b: () => lx,
-       e: () => Nx,
-       f: () => ax,
-       i: () => kx,
-       j: () => sx
-     });
-     var Zx = gx(3595),
-       Px = gx(488);
-     const Ux = 1024,
-       bx = 1536,
-       Fx = 2 * Zx.m + 1,
-       fx = new Intl.NumberFormat("en", {
- ... (37 more removed lines; see GitHub link above)
+       const IP = "string" === typeof AP.backgroundColor ? AP.backgroundColor : "#22283b";
```

#### 6. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L201-L204` → after: `L170-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L170-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L170-L187) · [Before (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L201-L204)

```diff
-         layoutWidth: Math.max(Ux, bx / Fx),
-         layoutHeight: Math.max(bx, Ux * Fx),
-         pixelWidth: Math.round(fx),
-         pixelHeight: Math.round(Math.max(1, Math.min(px, fx * Fx)))
+         chars: wP,
+         draw: (PP, JP) => {
+           const AP = [];
+           if (PP.fillStyle = IP, PP.fillRect(0, 0, sP, SP), null === JP)
+             for (const sP of fP) sP.items.length > 0 && (0, lP.m)(sP.items.map((PP => PP.content)), 0, sP.y, sP.height, PP, RP, AP);
+           else {
+             let sP = 0;
+             for (const SP of fP)
+               for (const fP of SP.items) {
+                 if (sP >= JP) break;
+                 const GP = "text" === fP.content.kind ? {
+                   ...fP.content,
+                   text: fP.content.text.substring(0, JP - sP)
+                 } : fP.content;
+                 (0, lP.i)(GP, fP.size.x, SP.y, SP.height, PP, RP, AP, fP.size.width), sP += fP.chars
+               }
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L207-L286` → after: `L190-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L190-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L190-L297) · [Before (L207-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L207-L286)

```diff
- 
-     function lx(xx, px, gx, bx, kx, sx) {
-       xx.setTransform(1, 0, 0, 1, 0, 0), xx.fillStyle = Px.I.defaultNameTagBackground, xx.fillRect(0, 0, px, gx), xx.scale(px / bx.layoutWidth, gx / bx.layoutHeight), xx.translate((bx.layoutWidth - Ux) / 2, 0),
-         function(xx, px, gx, Ux) {
-           var bx, kx, sx, ax;
-           const {
-             top: wx,
-             around: Nx,
-             showPlayerText: lx,
-             localPlayerDbId: vx
-           } = gx, {
-             whiteUiText: dx,
-             grayUiText: Yx,
-             yellowUiText: qx
-           } = Px.I;
-           xx.textBaseline = "middle";
- ... (64 more removed lines; see GitHub link above)
+     var IP = RP(39550),
+       gP = RP(39599);
+     const jP = 256,
+       vP = 1024,
+       yP = {
+         width: 1,
+         height: 7 / 8
+       };
+     var zP = RP(6752);
+     const pP = {
+       leaderboard: ""
+     };
+     var xP = RP(39608),
+       LP = RP(39520);
+     const HP = 2048,
+       ZP = 256,
+ ... (92 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L288-L295` → after: `L299-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L299-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L299-L330) · [Before (L288-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L288-L295)

```diff
-           const Ex = ix + zx * ux / 2;
-           if (null === Wx) nx(Ex);
-           else {
-             const px = null === ex ? 0 : ex.tied - 1,
-               gx = `YOUR RANK #${fx.format(Wx)}${null===ex?"":` of ${fx.format(ex.total)}`}`;
-             xx.font = "bold 36px 'Jetbrains Mono', monospace";
-             const Zx = Math.max(20, Math.min(36, Math.floor(34560 / xx.measureText(gx).width)));
-             hx(gx, 512, Ex - (px > 0 ? 15 : 0), Zx, qx, 960, "center"), px > 0 && hx(`Tied with ${fx.format(px)} other${1===px?"":"s"}`, 512, Ex + 24, 24, Yx, 960, "center")
+         }
+       }
+       if (PP === LP.e.Board) return function(PP, JP) {
+         var RP;
+         if (!JP.canSeePlayerWrittenText) return null;
+         const {
+           shared: fP,
+           w: sP = 0,
+           h: SP = 0
+         } = PP, GP = !sP;
+         let lP;
+         if (GP) {
+           var wP, IP;
+           lP = null !== (wP = null === fP || void 0 === fP || null === (IP = fP.text) || void 0 === IP ? void 0 : IP.toString()) && void 0 !== wP ? wP : ""
+         } else {
+           if ("string" !== typeof(null === fP || void 0 === fP ? void 0 : fP.text)) return null;
+ ... (16 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L297-L303` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L332-L356) · [Before (L297-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L297-L303)

```diff
-           if (null === Nx) return;
-           const jx = rx + Fx * ux / 2;
-           if (Bx) hx(`You're in the top ${Zx.o}!`, 512, jx, 40, qx, 960, "center");
-           else if (0 === Hx.length) hx("You're not on this board yet", 512, jx, 34, Yx, 960, "center");
-           else
-             for (const [Zx, Px] of Hx.entries()) mx(Px, Qx[Zx], rx + (Zx + .5) * ux, Zx % 2 === 0)
-         }(xx, kx, sx, bx.layoutHeight)
+         }
+       }(JSON.parse(JP), aP);
+       if (PP === LP.e.Leaderboard) return function(PP, JP, RP) {
+         var AP;
+         const fP = (0, zP.q)(PP.opts, pP),
+           sP = (0, zP.i)(fP, RP),
+           SP = {
+             top: (0, zP.m)(fP, (0, zP.t)(PP.top)),
+             around: null !== (AP = PP.around) && void 0 !== AP ? AP : null,
+             showPlayerText: JP.canSeePlayerWrittenText,
+             localPlayerDbId: JP.localPlayerDbId
+           };
+         return {
+           width: sP.pixelWidth,
+           height: sP.pixelHeight,
+           draw: PP => {
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L307-L308` → after: `L360-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L360-L362) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L307-L308)

```diff
-       return Array.isArray(xx) ? xx.slice(0, px).filter((xx => xx && Number.isFinite(xx.rank) && Number.isFinite(xx.value))) : []
-     }
+       mP < nP && (mP++, console.warn(`[bloxd-wasm-client] ${PP}`, JP))
+     }
+     const KP = 2 ** Math.floor(Math.log2(HP));
```

#### 11. `bundles/bloxd.io/chunks/js/104.js` (Changed code · before: `L311-L344` → after: `L365-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-d1dcc5f595b99f6dcf851d7b65614b471ed4d7fdc1a7bd7def7e9cfa99144ec9) · [After (L365-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/104.js#L365-L414) · [Before (L311-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/104.js#L311-L344)

```diff
-       const gx = [];
-       let Zx = !1;
-       return xx.forEach(((Px, Ux) => {
-         if (null !== px && Px.value === px.value) return void gx.push(px.rank);
-         const bx = Ux > 0 && Px.value === xx[Ux - 1].value;
-         bx || (Zx = 0 === Ux && 1 !== Px.rank), gx.push(bx && !Zx ? gx[Ux - 1] : Px.rank)
-       })), gx
-     }
-   },
-   39298: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Px,
-       f: () => Ux
-     });
-     const Zx = 32;
- 
- ... (18 more removed lines; see GitHub link above)
+       let RP = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         AP = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (PP.length < 2) return [0, 0];
+         const lP = (0, SP.b)(JP);
+         if (!lP) return [0, 0];
+         const wP = cP();
+         wP !== YP && (YP = wP, FP());
+         const [IP] = PP, gP = hP.decode(PP.subarray(1));
+         IP !== LP.e.Board && IP !== LP.e.Leaderboard || (aP.boardDrawn(gP, IP === LP.e.Leaderboard), aP.canSeePlayerWrittenText && aP.glyphsShown(gP));
+         const jP = IP === LP.e.Leaderboard && (0, sP.h)("boards") ? performance.now() : null;
+         let vP;
+         lP.save();
+         try {
+           vP = eP(IP, gP, lP)
+         } finally {
+ ... (34 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/105.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/105.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8)

#### 1. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/105.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/105.js#L4-L6)

```diff
-   6726: (xx, px, gx) => {
-     gx.r(px), gx.d(px, {
-       reportCarriedGlLossWait: () => Px
+   39599: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => GP
```

#### 2. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L8-L10` → after: `L8-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L8-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/105.js#L8-L166) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/105.js#L8-L10)

```diff
-     var Zx = gx(5952);
- 
-     function Px(xx) {
+     var AP = RP(433);
+ 
+     function fP(PP) {
+       const JP = /(\d*\.?\d+)px/.exec(PP);
+       return JP ? Number(JP[1]) : null
+     }
+ 
+     function sP(PP) {
+       return PP.split(/[\s,]+/).pop()
+     }
+     let SP = !1;
+     const GP = {
+       debug: !1,
+       align: "center",
+       vAlign: "middle",
+       fontSize: 14,
+ ... (143 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L12` → after: `L168-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/105.js#L168-L169) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/105.js#L12)

```diff
-         (0, Zx.e)(xx.message, xx.code, void 0, {}, {})
+         const RP = JSON.parse(PP);
+         return RP && "object" === typeof RP ? RP : JP
```

#### 4. `bundles/bloxd.io/chunks/js/105.js` (Changed code · before: `L14-L15` → after: `L171-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-35a2e7238c1b1ef304459096d26881e0a43390f24ac5f4af101c1bd3465d0bd8) · [After (L171-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/105.js#L171-L473) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/105.js#L14-L15)

```diff
-         console.warn("Couldn't report the last page's WebGL context wait", px)
-       }
+         return void 0 !== RP && console.error(`Couldn't parse ${RP}`, AP), JP
+       }
+     }
+ 
+     function gP(PP) {
+       return IP(PP, null, "a leaderboard's rows")
+     }
+ 
+     function jP(PP, JP) {
+       var RP, AP;
+       return null !== JP && void 0 !== JP ? JP : {
+         status: null !== (RP = PP.status) && void 0 !== RP ? RP : "loading",
+         entries: null !== (AP = PP.entries) && void 0 !== AP ? AP : []
+       }
+     }
+ 
+ ... (287 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/106.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/106.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e)

#### 1. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/106.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/106.js#L2)

```diff
- export const ids = [106, 122];
+ export const ids = [106];
```

#### 2. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L4-L40` → after: `L4-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/106.js#L4-L14) · [Before (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/106.js#L4-L40)

```diff
-     6869: (xx, px, gx) => {
-       gx.d(px, {
-         b: () => Ix,
-         f: () => cx
-       });
-       var Zx = gx(1352),
-         Px = gx.n(Zx),
-         Ux = gx(74),
-         bx = gx(1429),
-         Fx = gx(6872),
-         fx = gx(2357),
-         zx = gx(3876),
-         kx = gx(6878),
-         sx = gx(1526);
-       const ax = new WeakMap;
-       let wx = 0;
- ... (21 more removed lines; see GitHub link above)
+   6760: (PP, JP, RP) => {
+     RP.r(JP), RP.d(JP, {
+       reportCarriedGlLossWait: () => fP
+     });
+     var AP = RP(6013);
+ 
+     function fP(PP) {
+       try {
+         (0, AP.c)(PP.message, PP.code, void 0, {}, {})
+       } catch (JP) {
+         console.warn("Couldn't report the last page's WebGL context wait", JP)
```

#### 3. `bundles/bloxd.io/chunks/js/106.js` (Changed code · before: `L42-L7385` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-5ed826d567209208d19f232a725c348cf0536e33acc8709cf5eba22781ebd11e) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/106.js#L16-L20) · [Before (L42-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/106.js#L42-L7385)

```diff
- 
-       function Ix(xx) {
-         let {
-           display: px
-         } = xx;
-         const {
-           selectedLanguage: gx
-         } = (0, bx.D)(), Zx = (0, Ux.useMemo)((() => (0, kx.c)((0, kx.e)(px).plan.pieces)), [px, gx.code]);
-         return (0, sx.jsxs)("div", {
-           className: Px()("Dialogue", {
-             DialogueAnimateIn: !1 !== px.animateIn
-           }),
-           children: [px.speakerName && (0, sx.jsx)(fx.e, {
-             text: px.speakerName,
-             className: "DialogueSpeaker"
-           }), (0, sx.jsx)("p", {
- ... (7328 more removed lines; see GitHub link above)
+     }
+   }
+ };
+ Object.freeze(modules);
+ for (const PP in modules) Object.freeze(modules[PP]);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/107.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/107.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa)

#### 1. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L2)

```diff
- export const ids = [107];
+ export const ids = [107, 123];
```

#### 2. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L4-L140` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L4-L23) · [Before (L4-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L4-L140)

```diff
-   6744: xx => {
-     function px(xx) {
-       return xx instanceof Map ? xx.clear = xx.delete = xx.set = function() {
-         throw new Error("map is read-only")
-       } : xx instanceof Set && (xx.add = xx.clear = xx.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(xx), Object.getOwnPropertyNames(xx).forEach((gx => {
-         const Zx = xx[gx],
-           Px = typeof Zx;
-         "object" !== Px && "function" !== Px || Object.isFrozen(Zx) || px(Zx)
-       })), xx
-     }
-     class gx {
-       constructor(xx) {
-         void 0 === xx.data && (xx.data = {}), this.data = xx.data, this.isMatchIgnored = !1
-       }
- ... (121 more removed lines; see GitHub link above)
+     6897: (PP, JP, RP) => {
+       RP.d(JP, {
+         e: () => pP,
+         g: () => xP
+       });
+       var AP = RP(1337),
+         fP = RP.n(AP),
+         sP = RP(71),
+         SP = RP(1442),
+         GP = RP(6900),
+         lP = RP(2359),
+         wP = RP(3867),
+         IP = RP(6908),
+         gP = RP(1536);
+       const jP = new WeakMap;
+       let vP = 0;
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L142-L298` → after: `L25-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L25-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L25-L35) · [Before (L142-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L142-L298)

```diff
-     }
- 
-     function kx(xx) {
-       return xx ? "string" === typeof xx ? xx : xx.source : null
-     }
- 
-     function sx(xx) {
-       return Nx("(?=", xx, ")")
-     }
- 
-     function ax(xx) {
-       return Nx("(?:", xx, ")*")
-     }
- 
-     function wx(xx) {
-       return Nx("(?:", xx, ")?")
- ... (141 more removed lines; see GitHub link above)
+ 
+       function zP(PP) {
+         let {
+           piece: JP
+         } = PP;
+         return "space" === JP.kind ? (0, gP.jsx)(gP.Fragment, {
+           children: JP.text
+         }) : (0, gP.jsx)("span", {
+           className: "DialogueWord",
+           style: {
+             "--word-delay": `${JP.delayMs}ms`
```

#### 4. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L300-L302` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L37-L39) · [Before (L300-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L300-L302)

```diff
-           "on:end": (xx, px) => {
-             px.data._beginMatch !== xx[1] && px.ignoreMatch()
-           }
+           children: (0, gP.jsx)(GP.c, {
+             text: "icon" === JP.kind ? `[[${JP.icon}]]` : JP.text
+           })
```

#### 5. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L356-L370` → after: `L42-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L42-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L42-L64) · [Before (L356-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L356-L370)

```diff
-     }
- 
-     function ux(xx, px) {
-       void 0 === xx.relevance && (xx.relevance = 1)
-     }
-     const ix = (xx, px) => {
-         if (!xx.beforeMatch) return;
-         if (xx.starts) throw new Error("beforeMatch cannot be used with starts");
-         const gx = Object.assign({}, xx);
-         Object.keys(xx).forEach((px => {
-           delete xx[px]
-         })), xx.keywords = gx.keywords, xx.vs = Nx(gx.beforeMatch, sx(gx.vs)), xx.starts = {
-           relevance: 0,
-           contains: [Object.assign(gx, {
-             endsParent: !0
+ 
+       function pP(PP) {
+         let {
+           display: JP
+         } = PP;
+         const {
+           selectedLanguage: RP
+         } = (0, SP.A)(), AP = (0, sP.useMemo)((() => (0, IP.e)((0, IP.i)(JP).plan.pieces)), [JP, RP.code]);
+         return (0, gP.jsxs)("div", {
+           className: fP()("Dialogue", {
+             DialogueAnimateIn: !1 !== JP.animateIn
+           }),
+           children: [JP.speakerName && (0, gP.jsx)(lP.d, {
+             text: JP.speakerName,
+             className: "DialogueSpeaker"
+           }), (0, gP.jsx)("p", {
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L372-L387` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L66) · [Before (L372-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L372-L387)

```diff
-         }, xx.relevance = 0, delete gx.beforeMatch
-       },
-       rx = ["of", "and", "for", "in", "not", "or", "if", "then", "parent", "list", "value"];
- 
-     function mx(xx, px) {
-       let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "keyword";
-       const Zx = Object.create(null);
-       return "string" === typeof xx ? Px(gx, xx.split(" ")) : Array.isArray(xx) ? Px(gx, xx) : Object.keys(xx).forEach((function(gx) {
-         Object.assign(Zx, mx(xx[gx], px, gx))
-       })), Zx;
- 
-       function Px(xx, gx) {
-         px && (gx = gx.map((xx => xx.toLowerCase()))), gx.forEach((function(px) {
-           const gx = px.split("|");
-           Zx[gx[0]] = [xx, Ex(gx[0], gx[1])]
-         }))
+         })
```

#### 7. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L389-L450` → after: `L68-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L68-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L68-L98) · [Before (L389-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L389-L450)

```diff
-     }
- 
-     function Ex(xx, px) {
-       return px ? Number(px) : function(xx) {
-         return rx.includes(xx.toLowerCase())
-       }(xx) ? 0 : 1
-     }
-     const jx = {},
-       Rx = xx => {
-         console.error(xx)
-       },
-       Ax = function(xx) {
-         for (var px = arguments.length, gx = new Array(px > 1 ? px - 1 : 0), Zx = 1; Zx < px; Zx++) gx[Zx - 1] = arguments[Zx];
-         console.log(`WARN: ${xx}`, ...gx)
-       },
-       xp = (xx, px) => {
- ... (46 more removed lines; see GitHub link above)
+       const xP = (0, sP.memo)((function() {
+         const PP = (0, wP.j)("dialogue");
+         return (0, gP.jsx)("div", {
+           className: "DialogueAnchor",
+           "data-camera-keeper": "",
+           role: "status",
+           "aria-live": "polite",
+           "aria-atomic": "true",
+           children: PP && (0, gP.jsx)(pP, {
+             display: PP
+           }, yP(PP))
+         })
+       }))
+     },
+     6766: (PP, JP, RP) => {
+         RP.r(JP), RP.d(JP, {
+ ... (15 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L452-L481` → after: `L100-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L100-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L100-L128) · [Before (L452-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L452-L481)

```diff
-     function Pp(xx) {
-       function px(px, gx) {
-         return new RegExp(kx(px), "m" + (xx.case_insensitive ? "i" : "") + (xx.unicodeRegex ? "u" : "") + (gx ? "g" : ""))
-       }
-       class gx {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(xx, px) {
-           px.position = this.position++, this.matchIndexes[this.matchAt] = px, this.regexes.push([px, xx]), this.matchAt += Ix(xx) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const xx = this.regexes.map((xx => xx[1]));
-           this.matcherRe = px(vx(xx, {
-             joinWith: "|"
- ... (14 more removed lines; see GitHub link above)
+         function pP(PP) {
+           let {
+             name: JP,
+             isTinted: RP,
+             className: AP,
+             style: fP
+           } = PP;
+           const SP = `${zP}/${JP}.png`;
+           return RP ? (0, yP.jsxs)("span", {
+             className: sP()("DocsPixelIcon", "Tinted", AP),
+             "aria-hidden": "true",
+             style: fP,
+             children: [(0, yP.jsx)("span", {
+               className: "DocsPixelIconTint",
+               style: {
+                 maskImage: `url("${SP}")`,
+ ... (13 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L483-L489` → after: `L130-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L130-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L130-L155) · [Before (L483-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L483-L489)

```diff
-         getMatcher(xx) {
-           if (this.multiRegexes[xx]) return this.multiRegexes[xx];
-           const px = new gx;
-           return this.rules.slice(xx).forEach((xx => {
-             let [gx, Zx] = xx;
-             return px.addRule(gx, Zx)
-           })), px.compile(), this.multiRegexes[xx] = px, px
+         const xP = 1500;
+ 
+         function LP() {
+           const [PP, JP] = (0, AP.useState)(null);
+           (0, AP.useEffect)((() => {
+             if (null === PP) return;
+             const RP = setTimeout((() => {
+               JP(null)
+             }), xP);
+             return () => {
+               clearTimeout(RP)
+             }
+           }), [PP]);
+           return [PP, PP => {
+             (0, vP.b)(PP).then((() => {
+               JP({
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L491-L492` → after: `L157-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L157-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L157-L180) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L491-L492)

```diff
-         resumingScanAtSamePosition() {
-           return 0 !== this.regexIndex
+ 
+         function HP(PP) {
+           let {
+             text: JP,
+             label: RP,
+             className: AP
+           } = PP;
+           const [fP, SP] = LP(), GP = !1 === (null === fP || void 0 === fP ? void 0 : fP.failed);
+           return (0, yP.jsxs)("button", {
+             type: "button",
+             className: sP()("DocsCopyButton", AP, {
+               Copied: GP
+             }),
+             title: "Copy to clipboard",
+             "aria-label": RP ? void 0 : `Copy ${JP}`,
+             onClick: PP => {
+ ... (8 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L494-L495` → after: `L182-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L182-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L182-L243) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L494-L495)

```diff
-         considerAll() {
-           this.regexIndex = 0
+         IP.d.registerLanguage("javascript", gP.e), IP.d.registerLanguage("typescript", jP.d);
+         const ZP = {
+             js: "javascript",
+             ts: "typescript",
+             javascript: "javascript",
+             typescript: "typescript"
+           },
+           nP = {
+             javascript: "JavaScript",
+             typescript: "TypeScript"
+           },
+           DP = 24;
+ 
+         function TP(PP) {
+           let {
+             code: JP,
+ ... (46 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L497-L498` → after: `L245-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L245-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L245-L263) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L497-L498)

```diff
-         addRule(xx, px) {
-           this.rules.push([xx, px]), "vs" === px.type && this.count++
+         var hP = RP(6810);
+         var aP = RP(6791);
+         const YP = /^(?:export\s+)?(?:declare\s+)?(?:type|interface|enum|const enum)\s+([A-Za-z_$][\w$]*)/;
+ 
+         function iP(PP) {
+           const JP = new Map;
+           let RP, AP = [],
+             fP = !1;
+           const sP = () => {
+             RP && JP.set(RP.name, RP.lines.join("\n").trimEnd())
+           };
+           for (const SP of PP.split("\n")) {
+             const PP = SP.match(YP);
+             fP || SP.startsWith("/*") ? (fP || (sP(), RP = void 0), AP.push(SP), fP = !SP.includes("*/")) : PP ? (sP(), RP = {
+               name: PP[1],
+               lines: [...AP, SP]
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L500-L509` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L265-L267) · [Before (L500-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L500-L509)

```diff
-         exec(xx) {
-           const px = this.getMatcher(this.regexIndex);
-           px.lastIndex = this.lastIndex;
-           let gx = px.exec(xx);
-           if (this.resumingScanAtSamePosition())
-             if (gx && gx.index === this.lastIndex);
-             else {
-               const px = this.getMatcher(0);
-               px.lastIndex = this.lastIndex + 1, gx = px.exec(xx)
-             } return gx && (this.regexIndex += gx.position + 1, this.regexIndex === this.count && this.considerAll()), gx
+ 
+         function WP(PP) {
+           return "methods" === PP || "callbacks" === PP || "settings" === PP
```

#### 14. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L511-L565` → after: `L269-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L269-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L269-L379) · [Before (L511-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L511-L565)

```diff
-       }
-       if (xx.compilerExtensions || (xx.compilerExtensions = []), xx.contains && xx.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
-       return xx.classNameAliases = Px(xx.classNameAliases || {}),
-         function gx(Ux, bx) {
-           const Fx = Ux;
-           if (Ux.isCompiled) return Fx;
-           [Vx, Sx, Zp, ix].forEach((xx => xx(Ux, bx))), xx.compilerExtensions.forEach((xx => xx(Ux, bx))), Ux.__beforeBegin = null, [Mx, Gx, ux].forEach((xx => xx(Ux, bx))), Ux.isCompiled = !0;
-           let fx = null;
-           return "object" === typeof Ux.keywords && Ux.keywords.$pattern && (Ux.keywords = Object.assign({}, Ux.keywords), fx = Ux.keywords.$pattern, delete Ux.keywords.$pattern), fx = fx || /\w+/, Ux.keywords && (Ux.keywords = mx(Ux.keywords, xx.case_insensitive)), Fx.keywordPat … [truncated]
-             return function(xx) {
-               xx.variants && !xx.cachedVariants && (xx.cachedVariants = xx.variants.map((function(px) {
-                 return Px(xx, {
-                   variants: null
-                 }, px)
-               })));
-               if (xx.cachedVariants) return xx.cachedVariants;
- ... (39 more removed lines; see GitHub link above)
+         const mP = {
+             readme: {
+               icon: "code-block",
+               summary: "Code blocks, boards and World Code, and the globals your code can use.",
+               layout: "article"
+             },
+             snippets: {
+               icon: "scroll",
+               summary: "Ready-made code for common jobs, from moving players to running code every second.",
+               layout: "snippets"
+             },
+             howTo: {
+               icon: "book",
+               summary: "Step-by-step guides for variations, plugins and full games.",
+               layout: "article",
+               navTitle: "All how-tos"
+ ... (95 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L567-L569` → after: `L381-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L381-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L381-L404) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L567-L569)

```diff
-             disableAutodetect: !0,
-             name: "Plain text",
-             contains: []
+             Variations: {
+               icon: "layers",
+               summary: "Alternate versions of a custom game, and matchmaking players between them."
+             },
+             Plugins: {
+               icon: "puzzle",
+               summary: "Reusable first-party World Code features, imported from @plugins."
+             },
+             "Building a SessionBasedGame": {
+               icon: "trophy",
+               summary: "A full team game: lobby, teams, map voting, rounds and a winner."
+             },
+             "Interactable NPCs": {
+               icon: "speech-bubble",
+               summary: "Entities players talk to or use, such as shopkeepers and guards."
+             },
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L583` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L408) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L583)

```diff
-           return kx.noHighlightRe.test(xx)
+           return PP.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
```

#### 17. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L586-L596` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L411-L413) · [Before (L586-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L586-L596)

```diff
-         function cx(xx, px, gx) {
-           let Zx = "",
-             Px = "";
-           "object" === typeof px ? (Zx = xx, gx = px.ignoreIllegals, Px = px.language) : (xp("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xp("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Px … [truncated]
-           const Ux = {
-             code: Zx,
-             language: Px
-           };
-           Tx("before:highlight", Ux);
-           const bx = Ux.result ? Ux.result : vx(Ux.language, Ux.code, gx);
-           return bx.code = Ux.code, Tx("after:highlight", bx), bx
+         function XP(PP) {
+           let JP = !1;
+           return PP.split("\n").map((PP => (PP.startsWith("```") && (JP = !JP), !JP && /^#{3,} /.test(PP) ? PP.slice(1) : PP))).join("\n")
```

#### 18. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L599-L617` → after: `L416-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L416-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L416-L495) · [Before (L599-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L599-L617)

```diff
-         function vx(xx, px, Px, Ux) {
-           const fx = Object.create(null);
- 
-           function zx() {
-             if (!Tx.keywords) return void Hx.addText(Bx);
-             let xx = 0;
-             Tx.keywordPatternRe.lastIndex = 0;
-             let px = Tx.keywordPatternRe.exec(Bx),
-               gx = "";
-             for (; px;) {
-               gx += Bx.substring(xx, px.index);
-               const Px = hx.case_insensitive ? px[0].toLowerCase() : px[0],
-                 Ux = (Zx = Px, Tx.keywords[Zx]);
-               if (Ux) {
-                 const [xx, Zx] = Ux;
-                 if (Hx.addText(gx), gx = "", fx[Px] = (fx[Px] || 0) + 1, fx[Px] <= 7 && (ex += Zx), xx.startsWith("_")) gx += px[0];
- ... (3 more removed lines; see GitHub link above)
+         function oP(PP) {
+           return "readme" === PP ? "getting-started" : rP(PP)
+         }
+         const NP = "## Glossary of Referenced Types";
+         const cP = [{
+             id: "welcome",
+             slug: "",
+             title: "Welcome",
+             icon: "house",
+             summary: "Run JavaScript in Bloxd, from a single block to a whole custom game.",
+             layout: "article",
+             markdown: "# Welcome to the Bloxd Code API\n\nWrite JavaScript that runs inside Bloxd: make a block launch players into the sky, give your world its own shop, or build a whole custom game with rounds, teams and a winner.\n\n## New to coding in Bloxd?\n\nStart with [Ge … [truncated]
+           }, ...aP.e.flatMap((PP => {
+             const JP = {
+               id: PP.id,
+               slug: oP(PP.id),
+ ... (64 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L619-L620` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L497-L498) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L619-L620)

```diff
-               } else gx += px[0];
-               xx = Tx.keywordPatternRe.lastIndex, px = Tx.keywordPatternRe.exec(Bx)
+               }(JP);
+               return [PP, ...RP]
```

#### 20. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L622-L624` → after: `L500-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L500-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L500-L520) · [Before (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L622-L624)

```diff
-             var Zx;
-             gx += Bx.substring(xx), Hx.addText(gx)
-           }
+             return [JP]
+           }))],
+           FP = [{
+             title: "Get started",
+             pageIds: ["welcome", "readme", "snippets", "changelog"]
+           }, {
+             title: "How-Tos",
+             pageIds: ["howTo", ...cP.filter((PP => void 0 !== PP.sourceAnchor)).map((PP => PP.id))]
+           }, {
+             title: "Reference",
+             pageIds: ["apiReference", "callbacks", "clientOptions", "types"]
+           }, {
+             title: "Settings",
+             pageIds: ["entitySettings", "mobSettings", "vehicleSettings"]
+           }, {
+             title: "Systems",
+ ... (5 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L626-L636` → after: `L522-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L522-L525) · [Before (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L626-L636)

```diff
-           function sx() {
-             null != Tx.subLanguage ? function() {
-               if ("" === Bx) return;
-               let xx = null;
-               if ("string" === typeof Tx.subLanguage) {
-                 if (!Zx[Tx.subLanguage]) return void Hx.addText(Bx);
-                 xx = vx(Tx.subLanguage, Bx, !0, Cx[Tx.subLanguage]), Cx[Tx.subLanguage] = xx._top
-               } else xx = dx(Bx, Tx.subLanguage.length ? Tx.subLanguage : null);
-               Tx.relevance > 0 && (ex += xx.relevance), Hx.__addSublanguage(xx._emitter, xx.language)
-             }() : zx(), Bx = ""
-           }
+         function kP(PP) {
+           return cP.find((JP => JP.id === PP))
+         }
+         const qP = new Map;
```

#### 22. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L638-L640` → after: `L527-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L527-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L527-L530) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L638-L640)

```diff
-           function ax(xx, px) {
-             "" !== xx && (Hx.startScope(px), Hx.addText(xx), Hx.endScope())
-           }
+         function eP(PP) {
+           let JP = qP.get(PP.id);
+           return JP || (JP = (0, hP.C)(PP.markdown, "changelog" === PP.layout ? 3 : 2), qP.set(PP.id, JP)), JP
+         }
```

#### 23. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L642-L652` → after: `L532-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L532-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L532-L549) · [Before (L642-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L642-L652)

```diff
-           function wx(xx, px) {
-             let gx = 1;
-             const Zx = px.length - 1;
-             for (; gx <= Zx;) {
-               if (!xx._emit[gx]) {
-                 gx++;
-                 continue
-               }
-               const Zx = hx.classNameAliases[xx[gx]] || xx[gx],
-                 Px = px[gx];
-               Zx ? ax(Px, Zx) : (Bx = Px, zx(), Bx = ""), gx++
+         function dP(PP, JP) {
+           return eP(PP).sections.some((PP => PP.heading.anchor === JP || PP.blocks.some((PP => "heading" === PP.kind && PP.anchor === JP))))
+         }
+ 
+         function KP(PP) {
+           const [JP, ...RP] = PP.replace(/^#/, "").split("-"), AP = cP.find((PP => PP.id === JP));
+           if (!AP) return null;
+           const fP = RP.length > 0 ? (0, hP.w)(RP.join("-")) : "";
+           for (const SP of null !== (sP = AP.childPageIds) && void 0 !== sP ? sP : []) {
+             var sP;
+             const PP = kP(SP);
+             if (PP.sourceAnchor === fP) return {
+               page: PP,
+               anchor: ""
+             };
+             if (dP(PP, fP)) return {
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L655-L661` → after: `L552-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L552-L554) · [Before (L655-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L655-L661)

```diff
- 
-           function Nx(xx, px) {
-             return xx.scope && "string" === typeof xx.scope && Hx.openNode(hx.classNameAliases[xx.scope] || xx.scope), xx.beginScope && (xx.beginScope._wrap ? (ax(Bx, hx.classNameAliases[xx.beginScope._wrap] || xx.beginScope._wrap), Bx = "") : xx.beginScope._multi && (wx(xx.begin … [truncated]
-               parent: {
-                 value: Tx
-               }
-             }), Tx
+           return {
+             page: AP,
+             anchor: fP
```

#### 25. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L663-L679` → after: `L556-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L556-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L556-L568) · [Before (L663-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L663-L679)

```diff
- 
-           function lx(xx, px, Zx) {
-             let Px = function(xx, px) {
-               const gx = xx && xx.exec(px);
-               return gx && 0 === gx.index
-             }(xx.endRe, Zx);
-             if (Px) {
-               if (xx["on:end"]) {
-                 const Zx = new gx(xx);
-                 xx["on:end"](px, Zx), Zx.isMatchIgnored && (Px = !1)
-               }
-               if (Px) {
-                 for (; xx.endsParent && xx.parent;) xx = xx.parent;
-                 return xx
-               }
-             }
- ... (1 more removed lines; see GitHub link above)
+         }
+         const BP = {
+           Examples: {
+             pageId: "snippets",
+             anchor: ""
+           },
+           Notes: {
+             pageId: "readme",
+             anchor: "Globals"
+           },
+           "Glossary-of-Referenced-Types": {
+             pageId: "types",
+             anchor: ""
```

#### 26. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L682-L684` → after: `L572-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L572-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L572-L580) · [Before (L682-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L682-L684)

```diff
-           function Ix(xx) {
-             return 0 === Tx.matcher.regexIndex ? (Bx += xx[0], 1) : (Dx = !0, 0)
-           }
+         function QP(PP, JP) {
+           let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "";
+           const AP = JP.slug ? `${PP}/${JP.slug}` : PP;
+           return RP ? `${AP}#${RP}` : AP
+         }
+         var CP = RP(6815);
+         const MP = /^export\s+(?:declare\s+)?(?:type|interface|enum|const enum|class)\s+([A-Za-z_$][\w$]*)/,
+           UP = new Set(["GameApi", "Console", "_TypeOf"]),
+           tP = 4;
```

#### 27. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L686-L734` → after: `L582-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L582-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L582-L589) · [Before (L686-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L686-L734)

```diff
-           function cx(xx) {
-             const gx = xx[0],
-               Zx = px.substring(xx.index),
-               Px = lx(Tx, xx, Zx);
-             if (!Px) return zp;
-             const Ux = Tx;
-             Tx.endScope && Tx.endScope._wrap ? (sx(), ax(gx, Tx.endScope._wrap)) : Tx.endScope && Tx.endScope._multi ? (sx(), wx(Tx.endScope, xx)) : Ux.skip ? Bx += gx : (Ux.returnEnd || Ux.excludeEnd || (Bx += gx), sx(), Ux.excludeEnd && (Bx = gx));
-             do {
-               Tx.scope && Hx.closeNode(), Tx.skip || Tx.subLanguage || (ex += Tx.relevance), Tx = Tx.parent
-             } while (Tx !== Px.parent);
-             return Px.starts && Nx(Px.starts, xx), Ux.returnEnd ? 0 : gx.length
-           }
-           let Yx = {};
- 
-           function qx(Zx, Ux) {
-             const Fx = Ux && Ux[0];
- ... (33 more removed lines; see GitHub link above)
+         function bP(PP) {
+           let JP = PP.length;
+           for (; JP > 0 && "" === PP[JP - 1].trim();) JP--;
+           return PP.slice(0, JP)
+         }
+ 
+         function VP(PP) {
+           var JP;
```

#### 28. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L736-L794` → after: `L591-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L591-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L591-L601) · [Before (L736-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L736-L794)

```diff
-           let Lx = "",
-             Tx = Ux || ox;
-           const Cx = {},
-             Hx = new kx.__emitter(kx);
-           ! function() {
-             const xx = [];
-             for (let px = Tx; px !== hx; px = px.parent) px.scope && xx.unshift(px.scope);
-             xx.forEach((xx => Hx.openNode(xx)))
-           }();
-           let Bx = "",
-             ex = 0,
-             Xx = 0,
-             yx = 0,
-             Dx = !1;
-           try {
-             if (hx.__emitTokens) hx.__emitTokens(px, Hx);
- ... (43 more removed lines; see GitHub link above)
+           if (null === (JP = RP.at(-1)) || void 0 === JP || !JP.trimEnd().endsWith("*/")) return {
+             lines: RP,
+             doc: ""
+           };
+           const AP = RP.findLastIndex((PP => PP.startsWith("/**")));
+           return -1 === AP ? {
+             lines: RP,
+             doc: ""
+           } : {
+             lines: bP(RP.slice(0, AP)),
+             doc: RP.slice(AP).join("\n")
```

#### 29. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L799-L806` → after: `L649-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L649-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L649-L688) · [Before (L799-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L799-L806)

```diff
-           px = px || kx.languages || Object.keys(Zx);
-           const gx = function(xx) {
-               const px = {
-                 value: Fp(xx),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: fx,
-                 _emitter: new kx.__emitter(kx)
+           const RP = function(PP, JP) {
+             return PP.replace(/\(_TypeOf\["([\w$]+)"\]\)\[keyof _TypeOf\["\1"\]\]/g, ((PP, RP) => {
+               var AP;
+               const fP = null === (AP = JP.get(RP)) || void 0 === AP ? void 0 : AP.object;
+               return fP ? JJ(fP.values) : PP
+             })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[[A-Za-z_$][\w$]*\]\[number\]/g, ((PP, RP) => {
+               var AP, fP;
+               const sP = null === (AP = JP.get(RP)) || void 0 === AP || null === (fP = AP.object) || void 0 === fP ? void 0 : fP.values.map(uP);
+               return null !== sP && void 0 !== sP && sP.every((PP => null !== PP)) ? JJ([...new Set(sP.flat())]) : PP
+             })).replace(/\(_TypeOf\["([\w$]+)"\]\)\[number\]/g, ((PP, RP) => {
+               var AP;
+               const fP = null === (AP = JP.get(RP)) || void 0 === AP ? void 0 : AP.members;
+               return fP ? JJ(fP) : PP
+             })).replace(/keyof _TypeOf\["([\w$]+)"\]/g, ((PP, RP) => {
+               var AP;
+               const fP = null === (AP = JP.get(RP)) || void 0 === AP ? void 0 : AP.object;
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L808` → after: `L690-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L690-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L690-L697) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L808)

```diff
-               return px._emitter.addText(xx), px
+               for (const sP of RP.lines.slice(1, -1)) {
+                 const PP = sP.match(/^\t([\w$]+): (.+)$/);
+                 PP ? (fP(), AP = {
+                   name: PP[1],
+                   lines: [PP[2]]
+                 }) : AP && AP.lines.push(sP.replace(/^\t/, ""))
+               }
+               return fP(), JP
```

#### 31. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L810-L816` → after: `L699-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L699-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L699-L723) · [Before (L810-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L810-L816)

```diff
-             Px = px.filter(nx).filter(Lx).map((px => vx(px, xx, !1)));
-           Px.unshift(gx);
-           const Ux = Px.sort(((xx, px) => {
-               if (xx.relevance !== px.relevance) return px.relevance - xx.relevance;
-               if (xx.language && px.language) {
-                 if (nx(xx.language).supersetOf === px.language) return 1;
-                 if (nx(px.language).supersetOf === xx.language) return -1
+             AP = new Map;
+           for (const fP of JP) UP.has(fP.name) || AP.has(fP.name) || AP.set(fP.name, RJ(fP, RP));
+           return AP
+         }
+         let fJ, sJ, SJ;
+ 
+         function GJ() {
+           return sJ ??= function(PP) {
+             const JP = EP(PP).find((PP => "GameApi" === PP.name)),
+               RP = new Map,
+               AP = JP.lines;
+             for (let sP = 0; sP < AP.length; sP++) {
+               var fP;
+               if (!AP[sP].trimStart().startsWith("/**")) continue;
+               const PP = sP;
+               for (; sP < AP.length && !AP[sP].includes("*/");) sP++;
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L818-L822` → after: `L725-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L725-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L725-L731) · [Before (L818-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L818-L822)

```diff
-               return 0
-             })),
-             [bx, Fx] = Ux,
-             zx = bx;
-           return zx.secondBest = Fx, zx
+               RP.set(JP[1], {
+                 deprecation: SP,
+                 description: GP.join("\n").trim()
+               })
+             }
+             return RP
+           }(CP.default), sJ
```

#### 33. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L825-L833` → after: `L734-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L734-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L734-L741) · [Before (L825-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L825-L833)

```diff
-         function Yx(xx) {
-           let px = null;
-           const gx = function(xx) {
-             let px = xx.className + " ";
-             px += xx.parentNode ? xx.parentNode.className : "";
-             const gx = kx.languageDetectRe.exec(px);
-             if (gx) {
-               const px = nx(gx[1]);
-               return px || (Ax(Fx.replace("{}", gx[1])), Ax("Falling back to no-highlight mode for this block.", xx)), px ? gx[1] : "no-highlight"
+         function lJ() {
+           if (!SJ) {
+             SJ = new Map;
+             for (const PP of cP) {
+               const JP = (0, hP.z)(eP(PP)).flatMap((PP => PP.blocks));
+               for (const PP of (0, hP.n)(JP))
+                 if ("ts" === PP.lang || "typescript" === PP.lang)
+                   for (const [JP, RP] of iP(PP.code)) SJ.set(JP, RP)
```

#### 34. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L835-L843` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L743) · [Before (L835-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L835-L843)

```diff
-             return px.split(/\s+/).find((xx => Ix(xx) || nx(xx)))
-           }(xx);
-           if (Ix(gx)) return;
-           if (Tx("before:highlightElement", {
-               el: xx,
-               language: gx
-             }), xx.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", xx);
-           if (xx.children.length > 0 && (kx.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element  … [truncated]
-             throw new bp("One of your code blocks includes unescaped HTML.", xx.innerHTML)
+             for (const [PP, JP] of(fJ ??= AJ(CP.default), fJ)) SJ.has(PP) || SJ.set(PP, JP)
```

#### 35. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L845-L866` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L745) · [Before (L845-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L845-L866)

```diff
-           px = xx;
-           const Zx = px.textContent,
-             Ux = gx ? cx(Zx, {
-               language: gx,
-               ignoreIllegals: !0
-             }) : dx(Zx);
-           xx.innerHTML = Ux.value, xx.dataset.highlighted = "yes",
-             function(xx, px, gx) {
-               const Zx = px && Px[px] || gx;
-               xx.classList.add("hljs"), xx.classList.add(`language-${Zx}`)
-             }(xx, gx, Ux.language), xx.result = {
-               language: Ux.language,
-               re: Ux.relevance,
-               relevance: Ux.relevance
-             }, Ux.secondBest && (xx.secondBest = {
-               language: Ux.secondBest.language,
- ... (6 more removed lines; see GitHub link above)
+           return SJ
```

#### 36. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L868` → after: `L747-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L747-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L747-L764) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L868)

```diff
-         let qx = !1;
+         const wJ = {
+           BlockName: "blockNames",
+           BlockNameOrId: "blockNames",
+           ItemName: "itemNames",
+           Song: "sounds",
+           ParticlePresetId: "particles",
+           PlayerPose: "skins",
+           IngameIconName: "icons",
+           ClientOptions: "clientOptions",
+           ClientOption: "clientOptions",
+           OtherEntitySettings: "entitySettings",
+           OtherEntitySetting: "entitySettings",
+           MobSettings: "mobSettings",
+           MobSetting: "mobSettings",
+           VehicleSetting: "vehicleSettings",
+           SettableVehicleSetting: "vehicleSettings"
+ ... (2 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L871-L874` → after: `L767-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L767-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L767-L776) · [Before (L871-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L871-L874)

```diff
-           if ("loading" === document.readyState) return qx || window.addEventListener("DOMContentLoaded", (function() {
-             hx()
-           }), !1), void(qx = !0);
-           document.querySelectorAll(kx.cssSelector).forEach(Yx)
+           if (!IJ) {
+             IJ = new Map;
+             for (const PP of cP)
+               if (WP(PP.layout))
+                 for (const JP of eP(PP).sections) IJ.has(JP.heading.text) || IJ.set(JP.heading.text, {
+                   pageId: PP.id,
+                   anchor: JP.heading.anchor
+                 })
+           }
+           return IJ
```

#### 38. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L878` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L780-L781) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L878)

```diff
-           return xx = (xx || "").toLowerCase(), Zx[xx] || Zx[Px[xx]]
+           const JP = PP.trim().match(/^(?:api\.)?([A-Za-z_$][\w$]*)(?:\(.*\))?$/);
+           return JP ? gJ().get(JP[1]) : void 0
```

#### 39. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L881` → after: `L789-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L789-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L789-L794) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L881)

```diff
-         function ox(xx, px) {
+         function LJ(PP) {
+           const JP = PP.match(/^["']?(#[0-9a-fA-F]{6})["']?$/);
+           return JP ? JP[1] : null
+         }
+ 
+         function HJ(PP) {
```

#### 40. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L883` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L796) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L883)

```diff
-             languageName: gx
+             colour: JP
```

#### 41. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L885-L887` → after: `L798-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L798-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L798-L840) · [Before (L885-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L885-L887)

```diff
-           "string" === typeof xx && (xx = [xx]), xx.forEach((xx => {
-             Px[xx.toLowerCase()] = gx
-           }))
+           return (0, yP.jsx)("span", {
+             className: "DocsColourSwatch",
+             style: {
+               background: JP
+             },
+             "aria-hidden": "true"
+           })
+         }
+ 
+         function ZJ(PP) {
+           const JP = [];
+           let RP = 0;
+           for (const AP of PP.matchAll(xJ)) JP.push(PP.slice(RP, AP.index), (0, yP.jsx)(HJ, {
+             colour: AP[0]
+           }), AP[0]), RP = AP.index + AP[0].length;
+           return JP.push(PP.slice(RP)), JP
+ ... (27 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L892` → after: `L856-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L856-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L856-L867) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L892)

```diff
-           return px && !px.disableAutodetect
+           if (fP) return (0, yP.jsx)(SP.d, {
+             className: "DocsInlineCode DocsSymbolLink",
+             to: QP(RP, kP(fP.pageId), fP.anchor),
+             children: JP
+           });
+           const sP = LJ(JP);
+           return (0, yP.jsxs)("code", {
+             className: "DocsInlineCode",
+             children: [sP && (0, yP.jsx)(HJ, {
+               colour: sP
+             }), JP]
+           })
```

#### 43. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L895-L899` → after: `L870-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L870-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L870-L896) · [Before (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L895-L899)

```diff
-         function Tx(xx, px) {
-           const gx = xx;
-           Ux.forEach((function(xx) {
-             xx[gx] && xx[gx](px)
-           }))
+         function TJ(PP) {
+           let {
+             text: JP
+           } = PP;
+           const RP = [];
+           let fP = 0;
+           for (const AP of JP.matchAll(hP.h)) {
+             AP.index > fP && RP.push(...ZJ(JP.slice(fP, AP.index)));
+             const [, PP, sP, SP, GP, lP] = AP;
+             PP ? RP.push((0, yP.jsx)(DJ, {
+               code: (0, hP.r)(PP, sP)
+             })) : SP ? RP.push((0, yP.jsx)("strong", {
+               children: (0, yP.jsx)(TJ, {
+                 text: SP
+               })
+             })) : RP.push((0, yP.jsx)(nJ, {
+ ... (11 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L901-L924` → after: `L898-L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L898-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L898-L970) · [Before (L901-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L901-L924)

```diff
-         Object.assign(xx, {
-           highlight: cx,
-           highlightAuto: dx,
-           highlightAll: hx,
-           highlightElement: Yx,
-           highlightBlock: function(xx) {
-             return xp("10.7.0", "highlightBlock will be removed entirely in v12.0"), xp("10.7.0", "Please use highlightElement now."), Yx(xx)
-           },
-           configure: function(xx) {
-             kx = fp(kx, xx)
-           },
-           initHighlighting: () => {
-             hx(), xp("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.")
-           },
-           initHighlightingOnLoad: function() {
-             hx(), xp("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.")
- ... (8 more removed lines; see GitHub link above)
+         const hJ = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
+           aJ = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
+ 
+         function YJ(PP) {
+           let {
+             type: JP
+           } = PP;
+           const RP = lJ(),
+             fP = [];
+           for (const AP of JP.trim().matchAll(hJ)) {
+             const [PP, JP, sP, SP, GP] = AP;
+             JP ? fP.push((0, yP.jsx)("span", {
+               className: "DocsTypeString",
+               children: PP
+             })) : sP && RP.has(sP) ? fP.push((0, yP.jsx)(OJ, {
+               name: sP,
+ ... (57 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L926-L927` → after: `L972-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L972-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L972-L983) · [Before (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L926-L927)

```diff
-             Px.name || (Px.name = px), Zx[px] = Px, Px.rawDefinition = gx.bind(null, xx), Px.aliases && ox(Px.aliases, {
-               languageName: px
+           }), [gP]), (0, AP.useEffect)((() => () => {
+             clearTimeout(xP.current)
+           }), []), (0, AP.useLayoutEffect)((() => {
+             if (!gP || !GP.current || !lP.current) return void zP(null);
+             const PP = GP.current.getBoundingClientRect(),
+               JP = lP.current.offsetHeight,
+               RP = Math.min(iJ, window.innerWidth - 32),
+               AP = Math.min(Math.max(16, PP.left), window.innerWidth - RP - 16),
+               fP = PP.bottom + WJ + JP < window.innerHeight;
+             zP({
+               left: AP,
+               top: fP ? PP.bottom + WJ : Math.max(16, PP.top - WJ - JP)
```

#### 46. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L930-L932` → after: `L1069-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1069-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1069-L1078) · [Before (L930-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L930-L932)

```diff
-           unregisterLanguage: function(xx) {
-             delete Zx[xx];
-             for (const px of Object.keys(Px)) Px[px] === xx && delete Px[px]
+           timedClick: {
+             rf: 3e3,
+             icon: "fa-solid fa-computer-mouse",
+             label: [{
+               str: "Click to complete the QTE!"
+             }],
+             Xf: !0,
+             scale: 3,
+             rotation: 15,
+             Nf: !1
```

#### 47. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L934-L935` → after: `L1080-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1080-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1080-L1093) · [Before (L934-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L934-L935)

```diff
-           listLanguages: function() {
-             return Object.keys(Zx)
+           gravityBar: {
+             hf: 30,
+             kf: .25,
+             qf: 3,
+             ef: .8,
+             gravity: 1,
+             df: 1.5,
+             Kf: 8,
+             Bf: 4,
+             Wf: !1,
+             description: [{
+               str: "Hold to catch!"
+             }],
+             icon: "Moonfish"
```

#### 48. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L937-L952` → after: `L1095-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1095-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1095-L1103) · [Before (L937-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L937-L952)

```diff
-           getLanguage: nx,
-           registerAliases: ox,
-           autoDetection: Lx,
-           inherit: fp,
-           addPlugin: function(xx) {
-             ! function(xx) {
-               xx["before:highlightBlock"] && !xx["before:highlightElement"] && (xx["before:highlightElement"] = px => {
-                 xx["before:highlightBlock"](Object.assign({
-                   block: px.el
-                 }, px))
-               }), xx["after:highlightBlock"] && !xx["after:highlightElement"] && (xx["after:highlightElement"] = px => {
-                 xx["after:highlightBlock"](Object.assign({
-                   block: px.el
-                 }, px))
-               })
-             }(xx), Ux.push(xx)
+           precisionBar: {
+             speed: .5,
+             Cf: .15,
+             label: [{
+               str: "Click when the marker is within the green zone."
+             }],
+             icon: "",
+             scale: 1,
+             rotation: 0
```

#### 49. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L954-L955` → after: `L1105-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1105-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1105-L1113) · [Before (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L954-L955)

```diff
-           removePlugin: function(xx) {
-             const px = Ux.indexOf(xx); - 1 !== px && Ux.splice(px, 1)
+           rhythmClick: {
+             Uf: 5,
+             tf: 1200,
+             bf: .15,
+             Vf: 3,
+             label: [{
+               str: "Click when the circles align!"
+             }],
+             icon: ""
```

#### 50. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L968-L1152` → after: `L1116-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1116-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1116-L1140) · [Before (L968-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L968-L1152)

```diff
-         for (const gx in tx) "object" === typeof tx[gx] && px(tx[gx]);
-         return Object.assign(xx, tx), xx
-       },
-       sp = kp({});
-     sp.newInstance = () => kp({}), xx.exports = sp, sp.HighlightJS = sp, sp.default = sp
-   },
-   6736: (xx, px, gx) => {
-     gx.d(px, {
-       e: () => Zx
-     });
-     const Zx = gx(6744)
-   },
-   6752: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => sx
-     });
- ... (169 more removed lines; see GitHub link above)
+         var FJ = RP(445),
+           kJ = RP(2383);
+ 
+         function qJ(PP) {
+           return PP.startsWith("fa-")
+         }
+         const eJ = {
+             text: "Text",
+             icon: "Icon",
+             progressBar: "Progress bar",
+             keyBinding: "Key binding",
+             other: "Other"
+           },
+           dJ = {
+             text: "Text",
+             icon: {
+ ... (9 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1155-L1172` → after: `L1155-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1155-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1155-L1160) · [Before (L1155-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1155-L1172)

```diff
-             match: [/class/, /\s+/, gx],
-             scope: {
-               1: "keyword",
-               3: "title.class"
-             }
-           }]
-         },
-         ex = {
-           relevance: 0,
-           match: px.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
-           className: "title.class",
-           keywords: {
-             _: [...bx, ...Fx]
-           }
-         },
-         Xx = {
- ... (2 more removed lines; see GitHub link above)
+             path: ["style", "fontSize"],
+             label: "Font size",
+             field: {
+               kind: "size"
+             },
+             defaultText: "1em"
```

#### 52. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1174-L1268` → after: `L1162-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1162-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1162-L1168) · [Before (L1174-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1174-L1268)

```diff
-             match: [/function/, /\s*(?=\()/]
-           }],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           label: "func.def",
-           contains: [Hx],
-           illegal: /%/
-         };
-       const yx = {
-         match: px.concat(/\b/, (Dx = [...fx, "super", "import"].map((xx => `${xx}\\s*\\(`)), px.concat("(?!", Dx.join("|"), ")")), gx, px.lookahead(/\s*\(/)),
-         className: "title.function",
-         relevance: 0
-       };
-       var Dx;
- ... (79 more removed lines; see GitHub link above)
+             path: ["style", "fontWeight"],
+             label: "Font weight",
+             field: {
+               kind: "choice",
+               options: ["normal", "bold", "100", "200", "300", "400", "500", "600", "700", "800", "900"]
+             },
+             defaultText: "normal"
```

#### 53. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1270-L1271` → after: `L1170-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1170-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1170-L1176) · [Before (L1270-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1270-L1271)

```diff
-             vs: /,/,
-             relevance: 0
+             path: ["style", "fontStyle"],
+             label: "Font style",
+             field: {
+               kind: "choice",
+               options: ["normal", "italic"]
+             },
+             defaultText: "normal"
```

#### 54. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1273-L1278` → after: `L1178-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1178-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1178-L1201) · [Before (L1273-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1273-L1278)

```diff
-             match: /\s+/,
-             relevance: 0
-           }, {
-             variants: [{
-               vs: sx,
-               end: ax
+             path: ["style", "opacity"],
+             label: "Opacity",
+             field: {
+               kind: "fraction"
+             },
+             defaultText: "1"
+           }],
+           QJ = {
+             text: [{
+               path: ["str"],
+               label: "Text",
+               field: {
+                 kind: "text",
+                 multiline: !0
+               },
+               isRequired: !0
+ ... (8 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1280` → after: `L1203-L1215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1203-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1203-L1215) · [Before (L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1280)

```diff
-               match: /<[A-Za-z0-9\\._:-]+\s*\/>/
+               path: ["style", "color"],
+               label: "Colour",
+               field: {
+                 kind: "colour"
+               },
+               defaultText: "None, or the text's for Font Awesome"
+             }, {
+               path: ["style", "fontSize"],
+               label: "Size",
+               field: {
+                 kind: "size"
+               },
+               defaultText: "1.8em"
```

#### 56. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1282-L1284` → after: `L1217-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1217-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1217-L1222) · [Before (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1282-L1284)

```diff
-               vs: wx.vs,
-               "on:begin": wx.isTrulyOpeningTag,
-               end: wx.end
+               path: ["style", "opacity"],
+               label: "Opacity",
+               field: {
+                 kind: "fraction"
+               },
+               defaultText: "1"
```

#### 57. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1286-L1418` → after: `L1224-L1319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1224-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1224-L1319) · [Before (L1286-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1286-L1418)

```diff
-             subLanguage: "xml",
-             contains: [{
-               vs: wx.vs,
-               end: wx.end,
-               skip: !0,
-               contains: ["self"]
-             }]
-           }]
-         }, Xx, {
-           beginKeywords: "while if switch catch for"
-         }, {
-           vs: "\\b(?!function)" + xx.UNDERSCORE_IDENT_RE + "\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{",
-           returnBegin: !0,
-           label: "func.def",
-           contains: [Hx, xx.inherit(xx.TITLE_MODE, {
-             vs: gx,
- ... (117 more removed lines; see GitHub link above)
+             progressBar: [{
+               path: ["progress"],
+               label: "Progress",
+               field: {
+                 kind: "fraction"
+               },
+               isRequired: !0
+             }, {
+               path: ["width"],
+               label: "Width",
+               field: {
+                 kind: "size"
+               },
+               defaultText: "4em"
+             }, {
+               path: ["height"],
+ ... (80 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1420-L1428` → after: `L1321-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1321-L1331) · [Before (L1420-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1420-L1428)

```diff
-         },
-         hx = {
-           vs: ".?gql`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [xx.BACKSLASH_ESCAPE, dx],
-             subLanguage: "graphql"
+         }
+         const VJ = /^[A-Za-z_$][\w$]*$/;
+ 
+         function EJ(PP) {
+           if (Array.isArray(PP)) return `[${PP.map(EJ).join(", ")}]`;
+           if (PP && "object" === typeof PP) {
+             const JP = Object.entries(PP).map((PP => {
+               let [JP, RP] = PP;
+               return `${VJ.test(JP)?JP:JSON.stringify(JP)}: ${EJ(RP)}`
+             }));
+             return 0 === JP.length ? "{}" : `{ ${JP.join(", ")} }`
```

#### 59. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1430-L1498` → after: `L1333-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1333-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1333-L1358) · [Before (L1430-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1430-L1498)

```diff
-         },
-         nx = {
-           className: "string",
-           vs: "`",
-           end: "`",
-           contains: [xx.BACKSLASH_ESCAPE, dx]
-         },
-         ox = {
-           className: "comment",
-           variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
-             relevance: 0,
-             contains: [{
-               vs: "(?=@[A-Za-z]+)",
-               relevance: 0,
-               contains: [{
-                 className: "doctag",
- ... (53 more removed lines; see GitHub link above)
+           return JSON.stringify(PP)
+         }
+ 
+         function uJ(PP) {
+           const JP = PP.map(EJ),
+             RP = `[${JP.join(", ")}]`;
+           return RP.length <= 60 ? RP : `[\n${JP.map((PP=>`    ${PP},`)).join("\n")}\n]`
+         }
+         const PR = {
+           "\n": "\\n",
+           "\r": "\\r",
+           "\t": "\\t"
+         };
+ 
+         function JR(PP) {
+           let JP = "";
+ ... (10 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1500-L1504` → after: `L1360-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1360-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1360-L1407) · [Before (L1500-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1500-L1504)

```diff
-           }, {
-             match: [/class/, /\s+/, gx],
-             scope: {
-               1: "keyword",
-               3: "title.class"
+           }
+           return `"${JP}"`
+         }
+ 
+         function RR(PP) {
+           if ("string" === typeof PP) return !0;
+           if (!PP || "object" !== typeof PP || Array.isArray(PP)) return !1;
+           const JP = PP;
+           return "ProgressBar" === JP.type ? "number" === typeof JP.progress : "StyledKeyBinding" === JP.type ? kJ.g.includes(JP.action) : "string" === typeof JP.icon || "string" === typeof JP.str || "string" === typeof JP.entityName || "string" === typeof JP.translationKey
+         }
+ 
+         function AR(PP) {
+           let JP;
+           try {
+             JP = function(PP) {
+               let JP = "",
+ ... (32 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1515-L1681` → after: `L1410-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1410-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1410-L1420) · [Before (L1515-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1515-L1681)

```diff
-         },
-         Xx = {
-           variants: [{
-             match: [/function/, /\s+/, gx, /(?=\s*\()/]
-           }, {
-             match: [/function/, /\s*(?=\()/]
-           }],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           label: "func.def",
-           contains: [Hx],
-           illegal: /%/
-         };
-       const yx = {
- ... (151 more removed lines; see GitHub link above)
+           if (!Array.isArray(JP)) return {
+             parts: null,
+             error: 'Styled text is an array, e.g. ["Hello ", { str: "world" }]'
+           };
+           const RP = JP.findIndex((PP => !RR(PP)));
+           return -1 !== RP ? {
+             parts: null,
+             error: `Part ${RP+1} isn't one Bloxd draws: use a string, { str }, { icon }, a ProgressBar or a StyledKeyBinding.`
+           } : {
+             parts: JP,
+             error: null
```

#### 62. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1683-L1690` → after: `L1422-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1422-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1422-L1429) · [Before (L1683-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1683-L1690)

```diff
-         },
-         ax = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
-             keyword: "interface extends",
-             built_in: Fx
+         }
+         const fR = 1 / rJ.d.clientTicksPerSecond,
+           sR = 700,
+           SR = {
+             type: null,
+             parameters: null,
+             state: null,
+             isActive: !1
```

#### 63. `bundles/bloxd.io/chunks/js/107.js` (Changed code · before: `L1692-L1728` → after: `L1431-L7385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0faR1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-bf6ce013c4fc11798c8596f802f3d342116e99a29eaabb79544637b99b0bf0fa) · [After (L1431-L7385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/107.js#L1431-L7385) · [Before (L1692-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/107.js#L1692-L1728)

```diff
-           contains: [gx.exports.CLASS_REFERENCE]
-         },
-         wx = {
-           $pattern: Zx,
-           keyword: Px.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
-           literal: Ux,
-           built_in: kx.concat(Fx),
-           "variable.language": zx
-         },
-         Nx = {
-           className: "meta",
-           vs: "@" + bx
-         },
-         lx = (xx, px, gx) => {
-           const Zx = xx.contains.findIndex((xx => xx.label === px));
-           if (-1 === Zx) throw new Error("can not find mode to replace");
- ... (21 more removed lines; see GitHub link above)
+           GR = {
+             progressBar: cJ.progressBar.mf,
+             timedClick: cJ.timedClick.icon,
+             gravityBar: cJ.gravityBar.icon,
+             precisionBar: cJ.precisionBar.icon,
+             rhythmClick: cJ.rhythmClick.icon
+           };
+ 
+         function lR(PP) {
+           let {
+             type: JP
+           } = PP;
+           const [RP, fP] = (0, AP.useState)("ready"), [SP, GP] = (0, AP.useState)(1), [lP, wP] = (0, AP.useState)(!0), IP = (0, AP.useRef)(null), gP = (0, AP.useRef)(null), jP = (0, AP.useRef)(null), vP = (0, AP.useRef)(new Set), zP = (0, AP.useRef)(!1), xP = GR[JP], LP = (0, AP. … [truncated]
+             getState: () => {
+               var PP, JP;
+               return null !== (PP = null === (JP = jP.current) || void 0 === JP ? void 0 : JP.getState()) && void 0 !== PP ? PP : SR
+ ... (5939 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/108.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/108.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141)

#### 1. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L4` → after: `L4-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L4-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/108.js#L4-L974) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/108.js#L4)

```diff
-   6766: (xx, px, gx) => {
+   6770: PP => {
+     function JP(PP) {
+       return PP instanceof Map ? PP.clear = PP.delete = PP.set = function() {
+         throw new Error("map is read-only")
+       } : PP instanceof Set && (PP.add = PP.clear = PP.delete = function() {
+         throw new Error("set is read-only")
+       }), Object.freeze(PP), Object.getOwnPropertyNames(PP).forEach((RP => {
+         const AP = PP[RP],
+           fP = typeof AP;
+         "object" !== fP && "function" !== fP || Object.isFrozen(AP) || JP(AP)
+       })), PP
+     }
+     class RP {
+       constructor(PP) {
+         void 0 === PP.data && (PP.data = {}), this.data = PP.data, this.isMatchIgnored = !1
+       }
+ ... (955 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L6` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/108.js#L976) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/108.js#L6)

```diff
-       b: () => lx
+       d: () => AP
```

#### 3. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L8-L17` → after: `L978-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L978-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/108.js#L978-L991) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/108.js#L8-L17)

```diff
-     const Zx = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       Px = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       Ux = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       bx = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Fx = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       fx = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var zx = gx(6772),
-       kx = gx(6777);
-     const sx = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       ax = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+     const AP = RP(6770)
+   },
+   6777: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => gP
+     });
+     const AP = "[A-Za-z$_][0-9A-Za-z$_]*",
+       fP = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
+       sP = ["true", "false", "null", "undefined", "NaN", "Infinity"],
+       SP = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
+       GP = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
+       lP = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
+       wP = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
+       IP = [].concat(lP, SP, GP);
```

#### 4. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L20` → after: `L994-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L994-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/108.js#L994-L1323) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/108.js#L20)

```diff
-       return xx.split("\n").filter((xx => xx.startsWith("## "))).map((xx => xx.replace(/^## (.+)$/gm, "$1").trim()))
+       const JP = PP.regex,
+         RP = AP,
+         gP = "<>",
+         jP = "</>",
+         vP = {
+           Yg: /<[A-Za-z0-9\\._:-]+/,
+           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
+           isTrulyOpeningTag: (PP, JP) => {
+             const RP = PP[0].length + PP.index,
+               AP = PP.input[RP];
+             if ("<" === AP || "," === AP) return void JP.ignoreMatch();
+             let fP;
+             ">" === AP && (((PP, JP) => {
+               let {
+                 after: RP
+               } = JP;
+ ... (314 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/108.js` (Changed code · before: `L24-L112` → after: `L1340-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-2a8af291b2f0e0d01c5a1c67bb50fa8939c5ce3431d18fd598bc5f2d12f4b141) · [After (L1340-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/108.js#L1340-L1724) · [Before (L24-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/108.js#L24-L112)

```diff
-       return xx.split("\n").map(((xx, px) => 0 === px ? xx.trim() : xx.trim().replace(/^# ?/gm, " "))).join("\n\n")
-     }
-     const lx = [{
-       id: "readme",
-       title: "Getting started",
-       content: '# Getting started\n\nThere are three places to write JavaScript in Bloxd: code blocks, code boards and World Code. Code in any of them controls the game through `api`, in custom games and worlds. Only players who can edit code (the `canEditCode` client option) can … [truncated]
-     }, {
-       id: "snippets",
-       title: "Snippets",
-       content: ax,
-       subsections: wx(ax)
-     }, {
-       id: "changelog",
-       title: "Changelog",
-       content: '# Changelog\n\nHere you can discover the latest changes to the API.\n\n### 24th November 2026\n- A `"follow"` [`gameCamera`](#clientOptions-gameCamera) takes `anchor: "eye"`, to watch another player through their eyes: it sits at their eye and looks where they loo … [truncated]
-     }, {
- ... (73 more removed lines; see GitHub link above)
+       const JP = PP.regex,
+         RP = AP,
+         gP = "<>",
+         jP = "</>",
+         vP = {
+           Yg: /<[A-Za-z0-9\\._:-]+/,
+           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
+           isTrulyOpeningTag: (PP, JP) => {
+             const RP = PP[0].length + PP.index,
+               AP = PP.input[RP];
+             if ("<" === AP || "," === AP) return void JP.ignoreMatch();
+             let fP;
+             ">" === AP && (((PP, JP) => {
+               let {
+                 after: RP
+               } = JP;
+ ... (369 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/109.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/109.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df)

#### 1. `bundles/bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L5` → after: `L4-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-da3fcc6f23ce0c6919dd7a302258d14c319532a8cd3828742e1479373f95a9df) · [After (L4-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/109.js#L4-L112) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/109.js#L4-L5)

```diff
-   6772: xx => {
-     xx.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   6791: (PP, JP, RP) => {
+     RP.d(JP, {
+       e: () => zP
+     });
+     const AP = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
+       fP = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
+       sP = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
+       SP = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
+       GP = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
+       lP = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
+     var wP = RP(6798),
+       IP = RP(6806);
+     const gP = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
+       jP = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+ 
+     function vP(PP) {
+ ... (93 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/110.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/110.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a)

#### 1. `bundles/bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-c1615fd3ee094e9391c6fa3f110160b5f0d173f27fb5facbd5f48edf4fbf9a7a) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/110.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/110.js#L4-L5)

```diff
-   6777: xx => {
-     xx.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
+   6798: PP => {
+     PP.exports = '# Block Names (1590 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/111.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/111.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4)

#### 1. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111, 754];
+ export const ids = [111];
```

#### 2. `bundles/bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L1945` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-569aa21d44912875a95c2f29f93c945056d484073a07a0e6b648fb457c00efc4) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/111.js#L4-L5) · [Before (L4-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/111.js#L4-L1945)

```diff
-   56903: (xx, px, gx) => {
-     gx.d(px, {
-       d: () => wx,
-       e: () => ax,
-       h: () => sx,
-       j: () => zx,
-       m: () => bx,
-       n: () => kx,
-       o: () => Fx
-     });
-     var Zx = gx(74),
-       Px = gx(56860),
-       Ux = gx(56876);
-     const bx = new class {
-       constructor() {
-         this.status = null, this.listeners = new Set, this.statusRequest = new Px.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (xx => {
- ... (1926 more removed lines; see GitHub link above)
+   6806: PP => {
+     PP.exports = "# Item Names (1571 items)\n\nWood Pickaxe\nStone Pickaxe\nIron Pickaxe\nGold Pickaxe\nDiamond Pickaxe\nMoonstone Pickaxe\nGolem Pickaxe\nWood Axe\nStone Axe\nIron Axe\nGold Axe\nDiamond Axe\nMoonstone Axe\nArtisan Axe\nWood Spade\nStone Spade\nIron Spade\nGold S … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/112.js` (0b7cto.2022fe5f → i61msn.7a9e44af)

- **File**: `bundles/bloxd.io/chunks/js/112.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e)

#### 1. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [112];
+ export const ids = [112, 756];
```

#### 2. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L62` → after: `L4-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4-L24) · [Before (L4-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L4-L62)

```diff
-     8583: (xx, px, gx) => {
-       gx.d(px, {
-         b: () => vx
-       });
-       var Zx = gx(74),
-         Px = gx(1770),
-         Ux = gx(1834),
-         bx = gx(2725),
-         Fx = gx(1369),
-         fx = gx(1780),
-         zx = gx(1662),
-         kx = gx(1693),
-         sx = gx(1352),
-         ax = gx.n(sx),
-         wx = gx(8581),
-         Nx = gx(1526);
- ... (43 more removed lines; see GitHub link above)
+   57509: (PP, JP, RP) => {
+     RP.d(JP, {
+       b: () => vP,
+       e: () => jP,
+       g: () => gP,
+       j: () => wP,
+       n: () => SP,
+       r: () => IP,
+       t: () => GP
+     });
+     var AP = RP(71),
+       fP = RP(57471),
+       sP = RP(57481);
+     const SP = new class {
+       constructor() {
+         this.status = null, this.listeners = new Set, this.statusRequest = new fP.ServerBotStatusRequest("/ai-helper/bot-xd/status", "Bot.xd", (PP => {
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L65-L66` → after: `L27-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L27-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L27-L219) · [Before (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L65-L66)

```diff
-       var Ix = gx(1429),
-         cx = gx(1648);
+       setStatus(PP) {
+         this.status = PP;
+         for (const JP of this.listeners) JP()
+       }
+       refresh() {
+         return this.statusRequest.run()
+       }
+     };
+ 
+     function GP() {
+       const [PP, JP] = (0, AP.useState)(SP.getStatus);
+       return (0, AP.useEffect)((() => (JP(SP.getStatus()), SP.subscribe((() => {
+         JP(SP.getStatus())
+       })))), []), PP
+     }
+ 
+ ... (177 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L68-L75` → after: `L221-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L221-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L221-L351) · [Before (L68-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L68-L75)

```diff
-       function vx(xx) {
-         cx.NotificationProvider.showCustomPopup({
-           body: () => (0, Nx.jsx)(dx, {
-             ...xx
-           }),
-           middleScreenPopupClassName: "ApprovalInfoPopup",
-           onClose: () => {},
-           unlockPointerKey: "approvalInfoPopup"
+     function xP(PP, JP) {
+       var RP, AP, fP, sP, SP;
+       const GP = PP[null !== (RP = JP.index) && void 0 !== RP ? RP : 0] ??= {
+         name: "",
+         args: ""
+       };
+       GP.name += null !== (AP = null === (fP = JP.function) || void 0 === fP ? void 0 : fP.name) && void 0 !== AP ? AP : "", GP.args += null !== (sP = null === (SP = JP.function) || void 0 === SP ? void 0 : SP.arguments) && void 0 !== sP ? sP : ""
+     }
+ 
+     function LP(PP) {
+       return "mcp" === PP ? "simple" : PP
+     }
+ 
+     function HP(PP, JP, RP, AP) {
+       let fP = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       return ZP(PP, JP, RP, LP(AP), fP).answer
+ ... (115 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L78-L79` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L387) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L78-L79)

```diff
- 
-       function dx(xx) {
+       run() {
```

#### 6. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L81-L84` → after: `L389-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L389-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L389-L526) · [Before (L81-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L81-L84)

```diff
-           schematicId: px,
-           canOverride: gx,
-           onApprovalChanged: sx
-         } = xx;
+           fresh: PP
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           fresh: !1
+         };
+         return PP && null !== this.pending ? this.pending.then((() => this.run())) : (this.pending ??= fP(this.path, {}).then((PP => (this.onStatus(PP), PP))).catch((PP => (console.warn(`AI Helper: ${this.botName}'s usage couldn't be checked`, PP), null))).finally((() => {
+           this.pending = null
+         })), this.pending)
+       }
+     }
+   },
+   57481: (PP, JP, RP) => {
+     RP.d(JP, {
+       A: () => lP,
+       B: () => iP,
+       E: () => aP,
+       I: () => XP,
+ ... (122 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L86-L105` → after: `L528-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L528-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L528-L1051) · [Before (L86-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L86-L105)

```diff
-           t: ax
-         } = (0, Ix.D)(), {
-           userContext: wx
-         } = (0, Fx.c)(), cx = (0, bx.c)(), [vx, dx] = (0, Zx.useState)(null), [Yx, qx] = (0, Zx.useState)(null), [hx, nx] = (0, Zx.useState)(!1), ox = (0, Zx.useCallback)((() => {
-           qx(null), Ux.e.getGameApprovalInfo(wx, px).then((xx => {
-             cx.current && dx(xx)
-           })).catch((xx => {
-             console.error("Failed to get game approval info", xx), cx.current && qx(ax("studio:approvalLoadFailed"))
-           }))
-         }), [wx, px, cx, ax]);
-         (0, Zx.useEffect)((() => {
-           ox()
-         }), [ox]);
-         const Lx = xx => {
-           hx || (nx(!0), Ux.e.setGameApproval(wx, px, xx).then((() => {
-             null === sx || void 0 === sx || sx(), cx.current && ox()
- ... (4 more removed lines; see GitHub link above)
+           status: JP
+         } = this.state, RP = {
+           ...this.state,
+           ...PP
+         };
+         this.update({
+           ...PP,
+           picked: this.state.picked && (null === JP || TP(JP, RP))
+         })
+       }
+       refresh(PP) {
+         return this.statusRequest.run(PP)
+       }
+       update(PP) {
+         this.state = {
+           ...this.state,
+ ... (508 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L108-L143` → after: `L1083-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1083-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1083-L1162) · [Before (L108-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L108-L143)

```diff
-         return (0, Nx.jsxs)("div", {
-           className: "ApprovalInfoPopupBody",
-           children: [(0, Nx.jsx)("h1", {
-             className: "ApprovalInfoPopupTitle",
-             children: ax("studio:approvalTitle")
-           }), !vx && !Yx && (0, Nx.jsx)("div", {
-             className: "ApprovalInfoPopupLoader",
-             children: (0, Nx.jsx)(fx.e, {})
-           }), Yx && (0, Nx.jsx)("div", {
-             className: "ApprovalInfoPopupError",
-             children: Yx
-           }), vx && (0, Nx.jsxs)(Nx.Fragment, {
-             children: [(0, Nx.jsx)(lx, {
-               info: vx
-             }), gx && (0, Nx.jsxs)("div", {
-               className: "ApprovalInfoPopupActions",
- ... (20 more removed lines; see GitHub link above)
+       return (0, yP.jsxs)("div", {
+         className: "WorldCodeAiModelList",
+         role: "radiogroup",
+         "aria-labelledby": JP,
+         children: [MP("Bot.xd (free)", (0, lP.b)(rP), null, (0, lP.e)(rP)), (0, yP.jsx)(DP, {
+           name: SP.A,
+           hint: (0, SP.n)(OP),
+           hintAction: null === XP && (0, yP.jsx)(GP.e, {
+             status: OP.status
+           }),
+           choice: zP,
+           selected: OP.picked && null === XP,
+           radioName: CP,
+           onSelect: () => {
+             var PP, JP;
+             (0, SP.j)(null !== (PP = null === (JP = OP.status) || void 0 === JP ? void 0 : JP.provider) && void 0 !== PP ? PP : "ovh") && SP.T.pv()
+ ... (64 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L145` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1164) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L145)

```diff
-                     Lx(!1)
+                     FP(null), wP(PP)
```

#### 10. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L147-L159` → after: `L1166-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1166-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1166-L1172) · [Before (L147-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L147-L159)

```diff
-                   disabled: hx,
-                   children: [(0, Nx.jsx)(kx.b, {
-                     name: "xmark"
-                   }), " ", ax("studio:approvalDeny")]
-                 })
-               }), null !== vx.manualOverride && (0, Nx.jsx)(zx.h, {
-                 tooltipInner: (0, Nx.jsx)("div", {
-                   children: ax("studio:approvalClearOverrideTooltip")
-                 }),
-                 children: (0, Nx.jsxs)(Px.g, {
-                   className: "ApprovalInfoPopupActionButton",
-                   onClick: () => {
-                     Lx(null)
+                   children: "Yes"
+                 }), (0, yP.jsx)("button", {
+                   className: "WorldCodeAiLinkButton",
+                   "aria-label": `No, keep ${lP} key`,
+                   autoFocus: !0,
+                   onClick: PP => {
+                     QP(PP.currentTarget)
```

#### 11. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L161-L165` → after: `L1174-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1174-L1175) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L161-L165)

```diff
-                   disabled: hx,
-                   children: [(0, Nx.jsx)(kx.b, {
-                     name: "arrows-rotate"
-                   }), " ", ax("studio:approvalClearOverride")]
-                 })
+                   children: "No"
+                 })]
```

#### 12. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L169` → after: `L1273-L1324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1273-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1273-L1324) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L169)

```diff
-         })
+         }), zP && (0, SP.jsx)("div", {
+           className: "WorldCodeAiLogBody",
+           children: fP
+         })]
+       })
+     }
+     var lP = RP(57479),
+       wP = RP(2404),
+       IP = RP(8537),
+       gP = RP(1784),
+       jP = RP(40760),
+       vP = RP(1706),
+       yP = RP(6791),
+       zP = RP(40747),
+       pP = RP(40795),
+       xP = RP(57367),
+ ... (36 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L171-L245` → after: `L1326-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1326-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1326-L1358) · [Before (L171-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L171-L245)

```diff
-     },
-     8581: (xx, px, gx) => {
-       gx.d(px, {
-         b: () => Fx,
-         c: () => bx
-       });
-       var Zx = gx(488),
-         Px = gx(1429);
-       const Ux = {
-         manuallyApproved: "studio:approvalStatusManuallyApproved",
-         manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-         manuallyDenied: "studio:approvalStatusManuallyDenied",
-         autoApproved: "studio:approvalStatusAutoApproved",
-         notApproved: "studio:approvalStatusNotApproved",
-         notIndexed: "studio:approvalStatusNotIndexed"
-       };
- ... (59 more removed lines; see GitHub link above)
+     }
+     const hP = "functions";
+ 
+     function aP(PP) {
+       return PP.trim().toLowerCase().replace(/[\s_]+/g, " ").replace(/s?$/, "s")
+     }
+ 
+     function YP(PP) {
+       return "get_docs" === PP.name || "fetch_url" === PP.name
+     }
+     async function iP(PP, JP) {
+       var RP;
+       const AP = TP(PP),
+         fP = JP => ({
+           result: {
+             tool: PP.name,
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L250-L251` → after: `L1445-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1445-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1445-L1448) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L250-L251)

```diff
-       function Fx(xx) {
-         return null === xx.manualOverride && xx.rows.some((xx => "reportHold" === xx.kind && !xx.passed))
+     function QP(PP) {
+       return {
+         model: PP.model,
+         text: qP(PP.text, cP)
```

#### 15. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L253-L267` → after: `L1450-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1450-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1450-L1454) · [Before (L253-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L253-L267)

```diff
-     },
-     8555: (xx, px, gx) => {
-       gx.d(px, {
-         d: () => sx,
-         g: () => bx,
-         h: () => Fx
-       });
-       gx(8553);
-       var Zx = gx(74),
-         Px = gx(6785),
-         Ux = gx(1526);
-       const bx = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
- 
-       function Fx(xx, px) {
-         return xx === px ? xx : `${xx} (${px})`
+     }
+     class CP {
+       constructor() {
+         let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bP;
+         this.xg = PP, this.chatId = (0, dP.e)(12), this.open = new Map
```

#### 16. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L269-L284` → after: `L1456-L1458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1456-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1456-L1458) · [Before (L269-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L269-L284)

```diff
- 
-       function fx(xx) {
-         const px = [];
-         let gx = 0;
-         for (const Zx of xx.matchAll(bx)) {
-           Zx.index > gx && px.push(xx.slice(gx, Zx.index));
-           const [, Px, bx, fx, zx, kx, sx] = Zx;
-           void 0 !== Px ? px.push(Fx(Px, bx)) : void 0 !== fx || void 0 !== zx ? px.push((0, Ux.jsx)("strong", {
-             children: null !== fx && void 0 !== fx ? fx : zx
-           }, Zx.index)) : void 0 !== kx ? px.push((0, Ux.jsx)("em", {
-             children: kx
-           }, Zx.index)) : px.push((0, Ux.jsx)("code", {
-             children: sx
-           }, Zx.index)), gx = Zx.index + Zx[0].length
-         }
-         return gx < xx.length && px.push(xx.slice(gx)), px
+       requestStarted(PP, JP) {
+         const RP = this.open.get(PP);
+         RP && (clearTimeout(RP.timer), JP || (this.open.delete(PP), this.send(RP.xg)))
```

#### 17. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L286-L296` → after: `L1460-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1460-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1460-L1466) · [Before (L286-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L286-L296)

```diff
- 
-       function zx(xx, px) {
-         let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-         const Zx = xx.map(((xx, px) => (0, Ux.jsxs)("li", {
-           children: [fx(xx.text), xx.children.length > 0 && zx(xx.children, !1)]
-         }, px)));
-         return px ? (0, Ux.jsx)("ol", {
-           start: gx,
-           children: Zx
-         }) : (0, Ux.jsx)("ul", {
-           children: Zx
+       answered(PP, JP, RP) {
+         if ("" === RP.text.trim()) return;
+         const AP = this.open.get(PP);
+         if (AP) return void(AP.xg.responses.length < FP && AP.xg.responses.push(QP(RP)));
+         const fP = BP(this.chatId, JP, [RP], null === JP.safetyScores ? "" : "ok");
+         fP && this.open.set(PP, {
+           xg: fP
```

#### 18. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L300-L343` → after: `L1541-L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1541-L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1541-L1837) · [Before (L300-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L300-L343)

```diff
-       function kx(xx, px) {
-         switch (xx.kind) {
-           case "heading":
-             return xx.level <= 2 ? (0, Ux.jsx)("h3", {
-               children: fx(xx.text)
-             }, px) : (0, Ux.jsx)("h4", {
-               children: fx(xx.text)
-             }, px);
-           case "paragraph":
-             return (0, Ux.jsx)("p", {
-               children: fx(xx.text)
-             }, px);
-           case "list":
-             return (0, Ux.jsx)(Zx.Fragment, {
-               children: zx(xx.items, xx.ordered)
-             }, px);
- ... (28 more removed lines; see GitHub link above)
+     function sJ(PP, JP, RP) {
+       const AP = PP => new WP.e("unavailable", RP ? `${PP} ${RP}` : PP);
+       switch (PP) {
+         case "unavailable": {
+           const PP = JP ? (0, RJ.j)(JP) : null;
+           return null === PP ? new WP.e("unavailable") : "noUsageLeft" === (null === JP || void 0 === JP ? void 0 : JP.availability) ? AP(PP) : new WP.e("unavailable", PP)
+         }
+         case "busy":
+           return new WP.e("busy");
+         case "unchecked":
+           return new WP.e("checkUnavailable");
+         case "tooLong":
+           return JP ? AP((0, RJ.g)(JP)) : new WP.e("tooLarge");
+         case "tooLarge":
+           return new WP.e("tooLarge");
+         case "failed":
+ ... (281 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L346-L347` → after: `L1840-L1925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1840-L1925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1840-L1925) · [Before (L346-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L346-L347)

```diff
- 
-       function sx(xx) {
+       return []
+     }
+ 
+     function iJ(PP, JP) {
+       var RP;
+       if (!/^[A-Za-z_$][\w$]*$/.test(JP)) return;
+       const AP = JP.replaceAll("$", "\\$"),
+         fP = `\\((?:[^()]*[\\s,])?${AP}(?![\\w$])[^()]*\\)`,
+         sP = new RegExp(`(?:const|let|var)\\s+${AP}(?![\\w$])|${AP}\\s*(?:\\+?=(?![=>])|=>)|${fP}\\s*=>|function\\s*[\\w$]*\\s*${fP}`, "g");
+       return 1 === (0, IJ.d)(PP, sP, IJ.l).length ? null === (RP = new RegExp(`\\b(?:const|let|var)\\s+${AP}\\s*=\\s*${aJ}\\s*(?:;|//|$)`, "m").exec(PP)) || void 0 === RP ? void 0 : RP[1] : void 0
+     }
+ 
+     function WJ(PP, JP, RP) {
+       let AP;
+       const fP = function(PP) {
+         const JP = PP.split("\n").slice(1).map((PP => PP.trim())).find((PP => "" !== PP && !PP.startsWith("#") && !PP.startsWith("|") && !PP.startsWith("**") && !PP.startsWith("```")));
+ ... (70 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L349-L360` → after: `L1927-L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L1927-L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L1927-L2083) · [Before (L349-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L349-L360)

```diff
-           markdown: px
-         } = xx, gx = 0;
-         return (0, Ux.jsx)("div", {
-           className: "StudioAiAnswerText",
-           children: (0, Px.A)(px).map(((xx, px) => {
-             if ("list" !== xx.kind || !xx.ordered) return gx = 0, kx(xx, px);
-             const Px = gx + 1;
-             return gx += xx.items.length, (0, Ux.jsx)(Zx.Fragment, {
-               children: zx(xx.items, !0, Px)
-             }, px)
-           }))
-         })
+           type: JP
+         } = PP;
+         return void 0 !== JP && /^(ItemName|BlockName)\b/.test(JP)
+       })),
+       SP = YJ(PP, AP.index + AP[0].length);
+     SP.forEach(((AP, fP) => {
+       var GP, lP, wP, IP;
+       if (!sP[fP] && (fP !== SP.length - 1 || !sP[sP.length - 1])) return;
+       const gP = null === (GP = /^CONFIG\.([\w$]+)$/.exec(AP)) || void 0 === GP ? void 0 : GP[1],
+         jP = gP ? null === (lP = new RegExp(`(?:^|[{,])\\s*${gP.replaceAll("$","\\$")}\\s*:\\s*${aJ}`, "m").exec(PP)) || void 0 === lP ? void 0 : lP[1] : void 0,
+         vP = iJ(PP, AP),
+         yP = null !== (wP = null === (IP = new RegExp(`\\?\\s*${aJ}\\s*:\\s*${aJ}$`).exec(AP)) || void 0 === IP ? void 0 : IP.slice(1)) && void 0 !== wP ? wP : [];
+       for (const PP of [null !== (zP = null !== jP && void 0 !== jP ? jP : vP) && void 0 !== zP ? zP : AP, ...yP]) {
+         var zP;
+         const AP = /^(["'`])([^"'`]+)\1$/.exec(PP),
+           fP = "`" === (null === AP || void 0 === AP ? void 0 : AP[1]) && AP[2].includes("${");
+ ... (141 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L363-L432` → after: `L2095-L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2095-L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L2095-L2411) · [Before (L363-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L363-L432)

```diff
-     6953: (xx, px, gx) => {
-         gx.r(px), gx.d(px, {
-           default: () => ci
-         });
-         var Zx = gx(74),
-           Px = gx(1855),
-           Ux = gx(1352),
-           bx = gx.n(Ux),
-           Fx = gx(1333),
-           fx = gx(462),
-           zx = gx(475),
-           kx = gx(775),
-           sx = gx(488),
-           ax = gx(1870),
-           wx = gx(1327),
-           Nx = gx(1429),
- ... (54 more removed lines; see GitHub link above)
+     sP = pJ(PP),
+     SP = sP.filter((PP => !zJ.has(PP)));
+   for (const gP of sP)
+     for (const PP of Object.hasOwn(yJ, gP) ? yJ[gP] : []) fP(this.byName.get(PP), 6);
+   for (const gP of `${PP}\n${JP}`.matchAll(/\bapi\.(\w+)|\b(on[A-Z]\w+|tick|playerCommand)\b|"(\w+)"/g)) {
+     var GP, lP;
+     fP(this.byName.get(null !== (GP = null !== (lP = gP[1]) && void 0 !== lP ? lP : gP[2]) && void 0 !== GP ? GP : gP[3]), gP[1] || gP[2] ? 4 : 2)
+   }
+   for (const gP of (0, IJ.d)(JP, /([A-Za-z_$][\w$]*)\s*\(/g, IJ.l)) {
+     const PP = this.byName.get(gP[1]);
+     "helper" === (null === PP || void 0 === PP ? void 0 : PP.kind) && fP(PP, 3)
+   }
+   const wP = new Set(SP.map(xJ));
+   for (const gP of this.sections) {
+     let PP = 0;
+     for (const JP of wP) {
+ ... (301 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L503-L577` → after: `L2415-L2494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2415-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L2415-L2494) · [Before (L503-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L503-L577)

```diff
-         }
-         var tx = gx(5632),
-           Ox = gx(7117),
-           Vx = gx(1662),
-           Mx = gx(7127),
-           Gx = gx(7517),
-           Sx = gx(8476),
-           ux = gx(8452),
-           ix = gx(8469),
-           rx = gx(8040),
-           mx = gx(8447),
-           Ex = gx(8449),
-           jx = gx(8390),
-           Rx = gx(5152),
-           Ax = gx(8480),
-           xp = gx(8346),
- ... (59 more removed lines; see GitHub link above)
+           qJ().isFunctionLike(PP) || qJ().isCallExpression(PP) || qJ().isNewExpression(PP) || qJ().isTaggedTemplateExpression(PP) || qJ().isPropertyAccessExpression(PP) || qJ().isElementAccessExpression(PP) || qJ().forEachChild(PP, (RP => {
+             GP(RP, JP + (qJ().isPropertyAssignment(PP) ? 1 : 0))
+           }))
+         },
+         lP = BJ(fP, JP);
+       for (const IP of lP)
+         for (const PP of IP.arguments) GP(PP, 0);
+       if (SP.length > 0) {
+         const JP = Math.min(...SP.map((PP => PP.depth)));
+         return (0, dJ.e)(PP, SP.flatMap((PP => PP.depth !== JP || PP.jg ? [] : [PP.edit])))
+       }
+       const wP = lP.flatMap((PP => {
+         const JP = PP.arguments.find((PP => qJ().isStringLiteral(PP) && PP.text === RP));
+         return JP ? [sP(JP, AP)] : []
+       }));
+       return (0, dJ.e)(PP, wP)
+ ... (64 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L579-L596` → after: `L2496-L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2496-L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L2496-L2802) · [Before (L579-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L579-L596)

```diff
-           })
-         }
-         const ap = String.fromCharCode(65279);
- 
-         function wp(xx) {
-           let {
-             fileNameParts: px,
-             getTable: gx,
-             disabled: Zx = !1
-           } = xx;
-           const {
-             t: Px
-           } = (0, Nx.D)();
-           return (0, Bx.jsx)(sp, {
-             small: !0,
-             icon: "download",
- ... (2 more removed lines; see GitHub link above)
+           }
+           qJ().forEachChild(PP, (PP => {
+             SP(PP, lP)
+           }))
+         };
+       return SP(fP, !1), (0, dJ.e)(PP, sP)
+     }(PP, RP, AP, "call" === fP);
+     if ("compared" === fP || "comparedBlock" === fP) {
+       const JP = `(["'])${function(PP){return PP.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")}(RP)}\\1`;
+       return ("comparedBlock" === fP ? [`\\b\\w*[Bb]lock\\w*\\s*[!=]==?\\s*${JP}`, `${JP}\\s*[!=]==?\\s*\\w*[Bb]lock\\w*\\b`] : [`[!=]==?\\s*${JP}`, `${JP}\\s*[!=]==?`, `\\bcase\\s+${JP}\\s*:`, `\\.includes\\(\\s*${JP}\\s*\\)`]).reduce(((PP, JP) => PP.replace(new RegExp(JP, "g"), … [truncated]
+     }
+     if (void 0 !== sP) {
+       return (0, eJ.f)(PP).filter((PP => PP.name === sP && PP.topLevel)).reduceRight(((PP, JP) => PP.slice(0, JP.from) + IR(PP.slice(JP.from, JP.to), RP, AP) + PP.slice(JP.to)), PP)
+     }
+     return IR(PP, RP, AP)
+   }), PP)
+ ... (291 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L598-L604` → after: `L2804-L2877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2804-L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L2804-L2877) · [Before (L598-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L598-L604)

```diff
-               const xx = gx().map((xx => xx.map(bp).join(","))).join("\r\n");
-               (0, kp.downloadBlob)(new Blob([`${ap}${xx}`], {
-                 type: "text/csv;charset=utf-8"
-               }), function(xx) {
-                 const px = xx.map(zp).filter((xx => "" !== xx)).join(" - ");
-                 return `${""===px?"export":px}.csv`
-               }(px))
+               hR.m.removeAll(), jP(!1), IP(null), yP(!0)
+             },
+             children: "Yes"
+           }), (0, SP.jsx)("button", {
+             className: "WorldCodeAiLinkButton",
+             autoFocus: !0,
+             onClick: xP,
+             children: "No"
+           })]
+         }) : (0, SP.jsx)("button", {
+           ref: pP,
+           className: "WorldCodeAiKeyLearnMore",
+           onClick: () => {
+             jP(!0)
+           },
+           children: "Forget all keys"
+ ... (58 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L608-L710` → after: `L2897-L3255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR2897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L2897-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L2897-L3255) · [Before (L608-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L608-L710)

```diff
-         const Np = {
-           hour: "2-digit",
-           minute: "2-digit",
-           hourCycle: "h23"
-         };
- 
-         function lp(xx) {
-           let px = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return new Date(xx).toLocaleDateString(void 0, {
-             day: "numeric",
-             month: "short",
-             timeZone: px ? "UTC" : void 0
-           })
-         }
- 
-         function Ip(xx) {
- ... (87 more removed lines; see GitHub link above)
+       })]
+     }), (0, SP.jsx)(OR, {
+       allowEdits: JP,
+       onAllowEditsChange: RP && (PP => {
+         IP(null), RP(PP)
+       })
+     })]
+   })
+ }
+ var oR = RP(57503);
+ const NR = ["anthropic", "openai", "gemini", "openrouter"];
+ 
+ function cR(PP) {
+   let {
+     provider: JP,
+     children: RP
+ ... (343 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L713-L725` → after: `L3258-L3431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3258-L3431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L3258-L3431) · [Before (L713-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L713-L725)

```diff
-         const np = .6;
- 
-         function op(xx, px, gx, Zx) {
-           if (!xx || 0 === gx.length || Zx <= 0) return null;
-           const Px = "1d" === px ? function(xx) {
-               const px = new Date(xx);
-               return px.setUTCHours(0, 0, 0, 0), px.getTime()
-             }(xx.dateMs) : xx.dateMs,
-             Ux = (Px - gx[0].dateMs) / Zx;
-           return Ux < 0 || Ux > 1 ? null : {
-             dateMs: Px,
-             label: xx.label,
-             alignLeft: Ux > np
+       }), (0, SP.jsx)("button", {
+         type: "submit",
+         className: "WorldCodeAiPrimaryButton WorldCodeAiAddKeySave",
+         disabled: FP,
+         children: FP ? BP ? "Testing the connection\u2026" : "Testing your key\u2026" : tP ? `Save and use ${tP.name}` : BP ? "Test connection" : "Test key"
+       })]
+     })]
+   })
+ }
+ var KR = RP(40771),
+   BR = RP(40769);
+ 
+ function QR(PP) {
+   let {
+     step: JP,
+     placement: RP = "left",
+ ... (158 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L727-L878` → after: `L3433-L3529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3433-L3529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L3433-L3529) · [Before (L727-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L727-L878)

```diff
-         }
- 
-         function Lp(xx) {
-           let {
-             viewBox: px,
-             text: gx,
-             alignLeft: Zx
-           } = xx;
-           return void 0 === (null === px || void 0 === px ? void 0 : px.x) || void 0 === px.y ? null : (0, Bx.jsx)("text", {
-             className: "StudioStatsChartMarkerLabel",
-             x: px.x + (Zx ? -5 : 5),
-             y: px.y + 10,
-             textAnchor: Zx ? "end" : "start",
-             children: gx
-           })
-         }
- ... (136 more removed lines; see GitHub link above)
+         })
+       }), (0, SP.jsxs)("div", {
+         className: "WorldCodeAiModelMenuActions",
+         children: [(0, SP.jsxs)("button", {
+           className: "WorldCodeAiSecondaryButton WorldCodeAiAddKeyButton",
+           onClick: () => {
+             yP(!1), JP()
+           },
+           children: [(0, SP.jsx)("span", {
+             "aria-hidden": "true",
+             children: "+ "
+           }), "Add API key"]
+         }), wP && (0, SP.jsxs)("span", {
+           className: "WorldCodeAiModelMenuBotxd",
+           children: [GP && (HP ? (0, SP.jsxs)("button", {
+             className: "WorldCodeAiKeyLearnMore",
+ ... (81 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L880-L888` → after: `L3531-L3744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3531-L3744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L3531-L3744) · [Before (L880-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L880-L888)

```diff
-             }), "ready" === Px && Ux && (void 0 !== zx || cx) && (0, Bx.jsxs)("div", {
-               className: "StudioStatsChartFooter",
-               children: [zx, cx && (0, Bx.jsxs)("div", {
-                 className: "StudioStatsChartFooterActions",
-                 children: [sx, void 0 !== kx && (0, Bx.jsx)(wp, {
-                   ...kx
-                 })]
-               })]
-             })]
+             }), PP.text.slice(fP + AP.length)]
+           }) : PP.text || " "
+         })]
+       }, JP)
+     }))
+   })
+ }));
+ 
+ function JA(PP) {
+   var JP, RP;
+   if ("undefined" === typeof BroadcastChannel) return;
+   const AP = new BroadcastChannel(PP);
+   return null === (JP = (RP = AP).unref) || void 0 === JP || JP.call(RP), {
+     post: PP => {
+       AP.postMessage(PP)
+     },
+ ... (198 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L890-L914` → after: `L3746-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR3746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L3746-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L3746-L4564) · [Before (L890-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L890-L914)

```diff
-         }
- 
-         function ep(xx) {
-           let {
-             title: px,
-             hoverInfo: gx,
-             anchorId: Zx,
-             status: Px,
-             points: Ux,
-             interval: bx,
-             colour: Fx,
-             formatValue: fx,
-             headerActions: zx,
-             markers: kx,
-             comparisonLabel: sx,
-             seriesLabel: ax,
- ... (9 more removed lines; see GitHub link above)
+         }, PP.id)
+       }))
+     })]
+   })
+ }
+ var wA = RP(57382);
+ 
+ function IA(PP) {
+   let {
+     notes: JP,
+     outline: RP,
+     RY: fP,
+     onDelete: sP
+   } = PP;
+   const [GP, lP] = (0, AP.useState)(""), [wP, IP] = (0, AP.useState)(null), [gP, jP] = (0, AP.useState)(!1), vP = JP.length >= wA.m, yP = RP.callbacks.length + RP.commands.length + RP.functions.length > 0;
+   return (0, SP.jsxs)("div", {
+ ... (803 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L916-L925` → after: `L4566-L4582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4566-L4582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4566-L4582) · [Before (L916-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L916-L925)

```diff
-                 dateMs: null !== (gx = null === (Zx = Ux[px]) || void 0 === Zx ? void 0 : Zx.dateMs) && void 0 !== gx ? gx : 0,
-                 value: xx
-               }
-             }));
-             return Math.max(xx, (0, Pp.N)(gx, fx, wx))
-           }), (0, Pp.N)(Ux, fx, wx));
-           let Cx = Ux;
-           vx.length > 0 && (Cx = Ux.map(((xx, px) => ({
-             ...xx,
-             lineValues: vx.map((xx => {
+                 names: JP,
+                 configKeys: JP.includes("CONFIG") ? (AP = PP.added, AP.flatMap((PP => {
+                   const JP = /^\s+(\w+)\s*:/.exec(PP);
+                   return JP ? [JP[1]] : []
+                 }))) : [],
+                 plainWords: JP.flatMap((PP => {
+                   const JP = lP.get(PP);
+                   return JP ? [JP] : []
+                 })),
+                 onlyAdds: RP,
+                 uses: VA(PP.added),
+                 takesOut: GP,
+                 removedUses: VA(PP.removed)
+               };
+               var AP
+             },
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L927-L956` → after: `L4584-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4584-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4584-L4595) · [Before (L927-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L927-L956)

```diff
-               return null !== (gx = xx.values[px]) && void 0 !== gx ? gx : null
-             }))
-           }))));
-           const Hx = function(xx, px, gx, Zx) {
-             const Px = (null !== xx && void 0 !== xx ? xx : []).map((xx => op(xx, px, gx, Zx))).filter((xx => null !== xx)),
-               Ux = new Set;
-             return Px.filter((xx => {
-               const px = `${xx.dateMs}-${xx.label}`;
-               return !Ux.has(px) && (Ux.add(px), !0)
-             }))
-           }(kx, bx, Ux, Lx);
-           let ex;
-           vx.length > 0 ? ex = (0, Bx.jsx)(Hp, {
-             seriesLabel: dx > 0 ? ax : void 0,
-             seriesColour: Fx,
-             comparisonLabel: qx ? sx : void 0,
- ... (14 more removed lines; see GitHub link above)
+               const RP = /^\s*(?:export\s+)?(?:async\s+)?function\s*\*?\s*(\w+)|^(\w+)\s*=\s*(?:async\s+)?(?:function\b|\([^)]*\)\s*=>|\w+\s*=>)/.exec(PP);
+               return RP ? [null !== (JP = RP[1]) && void 0 !== JP ? JP : RP[2]] : []
+             }))),
+             jP = PP => {
+               const JP = UA(PP);
+               return gP.has(PP) ? `"${JP}"` : JP
+             },
+             vP = [...sP, ...SP, ...GP];
+           if (vP.some((PP => lP.has(PP)))) {
+             const PP = PP => {
+                 const JP = PP.filter((PP => lP.has(PP)));
+                 return MA(JP.length > 0 ? JP.map((PP => {
```

#### 32. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L958-L960` → after: `L4597-L4608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4597-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4597-L4608) · [Before (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L958-L960)

```diff
-                   return null !== (gx = xx.values[px]) && void 0 !== gx ? gx : null
-                 })), ...qx ? qp(xx, hx) : []]))
-               ]
+                   return null !== (JP = lP.get(PP)) && void 0 !== JP ? JP : PP
+                 })) : PP.map(jP))
+               },
+               JP = [sP.length > 0 ? `${PP(sP)} \u2014 changed` : "", SP.length > 0 ? `${PP(SP)} \u2014 added` : "", GP.length > 0 ? `${PP(GP)} \u2014 taken out` : ""].filter(Boolean),
+               RP = [...vP.filter((PP => lP.has(PP))), ...vP.filter((PP => !lP.has(PP)))],
+               AP = wP.every((PP => SP.includes(PP)));
+             return {
+               named: tA(JP.join("; ")),
+               codeNames: RP,
+               takesOut: GP,
+               isPlain: !0,
+               about: IP(wP, AP)
```

#### 33. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L963-L1155` → after: `L4619-L4637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4619-L4637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4619-L4637) · [Before (L963-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L963-L1155)

```diff
-           return (0, Bx.jsx)(Bp, {
-             title: px,
-             hoverInfo: gx,
-             anchorId: Zx,
-             status: Px,
-             hasData: dx > 0 || Yx,
-             headerActions: zx,
-             filters: Ix,
-             legend: ex,
-             csvExport: Xx,
-             children: (0, Bx.jsx)(Mx.e, {
-               width: "100%",
-               height: "100%",
-               children: (0, Bx.jsxs)(Gx.e, {
-                 data: Cx,
-                 margin: {
- ... (177 more removed lines; see GitHub link above)
+           const zP = JP.flatMap((PP => "same" === PP.kind ? [PP.text] : PP.added));
+           for (let pP = zP.length - 1; pP >= 0; pP--) {
+             const PP = zP[pP],
+               JP = /^\s/.test(PP) ? void 0 : KA(PP);
+             if (!JP && "" !== PP.trim() && !/^\s/.test(PP) && !/^(?:\/\/|\/\*|\*)/.test(PP.trim())) break;
+             if (JP) {
+               const RP = BA(PP);
+               return RP ? (lP.set(JP, RP), {
+                 named: `${RP} \u2014 changed`,
+                 codeNames: [JP],
+                 takesOut: [],
+                 isPlain: !0,
+                 about: IP([JP], !1)
+               }) : {
+                 named: `Changes ${/\bfunction\b|=>/.test(PP)?`"${UA(JP)}"`:UA(JP)}`,
+                 codeNames: [JP],
+ ... (3 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1157-L1159` → after: `L4639-L4640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4639-L4640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4639-L4640) · [Before (L1157-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1157-L1159)

```diff
-               return `${xx.slice(0,Zx)}\u2026`
-             }(xx, tp, gx))),
-             Ux = Math.max(0, ...Gp(Px, gx));
+             }
+           }
```

#### 35. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1161-L1163` → after: `L4642-L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4642-L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4642-L4646) · [Before (L1161-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1161-L1163)

```diff
-             rotated: !0,
-             texts: Px,
-             xAxisHeight: Math.max(Qp, Dp + Jp + Ux + Op)
+             named: 0 === PP.added.length ? `Takes out lines from line ${RP}` : `Changes line ${RP}`,
+             codeNames: [],
+             takesOut: [],
+             isPlain: !1,
+             about: IP([], !1)
```

#### 36. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1165-L1167` → after: `L4648-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4648-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4648-L4676) · [Before (L1165-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1165-L1167)

```diff
-         }
- 
-         function ip(xx) {
+         }(PP, fP.slice(0, JP), sP),
+         GP = sP;
+       return sP += PP.added.length, [{
+         index: PP.index,
+         removed: PP.removed,
+         added: PP.added,
+         line: GP,
+         ...SP,
+         ...RP ? {
+           why: RP.why
+         } : {}
+       }]
+     })),
+     GP = function(PP, JP) {
+       const RP = JP ? OA(JP) : [];
+       if (!JP || 0 === RP.length) return PP.map((() => {}));
+ ... (13 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1169-L1203` → after: `L4678-L5288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR4678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L4678-L5288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L4678-L5288) · [Before (L1169-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1169-L1203)

```diff
-           let {
-             x: Zx = 0,
-             y: Px = 0,
-             index: Ux = 0,
-             fill: bx,
-             layout: Fx,
-             labels: fx,
-             openedIndex: zx
-           } = xx;
-           const kx = null !== (px = Fx.texts[Ux]) && void 0 !== px ? px : "",
-             sx = null !== (gx = fx[Ux]) && void 0 !== gx ? gx : "",
-             ax = Ux === zx ? "bold" : void 0,
-             wx = kx !== sx ? (0, Bx.jsx)("title", {
-               children: sx
-             }) : null;
-           return Fx.rotated ? (0, Bx.jsx)("g", {
- ... (19 more removed lines; see GitHub link above)
+           const AP = (null !== (GP = PP.takesOut) && void 0 !== GP ? GP : []).filter((PP => ("CONFIG" === PP || WA.has(PP)) && !SP.has(PP)));
+           return 0 === AP.length || XA({
+             ...PP,
+             names: AP
+           }, JP, RP) || void 0 !== PP.why && rA(RP, OA(PP.why)) || (null !== (lP = PP.removedUses) && void 0 !== lP ? lP : []).some((PP => fP.has(PP))) ? void 0 : "takesOut"
+         }
+         if (!sP[AP]) return PP.onlyAdds ? "adds" : "changes"
+       }))
+     }(SP.map((PP => ({
+       ...PP.about,
+       ...PP.why ? {
+         why: PP.why
+       } : {}
+     }))), JP),
+     lP = SP.map(((PP, JP) => {
+       let {
+ ... (595 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1206-L1207` → after: `L5799-L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR5799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L5799-L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L5799-L6121) · [Before (L1206-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1206-L1207)

```diff
- 
-         function rp(xx) {
+       },
+       update: async (JP, RP) => {
+         if (!await SP()) throw new Error("No IndexedDB: read and write localforage instead");
+         const AP = await PP.getItem(JP).catch((() => null)),
+           fP = await sP("readwrite"),
+           GP = fP.objectStore(VR);
+         let lP;
+         const wP = GP.get(JP);
+         return wP.onsuccess = () => {
+           lP = RP(void 0 === wP.result ? AP : wP.result), GP.put(lP, JP)
+         }, await ER(fP), lP
+       }
+     }
+   }(bR.g),
+   Ns = new class {
+     constructor(PP, JP) {
+ ... (307 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1209-L1233` → after: `L6123-L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6123-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6123-L6132) · [Before (L1209-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1209-L1233)

```diff
-           let {
-             points: Px,
-             colour: Ux,
-             formatValue: bx,
-             allowDecimals: Fx,
-             yAxisWidth: fx,
-             yAxisTicks: zx,
-             openedLabel: kx,
-             openedId: sx
-           } = xx;
-           const ax = (0, Zx.useRef)(null),
-             [wx, Nx] = (0, Zx.useState)(null),
-             lx = (0, Zx.useCallback)((() => {
-               const xx = ax.current;
-               null !== xx && Nx((px => null !== px && px.width === xx.clientWidth && px.height === xx.clientHeight ? px : {
-                 width: xx.clientWidth,
- ... (9 more removed lines; see GitHub link above)
+           const {
+             added: AP,
+             removed: fP
+           } = function(PP) {
+             let JP = 0,
+               RP = 0;
+             for (const AP of (0, NJ.c)(PP.before, PP.after)) "added" === AP.kind ? JP++ : "removed" === AP.kind && RP++;
+             return {
+               added: JP,
+               removed: RP
```

#### 40. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1235-L1278` → after: `L6134-L6213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6134-L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6134-L6213) · [Before (L1235-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1235-L1278)

```diff
-           }), [lx]);
-           const Ix = fx + Vp.left + Vp.right,
-             cx = Ix + Px.length * Wp,
-             vx = Math.max(null !== (px = null === wx || void 0 === wx ? void 0 : wx.width) && void 0 !== px ? px : 0, cx),
-             dx = (0, Zx.useMemo)((() => Px.map((xx => xx.label))), [Px]),
-             Yx = (0, Zx.useMemo)((() => null === wx || null === ax.current ? null : Sp(dx, vx - Ix, ax.current)), [dx, wx, vx, Ix]),
-             qx = (null !== (gx = null === Yx || void 0 === Yx ? void 0 : Yx.xAxisHeight) && void 0 !== gx ? gx : Qp) - Qp,
-             hx = null !== wx && cx > wx.width,
-             nx = null === kx ? -1 : Px.findIndex((xx => xx.raw === kx)),
-             ox = (0, Zx.useRef)(null);
-           return (0, Zx.useLayoutEffect)((() => {
-             const xx = ax.current;
-             if (null === xx || !hx || -1 === nx || ox.current === sx) return;
-             ox.current = sx;
-             const px = (vx - Ix) / dx.length;
-             xx.scrollLeft = fx + Vp.left + (nx + .5) * px - xx.clientWidth / 2
- ... (28 more removed lines; see GitHub link above)
+           }(JJ ? null !== (JP = JJ.find((JP => JP.path === PP.path))) && void 0 !== JP ? JP : {
+             ...PP,
+             after: PP.before
+           } : PP), sP = null !== (RP = UP.get(PP.path)) && void 0 !== RP ? RP : [], GP = "offered" !== WP && "applied" !== WP || "" === PP.before ? [] : function(PP, JP) {
+             const RP = iA(JP);
+             return [...iA(PP)].filter((PP => !RP.has(PP)))
+           }(PP.before, PP.after);
+           return (0, SP.jsxs)("div", {
+             className: "WorldCodeAiChange",
+             children: [(0, SP.jsxs)("div", {
+               className: "WorldCodeAiChangeHeader",
+               children: [(0, SP.jsx)("span", {
+                 className: "WorldCodeAiChangePath",
+                 children: PP.path
+               }), AP > 0 && (0, SP.jsx)("span", {
+                 className: "WorldCodeAiAdded",
+ ... (64 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1280-L1304` → after: `L6215-L6229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6215-L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6215-L6229) · [Before (L1280-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1280-L1304)

```diff
-               }), (0, Bx.jsx)(ix.d, {
-                 stroke: gp.axis,
-                 Hs: {
-                   fontSize: yp
-                 },
-                 tickFormatter: xx => bx(xx),
-                 width: fx,
-                 allowDecimals: Fx,
-                 allowDataOverflow: !0,
-                 domain: void 0 === zx ? void 0 : [0, zx[zx.length - 1]],
-                 ticks: zx
-               }), (0, Bx.jsx)(rx.b, {
-                 content: (0, Bx.jsx)(mp, {
-                   formatValue: bx
-                 }),
-                 shared: !1,
- ... (9 more removed lines; see GitHub link above)
+               }, `${PP.path}:${JP.index}`)))
+             }), PP.why && !bP && !(uP && VP) && (0, SP.jsx)("ul", {
+               className: "WorldCodeAiChangeWhy",
+               children: PP.why.map((PP => (0, SP.jsx)("li", {
+                 children: PP.charAt(0).toUpperCase() + PP.slice(1)
+               }, PP)))
+             }), GP.length > 0 && !(bP && GP.every((PP => sP.some((JP => JP.takesOut.includes(PP)))))) && (0, SP.jsxs)("p", {
+               className: "WorldCodeAiChangeTakenOut",
+               children: ["applied" === WP ? "It took out " : "It also takes out ", GP.slice(0, 6).map((PP => {
+                 var JP;
+                 const RP = null !== (JP = NA(PP)) && void 0 !== JP ? JP : UA(PP);
+                 return RP.charAt(0).toLowerCase() + RP.slice(1)
+               })).join(", "), GP.length > 6 ? ` and ${GP.length-6} more` : "", ".", " ", (0, SP.jsx)("code", {
+                 className: "WorldCodeAiHunkCode",
+                 children: GP.slice(0, 6).join(", ")
```

#### 42. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1306-L1325` → after: `L6231-L6233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6231-L6233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6231-L6233) · [Before (L1306-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1306-L1325)

```diff
-             })
-           })
-         }
- 
-         function mp(xx) {
-           let {
-             active: px,
-             payload: gx,
-             formatValue: Zx
-           } = xx;
-           if (!px || !gx || 0 === gx.length) return null;
-           const Px = gx[0].payload;
-           return (0, Bx.jsxs)("div", {
-             className: "StudioStatsChartTooltip",
-             children: [(0, Bx.jsx)("div", {
-               className: "StudioStatsChartTooltipTitle SmallTextLight",
- ... (4 more removed lines; see GitHub link above)
+             }), (0, SP.jsx)(PA, {
+               change: PP,
+               marked: FP
```

#### 43. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1327` → after: `L6235-L6650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6235-L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6235-L6650) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1327)

```diff
-           })
+           }, PP.path)
+         }))
+       })
+     }), sJ && (0, SP.jsxs)("div", {
+       className: sP()("WorldCodeAiChangeActions", LP && "WorldCodeAiChangeActions-sticky"),
+       children: [RJ.length > 0 && (0, SP.jsxs)("div", {
+         className: "WorldCodeAiWarning",
+         children: [(0, SP.jsx)("p", {
+           className: "WorldCodeAiWarningTitle",
+           children: "Leaving that part out breaks this:"
+         }), (0, SP.jsx)("p", {
+           children: RJ[0]
+         })]
+       }), NP && (0, SP.jsxs)("div", {
+         className: "WorldCodeAiWarning",
+         children: [(0, SP.jsx)("p", {
+ ... (400 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1329-L1336` → after: `L6652-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6652-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6652-L6733) · [Before (L1329-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1329-L1336)

```diff
- 
-         function Ep(xx) {
-           if (!(xx.target instanceof Element)) return;
-           const px = xx.target.closest(".Dropdown-root");
-           if (!(px instanceof HTMLElement)) return;
-           let gx = 0;
-           const Zx = px.closest(".StudioStatsChart");
-           null !== Zx && (gx = Zx.getBoundingClientRect().left + parseFloat(getComputedStyle(Zx).paddingLeft)), px.style.setProperty("--studio-filter-menu-max-width", px.getBoundingClientRect().right - gx + "px")
+         PP.scrollTo({
+           top: fP
+         })
+       } else 0 === DJ.length ? PP.scrollTo({
+         top: 0
+       }) : PP.scrollTo({
+         top: PP.scrollHeight
+       })
+     }), [nJ, DJ, YJ, OJ, ZJ, dJ]), (0, AP.useEffect)((() => {
+       nJ.entries = DJ, nJ.dismissedErrorCounts.set(bP.key, HR)
+     }), [nJ, DJ, HR, bP.key]), (0, AP.useEffect)((() => () => {
+       var PP;
+       null === (PP = NR.current) || void 0 === PP || PP.abort(), JA(),
+         function() {
+           var PP;
+           null === (PP = XP) || void 0 === PP || PP.tearDownNotification()
+ ... (66 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1338-L1347` → after: `L6735-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6735-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6735-L6874) · [Before (L1338-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1338-L1347)

```diff
- 
-         function jp(xx) {
-           let {
-             children: px
-           } = xx;
-           return (0, Bx.jsx)("div", {
-             className: "StudioStatsBarChartFilters",
-             onMouseDownCapture: Ep,
-             onTouchEndCapture: Ep,
-             children: px
+         return null !== (RP = AP) && void 0 !== RP ? RP : cJ(PP)
+       }(iA, FP) : {
+         text: ""
+       }), [iA, FP]),
+       mA = function(PP) {
+         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bP;
+         const RP = fA();
+         return rJ(!1), kJ(!1), aJ((AP => [...AP, {
+           ...PP,
+           id: RP,
+           target: JP
+         }])), RP
+       },
+       OA = PP => PP.target.key === bP.key,
+       rA = (PP, JP) => {
+         aJ((RP => RP.map((RP => RP.id === PP ? {
+ ... (124 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1350-L1388` → after: `L6877-L6980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6877-L6980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6877-L6980) · [Before (L1350-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1350-L1388)

```diff
- 
-         function Rp(xx) {
-           let {
-             title: px,
-             hoverInfo: gx,
-             anchorId: Px,
-             status: Ux,
-             filters: bx,
-             data: Fx,
-             colour: fx,
-             formatValue: zx,
-             allowDecimals: kx = !1,
-             pickedValues: sx,
-             onPickedValuesChange: ax,
-             openedLabel: wx = null,
-             openedId: lx = 0
- ... (23 more removed lines; see GitHub link above)
+         const mJ = {
+             lookups: ZP,
+             lookupRound: nP,
+             worldCodeFiles: DP,
+             viewedPaths: hP
+           },
+           OJ = {
+             retry: cP,
+             retryShown: JP,
+             chatGpt: null === TJ || void 0 === TJ ? void 0 : TJ.chatGpt,
+             retryOptions: {
+               check: IJ,
+               about: SP,
+               planStep: GP,
+               wordsOnly: wP,
+               useFree: FP,
+ ... (88 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1390-L1392` → after: `L6982-L7009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR6982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L6982-L7009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L6982-L7009) · [Before (L1390-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1390-L1392)

```diff
-               if (void 0 !== gx) {
-                 if (Xp(gx)) return gx;
-                 console.warn(`StudioStatsBarChart got ${px.length} filters for data nested more deeply`)
+             };
+           let mP = null;
+           if (BP && !MP && !CP) {
+             const PP = Date.now();
+             oR(PP), iJ({
+               phase: "checking",
+               startedAt: PP,
+               playingThrough: RP,
+               keyModel: AP
+             });
+             const JP = await Yf({
+               ...IJ ? {
+                 request: cP
+               } : {},
+               code: (0, HP.d)(zP, (0, WP.o)(BP.model.callFormat)),
+               schematicId: PJ
+ ... (12 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1394-L1421` → after: `L7011-L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7011-L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7011-L7050) · [Before (L1394-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1394-L1421)

```diff
-             }(Fx, qx) : void 0,
-             nx = Ix("general:default"),
-             ox = (0, Zx.useMemo)((() => void 0 === hx ? [] : function(xx, px) {
-               xx.labels.length !== xx.values.length && console.warn(`StudioStatsBarChart got ${xx.labels.length} labels for ${xx.values.length} values, drawing the shorter`);
-               const gx = Math.min(xx.labels.length, xx.values.length);
-               return xx.labels.slice(0, gx).map(((gx, Zx) => ({
-                 label: "" === gx ? px : gx,
-                 raw: gx,
-                 value: xx.values[Zx]
-               }))).filter((xx => 0 !== xx.value))
-             }(hx, nx)), [hx, nx]),
-             Lx = (0, Zx.useMemo)((() => function(xx, px) {
-               const gx = px.trim().toLowerCase();
-               return "" === gx ? xx : xx.filter((xx => xx.label.toLowerCase().includes(gx)))
-             }(ox, cx)), [ox, cx]),
-             {
- ... (12 more removed lines; see GitHub link above)
+             });
+             if ("ok" !== JP.safety) return void IP(JP, {
+               input: zP,
+               responder: "key",
+               promptVersion: "",
+               safetyScores: JP.scores
+             });
+             mP = JP.scores
+           }
+           const rP = new Map,
+             XP = PP => {
+               var JP;
+               const RP = `${PP.format} ${PP.nativeTools}`,
+                 AP = null !== (JP = rP.get(RP)) && void 0 !== JP ? JP : (0, HP.c)(qs(), zP, PP);
+               return rP.set(RP, AP), AP
+             },
+ ... (24 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1423-L1454` → after: `L7052-L7099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7052-L7099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7052-L7099) · [Before (L1423-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1423-L1454)

```diff
-               const bx = Px.level,
-                 {
-                   yAxisTicks: Fx,
-                   canZoomIn: fx
-                 } = (0, Zx.useMemo)((() => {
-                   const gx = xx.map((xx => xx.value)),
-                     Zx = Math.max(0, ...gx),
-                     Px = (0, Pp.F)(Zx / bx, px),
-                     Ux = (0, Pp.F)(Zx / (2 * bx), px);
-                   if (void 0 === Px || void 0 === Ux) return {
-                     yAxisTicks: Px,
-                     canZoomIn: !1
-                   };
-                   const Fx = Ux[Ux.length - 1];
-                   return {
-                     yAxisTicks: Px,
- ... (16 more removed lines; see GitHub link above)
+               const sP = yJ < 0 ? DJ : DJ.slice(0, yJ),
+                 SP = sP.findLastIndex((PP => "assistant" === PP.role && !PP.isNotice && !PP.leftOut && OA(PP))),
+                 GP = sP[SP],
+                 wP = sP.findIndex((PP => PP.id === aP)),
+                 jP = sP.slice(0, Math.max(0, SP)).findLastIndex((PP => "user" === PP.role)),
+                 vP = void 0 === xP && (void 0 === aP || wP >= 0 && wP < SP && wP >= jP) && void 0 !== GP && function(PP) {
+                   return void 0 === PP || "free" === PP ? "botXd" : "object" === typeof PP && !0 === PP.isSuperBot ? "superBotXd" : null
+                 }(GP.answeredBy) === PP,
+                 yP = (0, WP.x)(AP),
+                 pP = (0, HP.c)(qs(), zP, yP, {
+                   docsInTurn: !0
+                 }),
+                 LP = (0, HP.f)(zP, yP.format),
+                 ZP = "deepseek" === yP.format ? {
+                   Wp: (0, HP.c)(qs(), zP, yP, {
+                     docsInTurn: !0,
+ ... (32 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1456-L1465` → after: `L7101-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7101-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7101-L7153) · [Before (L1456-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1456-L1465)

```diff
-                   }), (0, Bx.jsx)(sp, {
-                     small: !0,
-                     icon: "plus",
-                     label: gx("Zoom In"),
-                     disabled: !fx,
-                     onClick: () => {
-                       Ux({
-                         points: xx,
-                         level: 2 * bx
-                       })
+                   }
+                   const yP = Date.now(),
+                     zP = "system" === (null === (SP = RP[0]) || void 0 === SP ? void 0 : SP.role) ? RP[0].content : "",
+                     pP = JSON.stringify((0, WP.t)(AP)),
+                     xP = null !== fP && fP.bot === PP && fP.system === zP && fP.toolsJson === pP,
+                     LP = null !== GP && void 0 !== GP ? GP : RP[RP.length - 1],
+                     HP = lP && lP.length > 0 ? {
+                       toolResults: lP
+                     } : {},
+                     ZP = {
+                       ...wP ? {
+                         request: wP
+                       } : {},
+                       ...IP ? {
+                         code: IP
+                       } : {},
+ ... (37 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1467` → after: `L7155-L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7155-L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7155-L7187) · [Before (L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1467)

```diff
-                   })]
+                   }
+                   if ("answered" !== nP.outcome) return "newChat" === nP.outcome ? {
+                     kind: "failed"
+                   } : {
+                     kind: nP.outcome,
+                     ..."status" in nP ? {
+                       status: nP.status
+                     } : {}
+                   };
+                   const DP = (0, WP.y)(JP, nP.answer, nP.reasoning, nP.toolCalls, nP.isCutShort);
+                   return null === DP ? {
+                     kind: "failed"
+                   } : {
+                     kind: "answered",
+                     reply: {
+                       ...DP,
+ ... (17 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1469-L1487` → after: `L7189-L7192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7189-L7192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7189-L7192) · [Before (L1469-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1469-L1487)

```diff
-               }
-             }(Lx, kx),
-             ex = void 0 === Tx ? (0, Pp.N)(Lx.map((xx => ({
-               dateMs: 0,
-               value: xx.value
-             }))), zx, kx) : (0, Pp.L)(Tx, zx),
-             Xx = (0, Bx.jsxs)(jp, {
-               children: [(0, Bx.jsx)(Cx.d, {
-                 className: "StudioStatsBarChartNameFilter",
-                 placeholderText: Ix("Filter by name"),
-                 onValueChange: vx
-               }), dx.map(((xx, px) => function(xx) {
-                 return xx.length > 0
-               }(xx) ? (0, Bx.jsx)(Rx.e, {
-                 options: xx,
-                 value: Yx[px],
- ... (3 more removed lines; see GitHub link above)
+               } catch (DP) {
+                 if (cJ.signal.aborted) throw DP;
+                 console.warn(`AI Helper: ${AP.name} couldn't be reached`, DP), nP = {
+                   kind: "failed"
```

#### 53. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1489-L1499` → after: `L7194-L7211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7194-L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7194-L7211) · [Before (L1489-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1489-L1499)

```diff
-               }, px) : null))]
-             }),
-             yx = {
-               fileNameParts: [px, ...Yx.map((xx => {
-                 var px;
-                 return null !== (px = null === xx || void 0 === xx ? void 0 : xx.label) && void 0 !== px ? px : ""
-               }))],
-               getTable: () => [
-                 [Ix("Name"), px], ...Lx.map((xx => [xx.label, xx.value]))
-               ],
-               disabled: 0 === Lx.length
+               }
+               if ("answered" === nP.kind || "refused" === nP.kind || "blocked" === nP.kind) {
+                 const JP = {
+                   input: zP,
+                   responder: "superBotXd" === PP ? "super_bot_xd" : "bot_xd",
+                   model: AP.name,
+                   promptVersion: KP(pP),
+                   safetyScores: nP.scores
+                 };
+                 return "answered" === nP.kind ? (cR.current = nP.chat, {
+                   ...nP.reply,
+                   sent: JP
+                 }) : ("refused" === nP.kind ? IP(nP, JP) : kP(nP, JP), "stopped")
+               }
+               return cR.current = null, {
+                 failure: nP.kind,
+ ... (2 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1501-L1618` → after: `L7213-L7224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7213-L7224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7213-L7224) · [Before (L1501-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1501-L1618)

```diff
-           return (0, Bx.jsx)(Bp, {
-             title: px,
-             hoverInfo: gx,
-             anchorId: Px,
-             status: Ux,
-             hasData: ox.length > 0,
-             headerActions: Xx,
-             csvExport: yx,
-             footerActions: Hx,
-             className: "StudioStatsBarChart",
-             children: (0, Bx.jsx)(rp, {
-               points: Lx,
-               colour: fx,
-               formatValue: zx,
-               allowDecimals: kx,
-               yAxisWidth: ex,
- ... (102 more removed lines; see GitHub link above)
+           let VP, wJ, xJ, nJ, TJ = FP || hR.m.getState().keys.length > 0 ? "free" : void 0,
+             YJ = !1;
+           if (void 0 !== OP) nJ = null, VP = {
+             answer: Gf(OP.reply)
+           }, wJ = "simple", TJ = "pastedFromChatGpt", (0, lf.b)();
+           else if (BP) {
+             const JP = {
+               format: (0, WP.o)(BP.model.callFormat),
+               nativeTools: !0 === BP.model.nativeTools
+             };
+             wJ = JP.format;
+             const fP = [...XP(JP)];
```

#### 55. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1620-L1672` → after: `L7226-L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7226-L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7226-L7264) · [Before (L1620-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1620-L1672)

```diff
-             return function(xx, px) {
-               var gx;
-               const Zx = xx.find((xx => xx.value === px));
-               return null !== (gx = null !== Zx && void 0 !== Zx ? Zx : xx[0]) && void 0 !== gx ? gx : null
-             }(xx, null !== (gx = Yx[px]) && void 0 !== gx ? gx : null)
-           })), Lx = [];
-           for (const Zx of ox) null !== Zx && Lx.push(Zx.value);
-           const Tx = Lx.length === ox.length ? function(xx, px) {
-             let gx = xx;
-             for (const Zx of px) {
-               if (void 0 === gx) return [];
-               if (Array.isArray(gx)) return console.warn(`StudioDropoffChart got ${px.length} filters for vertical labels nested less deeply`), [];
-               gx = gx[Zx]
-             }
-             return void 0 === gx ? [] : Array.isArray(gx) ? gx : (console.warn(`StudioDropoffChart got ${px.length} filters for vertical labels nested more deeply`), [])
-           }(Ix, Lx) : [];
- ... (37 more removed lines; see GitHub link above)
+             if (nJ = {
+                 input: zP,
+                 responder: "key",
+                 model: BP.model.name,
+                 promptVersion: KP(fP),
+                 safetyScores: mP
+               }, void 0 !== LP) "" !== LP && fP.push({
+               role: "assistant",
+               content: LP
+             }), fP.push({
+               role: "user",
+               content: (0, DR.g)(null === hJ || void 0 === hJ || null === (dJ = hJ.cutShort) || void 0 === dJ ? void 0 : dJ.cutCall)
+             });
+             iJ({
+               phase: "thinking",
+               startedAt: PP,
+ ... (23 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1674-L1682` → after: `L7266-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7266-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7266-L7270) · [Before (L1674-L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1674-L1682)

```diff
-                   minute: px,
-                   percent: null !== (gx = null === fx || void 0 === fx ? void 0 : fx.percent) && void 0 !== gx ? gx : null,
-                   sessions: null !== (Zx = null === fx || void 0 === fx ? void 0 : fx.sessions) && void 0 !== Zx ? Zx : null,
-                   comparisonValue: null !== (Fx = null === zx || void 0 === zx ? void 0 : zx.p50) && void 0 !== Fx ? Fx : null,
-                   comparisonBand: kx ? [zx.p20, zx.p80] : null,
-                   lineValues: bx.map((xx => {
-                     var gx, Zx;
-                     return null !== (gx = null === (Zx = xx.get(px)) || void 0 === Zx ? void 0 : Zx.percent) && void 0 !== gx ? gx : null
-                   }))
+                   request: RP,
+                   written: JP.written,
+                   cutCall: JP.cutCall,
+                   keyId: PP.id,
+                   modelId: PP.model.id
```

#### 57. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1685-L1701` → after: `L7355-L7389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7355-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7355-L7389) · [Before (L1685-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1685-L1701)

```diff
-             }(fx, null !== kx && void 0 !== kx ? kx : null, cx, Xx),
-             Dx = void 0 !== sx && yx.some((xx => null !== xx.comparisonValue)),
-             Jx = Dx && yx.some((xx => null !== xx.comparisonBand));
-           let Qx;
-           cx.length > 0 ? Qx = (0, Bx.jsx)(Hp, {
-             seriesLabel: null !== fx ? ax : void 0,
-             seriesColour: ex,
-             comparisonLabel: Dx ? sx : void 0,
-             comparisonIsBand: Jx,
-             lines: cx
-           }) : Dx && void 0 !== ax && (Qx = (0, Bx.jsx)(Hp, {
-             seriesLabel: ax,
-             seriesColour: ex,
-             comparisonLabel: sx,
-             comparisonIsBand: Jx
-           }));
- ... (1 more removed lines; see GitHub link above)
+             }(MJ) : [],
+             uJ = EJ.length > 0 ? {
+               ...BJ,
+               changes: BJ.changes.map((PP => ({
+                 ...PP,
+                 after: jR(PP.after, EJ)
+               })))
+             } : BJ,
+             PR = uJ.changes.filter((PP => HJ && (0, pP.d)(PP.path))).map((PP => ({
+               ...PP,
+               path: (0, pP.f)(PP.path)
+             }))),
+             JR = uJ.changes.filter((PP => !HJ || !(0, pP.d)(PP.path))),
+             RR = PR.length > 0 ? {
+               ...uJ,
+               changes: JR,
+ ... (19 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1703-L1744` → after: `L7391-L7449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7391-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7391-L7449) · [Before (L1703-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1703-L1744)

```diff
-               fileNameParts: [Px],
-               getTable: () => [
-                 [dx("Minute"), ...null !== fx ? [null !== ax && void 0 !== ax ? ax : Px, dx("Sessions")] : [], ...Kx.map((xx => xx.label)), ...Dx ? Yp(dx, sx, Jx) : [], ...Tx.length > 0 ? [dx("Labels")] : []], ...yx.map((xx => [xx.minute, ...null !== fx ? [xx.percent, xx.sessions … [truncated]
-                   var Zx;
-                   return null !== px.curve ? [null !== (Zx = xx.lineValues[gx]) && void 0 !== Zx ? Zx : null] : []
-                 })), ...Dx ? qp(xx, Jx) : [], ...Tx.length > 0 ? [gg(Tx, xx.minute)] : []]))
-               ]
-             };
-           return (0, Bx.jsx)(Bp, {
-             title: Px,
-             hoverInfo: Ux,
-             anchorId: bx,
-             status: Fx,
-             hasData: yx.length > 0,
-             headerActions: Hx,
-             filters: vx,
- ... (26 more removed lines; see GitHub link above)
+               request: cP,
+               shown: JP,
+               userEntryId: WJ,
+               options: {
+                 check: !1,
+                 about: SP,
+                 planStep: GP,
+                 wordsOnly: wP,
+                 useFree: FP,
+                 isAutoFix: jP,
+                 autoFixRound: AJ,
+                 failedEdits: [...(null !== gP && void 0 !== gP ? gP : []).map(Os), ...zR],
+                 ...mJ,
+                 lookupRound: nP + 1,
+                 lookupOf: WJ,
+                 insertsInto: iP
+ ... (43 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1746-L1879` → after: `L7451-L7452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7451-L7452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7451-L7452) · [Before (L1746-L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1746-L1879)

```diff
-                 children: [(0, Bx.jsx)(Sx.b, {
-                   stroke: gp.grid,
-                   strokeOpacity: .3,
-                   strokeDasharray: "3 3",
-                   vertical: !1
-                 }), (0, Bx.jsx)(ux.c, {
-                   dataKey: "minute",
-                   type: "number",
-                   domain: [0, Xx],
-                   tickFormatter: xx => (0, Pp.B)(xx, Xx),
-                   stroke: gp.axis,
-                   Hs: {
-                     fontSize: 11
-                   },
-                   minTickGap: 24
-                 }), (0, Bx.jsx)(ix.d, {
- ... (118 more removed lines; see GitHub link above)
+                 lookedAt: aR || void 0
+               } : {}
```

#### 60. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1881-L1883` → after: `L7454-L7550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7454-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7454-L7550) · [Before (L1881-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1881-L1883)

```diff
-             dropoffCurve: null === gx ? null : {
-               maxBucketMinute: gx.maxBucketMinute,
-               survivalPercents: gx.points.map((xx => Fg(xx.percent)))
+             kR = ZJ && void 0 !== xP ? (UJ = xP, tJ = FR, aJ((PP => PP.map((PP => PP.id === UJ ? {
+               ...tJ,
+               id: UJ,
+               target: PP.target
+             } : PP)))), UJ) : mA(FR),
+             qR = RR.inPlace && qP && !sR && !VP.isCutShort && !VP.hasCallsFromReasoning,
+             eR = qR && await EA({
+               id: kR,
+               changes: RR.changes
+             }, SP);
+           !RR.inPlace || sR || eR || rA(kR, {
+             editedInPlace: void 0
+           });
+           const dR = 0 === RR.changes.length && 0 === yR.length && 0 === gR.length && 0 === PR.length && 0 === RR.worldCode.length;
+           if (SR && void 0 !== FR.note && ((eR || sR || dR) && !cJ.signal.aborted ? bf({
+               id: kR,
+ ... (81 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1885` → after: `L7552-L7582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7552-L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7552-L7582) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1885)

```diff
-             scope: null
+             opensPath: PP.path,
+             ...CR ? {
+               replaced: CR,
+               until: Date.now() + us
+             } : {}
+           }))), ...PP]));
+           const tR = SR && lR && !!jJ && HJ && 0 === PR.length && (pR || "switchToWorldCode" === (null === BR || void 0 === BR ? void 0 : BR.kind) && !wP);
+           if (tR && QR) aJ((PP => PP.map((PP => PP.id === kR && RR.worldCode.length > 0 ? {
+             ...PP,
+             worldCode: RR.worldCode
+           } : PP)))), mA({
+             role: "assistant",
+             text: PS(RR.worldCode.length > 0),
+             changes: [],
+             status: "offered",
+             isNotice: !0
+ ... (15 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1887-L1895` → after: `L7584-L7590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7584-L7590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7584-L7590) · [Before (L1887-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1887-L1895)

```diff
-         }
- 
-         function sg(xx) {
-           return {
-             dateMs: xx.dateMs,
-             plays: Fg(xx.plays),
-             uniquePlayers: Fg(xx.uniquePlayers),
-             avgSessionMs: Fg(xx.avgSessionMs),
-             sessionsPerPlayer: Fg(xx.sessionsPerPlayer)
+           const bR = !!JJ && 0 === PR.length && !tR && ("switchToWorldCode" === (null === BR || void 0 === BR ? void 0 : BR.kind) || SR && RR.worldCode.length > 0);
+           if (bR) {
+             const PP = "switchToWorldCode" === (null === BR || void 0 === BR ? void 0 : BR.kind) ? BR.request : null;
+             Af(null !== PP && void 0 !== PP ? PP : RR.worldCode.length > 0 ? jS(RR.worldCode) : "", {
+               leavesChangeBehind: QR,
+               hasWorldCodePart: RR.worldCode.length > 0
+             })
```

#### 63. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1897-L1923` → after: `L7592-L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7592-L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7592-L7620) · [Before (L1897-L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1897-L1923)

```diff
-         }
- 
-         function ag(xx) {
-           const px = xx.plays.data.length,
-             gx = Date.parse(`${xx.endDay}T00:00:00Z`),
-             Zx = xx.plays.data.map(((Zx, Px) => ({
-               dateMs: gx - (px - 1 - Px) * zg,
-               plays: Zx,
-               uniquePlayers: xx.uniquePlayers.data[Px],
-               avgSessionMs: xx.sessionMs.data[Px],
-               sessionsPerPlayer: xx.rankingWindow.sessionsPerPlayer
-             }))),
-             Px = xx.dropoffCurve;
-           return {
-             endDay: xx.endDay,
-             kind: "percentiles",
- ... (11 more removed lines; see GitHub link above)
+           if (eR && AR.length > 0 && AJ < 3 && (!(bR || MR || tR) || QR) && (rA(kR, {
+               warningsSentBack: !0
+             }), GR((PP => [{
+               id: fA(),
+               text: (0, uR.H)(AR),
+               shown: 1 === AR.length ? "Fix this line" : "Fix these lines",
+               check: !1,
+               isAutoFix: !0,
+               autoFixRound: AJ + 1,
+               replaced: CR,
+               until: Date.now() + us
+             }, ...PP]))), SR && yR.length > 0 && (eR || 0 === RR.changes.length && !VP.isCutShort && !sR && !VP.hasCallsFromReasoning) && !mR && 0 === AR.length && 0 === HR.length && 0 === gR.length && AJ < 3 && !bR && !MR && !tR && GR((PP => [{
+               id: fA(),
+               text: uR.s,
+               shown: Es,
+               replaced: CR,
+ ... (13 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1925-L1951` → after: `L7622-L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7622-L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7622-L7632) · [Before (L1925-L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1925-L1951)

```diff
-         }
- 
-         function wg(xx) {
-           const px = (0, Pp.e)(xx.ccu.data.length, xx);
-           return xx.ccu.data.map(((xx, gx) => ({
-             dateMs: px[gx],
-             band: xx
-           })))
-         }
- 
-         function Ng(xx) {
-           const px = (0, Pp.e)(xx.ccu.data.length, xx);
-           return xx.ccu.data.map(((xx, gx) => ({
-             dateMs: px[gx],
-             band: Fg(xx)
-           })))
- ... (11 more removed lines; see GitHub link above)
+         } catch (VJ) {
+           if (cJ.signal.aborted) cR.current = null, mA({
+             role: "assistant",
+             text: "Stopped.",
+             changes: [],
+             status: "offered",
+             isNotice: !0,
+             isCalm: !0,
+             ...OJ.chatGpt ? OJ : {}
+           });
+           else {
```

#### 65. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1953-L1954` → after: `L7634-L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7634-L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7634-L7644) · [Before (L1953-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1953-L1954)

```diff
-             const Zx = gx.get(xx.dateMs);
-             return {
+             const PP = VJ instanceof WP.e ? VJ.reason : "failed",
+               JP = VJ instanceof WP.e ? VJ.why : void 0,
+               RP = "unavailable" === PP && null === dP && void 0 === JP ? (0, uP.B)(uP.T.getState()) : null,
+               AP = ("checkUnavailable" === PP || ("busy" === PP || "unavailable" === PP) && (!vJ || void 0 !== JP)) && rJ,
+               fP = null !== JP && void 0 !== JP ? JP : AP && "checkUnavailable" !== PP ? "Bot.xd doesn't seem to be working right now." : (0, WP.w)(PP);
+             mA({
+               role: "assistant",
+               text: null === RP ? fP : `${fP} ${RP}`,
+               changes: [],
+               status: "offered",
+               isNotice: !0,
```

#### 66. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1956-L1957` → after: `L7646-L7719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7646-L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7646-L7719) · [Before (L1956-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1956-L1957)

```diff
-               comparisonValue: null !== (px = null === Zx || void 0 === Zx ? void 0 : Zx.p50) && void 0 !== px ? px : null,
-               comparisonBand: void 0 === Zx ? null : lg(Zx)
+               isFreeUnavailable: "unavailable" === PP || void 0,
+               isCheckUnavailable: "checkUnavailable" === PP || void 0,
+               chatGpt: null !== (MJ = OJ.chatGpt) && void 0 !== MJ ? MJ : AP ? {
+                 reply: ""
+               } : void 0,
+               retryAt: "busy" === PP ? Date.now() + 6e4 : void 0
+             }), oR(Date.now())
+           }
+         } finally {
+           NR.current = null, iJ(null), FJ.requestEnded(WJ)
+         }
+         var UJ, tJ
+       }, kA = (PP, JP, RP, AP) => {
+         const fP = function(PP, JP) {
+           return "refused" === PP.problem ? null : {
+             notice: PP.problem,
+ ... (58 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1986-L1992` → after: `L7722-L7759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7722-L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7722-L7759) · [Before (L1986-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1986-L1992)

```diff
-         }
- 
-         function Yg(xx, px) {
-           const {
-             p20: gx,
-             p50: Zx,
-             p80: Px
+         } else(0, WR.d)().then((PP => {
+           null !== PP && eA.current()
+         }))
+       }, eA = (0, AP.useRef)(qA);
+     eA.current = qA;
+     const dA = (0, AP.useRef)(FA);
+     dA.current = FA;
+     const KA = (0, AP.useRef)(mA);
+     KA.current = mA;
+     const BA = (0, AP.useRef)(null),
+       [QA, CA] = (0, AP.useState)(null),
+       MA = SR.filter((PP => void 0 === PP.followUp));
+ 
+     function UA(PP, JP, RP) {
+       if (YJ) {
+         if (SR.length < 3) {
+ ... (22 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1994` → after: `L7761-L7770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7761-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7761-L7770) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1994)

```diff
-           return null === xx || null === gx || null === Zx || null === Px ? null : xx >= Px ? "topFifth" : xx >= Zx ? "aboveMedian" : xx >= gx ? "belowMedian" : "bottomFifth"
+           return (null !== (JP = FP[RP]) && void 0 !== JP ? JP : "") === AP
+         }))) {
+         var SP;
+         const PP = (null !== (SP = AP.until) && void 0 !== SP ? SP : 0) - Date.now();
+         if (PP <= 0) return void GR(fP);
+         const JP = setTimeout((() => {
+           GR((PP => [...PP]))
+         }), PP);
+         return () => {
+           clearTimeout(JP)
```

#### 69. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L1996-L2154` → after: `L7772-L7793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7772-L7793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7772-L7793) · [Before (L1996-L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L1996-L2154)

```diff
-         const qg = {
-             currentPlayers: "studio-current-players",
-             playersOverTime: "studio-players-over-time",
-             ranks: "studio-ranks",
-             rankingMetrics: "studio-ranking-metrics",
-             historicalMetrics: "studio-historical-metrics",
-             totalPlays: "studio-total-plays",
-             averageSessionLength: "studio-average-session-length",
-             sessionsPerPlayer: "studio-sessions-per-player",
-             sessionDropoff: "studio-session-dropoff",
-             playersStillPlaying: "studio-players-still-playing",
-             eventCount: "studio-event-count",
-             eventsPerGame: "studio-events-per-game",
-             playersPerEvent: "studio-players-per-event",
-             eventTimes: "studio-event-times",
-             eventFlow: "studio-event-flow",
- ... (143 more removed lines; see GitHub link above)
+       }
+       if (void 0 !== AP.opensPath && AP.opensPath !== kP) {
+         var GP;
+         (null === (GP = BA.current) || void 0 === GP ? void 0 : GP.id) !== AP.id && (BA.current = {
+           id: AP.id,
+           until: Date.now() + 3e3
+         }, KA.current({
+           role: "assistant",
+           text: Uf(AP.opensPath),
+           changes: [],
+           status: "offered",
+           isNotice: !0,
+           isCalm: !0
+         }), tP(AP.opensPath, 1));
+         const PP = BA.current.until - Date.now();
+         if (PP > 0) {
+ ... (6 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2156-L2158` → after: `L7795-L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7795-L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7795-L7860) · [Before (L2156-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2156-L2158)

```diff
-         const Lg = new Map(hg.map((xx => [og(xx.label), xx])));
- 
-         function Tg(xx) {
+       }
+       const lP = null !== (RP = AP.followUp) && void 0 !== RP ? RP : {
+         ...void 0 === AP.shown ? {} : {
+           check: AP.check,
+           wordsOnly: AP.wordsOnly,
+           isSelfContained: AP.isSelfContained,
+           isAutoFix: AP.isAutoFix,
+           autoFixRound: AP.autoFixRound
+         },
+         useFree: AP.useFree
+       };
+       Us(lP) && (0, uP.s)(uP.T.getState()) ? QA !== AP.id && (CA(AP.id), (0, lJ.g)()) : (GR(fP), dA.current(AP.text, AP.shown, lP))
+     }), [YJ, SR, kR, FP, DJ, kP, tP, oA, QA]);
+     const tA = (0, AP.useRef)(UA);
+     tA.current = UA, (0, AP.useEffect)((() => {
+       if (pJ) {
+ ... (50 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2160-L2163` → after: `L7862-L7879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7862-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7862-L7879) · [Before (L2160-L2163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2160-L2163)

```diff
-           return null !== (px = hg.find((px => px.key === xx))) && void 0 !== px ? px : null
-         }
- 
-         function Cg(xx) {
+           const AP = null === (RP = JP.findLast((JP => "user" === JP.role && JP.id < PP.id))) || void 0 === RP ? void 0 : RP.planStep;
+           return AP ? JP.map((PP => {
+             var JP;
+             return PP.id === AP.planId ? {
+               ...PP,
+               planDone: Math.max(null !== (JP = PP.planDone) && void 0 !== JP ? JP : 0, AP.index + 1)
+             } : PP
+           })) : JP
+         })), SA.current = Date.now(), !0
+       }, uA = !YJ && 0 === kR && (0 === SR.length || SR[0].id === QA), Pf = (0, AP.useRef)((() => Promise.resolve(!0)));
+     Pf.current = async () => {
+       var PP;
+       const JP = nJ.pendingApply;
+       if (!JP || JP.targetKey !== bP.key) return !0;
+       const RP = DJ.find((PP => PP.id === JP.entryId));
+       if (!RP || "offered" !== RP.status) return nJ.pendingApply = void 0, !0;
+ ... (2 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2165-L2202` → after: `L7881-L7951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR7881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L7881-L7951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L7881-L7951) · [Before (L2165-L2202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2165-L2202)

```diff
-           return null !== (px = Lg.get(og(xx))) && void 0 !== px ? px : null
-         }
- 
-         function Hg(xx, px) {
-           return xx.label.replace("{{days}}", String(px))
-         }
-         const Bg = /^[.,;:!?]+/,
-           eg = /(?:^|\s)(?:and|or|with|to|for|of|in|on|by|at|from|than|the|a|an|your)$/i;
- 
-         function Xg(xx) {
-           return "game" === xx.type ? xx.gameAnalyticsId : null
-         }
-         const yg = (0, Zx.createContext)(null);
-         var Dg = gx(8486);
-         const Jg = [7, 30, 90, 365],
-           Qg = 7,
- ... (22 more removed lines; see GitHub link above)
+           return (null !== (JP = GA.current[PP.path]) && void 0 !== JP ? JP : "") === PP.before
+         }));
+       if (Date.now() > JP.until) return nJ.pendingApply = void 0, fP && mA({
+         role: "assistant",
+         text: "That change couldn't go in. Press Apply to try again.",
+         changes: [],
+         status: "offered",
+         isNotice: !0
+       }), !0;
+       if (!fP || VA.current.has(RP.id)) return !1;
+       const sP = await EA({
+         id: RP.id,
+         changes: AP,
+         isPartial: void 0 !== JP.picked
+       }, As(RP.id), {
+         tryAgainLater: !0
+ ... (55 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2205-L2231` → after: `L8125-L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8125-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8125-L8214) · [Before (L2205-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2205-L2231)

```diff
- 
-         function Vg(xx) {
-           let {
-             change: px
-           } = xx;
-           const {
-             t: gx
-           } = (0, Nx.D)();
-           return null === px.value ? (0, Bx.jsx)("div", {
-             className: "StudioMetricCardChange"
-           }) : "unchanged" === px.value.direction ? (0, Bx.jsx)("div", {
-             className: "StudioMetricCardChange",
-             children: gx("studio:metricNoChangeVsPrevious", {
-               days: px.comparisonDays
-             })
-           }) : (0, Bx.jsxs)("div", {
- ... (11 more removed lines; see GitHub link above)
+       } catch (AP) {
+         console.error("World Code AI: couldn't forget a note", AP), rA(PP.id, {
+           forgetStatus: void 0
+         })
+       }
+     }, Df = (0, AP.useCallback)((PP => PP.flatMap((PP => is(qs(), PP, HJ)))), [HJ]), Tf = (0, AP.useRef)({}), hf = (0, AP.useRef)({}), af = (0, AP.useRef)(Promise.resolve()), Of = (0, AP.useRef)([]), rf = (0, AP.useRef)(new Map), Xf = (0, AP.useRef)(new Map), of = (0, AP.useRef)( … [truncated]
+       JR.current = !1, Of.current = [], rf.current = new Map, Xf.current = new Map, of.current = null, Tf.current = {}, hf.current = {}, AR(null)
+     }, Ff = async () => {
+       if (!RR) return;
+       const PP = GA.current,
+         JP = function(PP, JP, RP) {
+           return Object.entries(JP).flatMap((JP => {
+             var AP;
+             let [fP, sP] = JP;
+             const SP = RP[fP];
+             if (void 0 === SP) return [];
+ ... (74 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2233-L2258` → after: `L8216-L8261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8216-L8261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8216-L8261) · [Before (L2233-L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2233-L2258)

```diff
-         const Mg = {
-           topFifth: "studio:comparisonPlacementTopFifth",
-           aboveMedian: "studio:comparisonPlacementAboveMedian",
-           belowMedian: "studio:comparisonPlacementBelowMedian",
-           bottomFifth: "studio:comparisonPlacementBottomFifth"
-         };
- 
-         function Gg(xx) {
-           let {
-             comparison: px
-           } = xx;
-           const {
-             t: gx
-           } = (0, Nx.D)();
-           if (null === px.formattedValue) return (0, Bx.jsx)("div", {
-             className: "StudioMetricCardComparison"
- ... (10 more removed lines; see GitHub link above)
+       else df(PP.id, "declined")
+     }, Ps = PP => {
+       var JP;
+       const RP = null === (JP = DJ.find((JP => JP.id === PP))) || void 0 === JP ? void 0 : JP.target.key;
+       return DJ.findLast((JP => "user" === JP.role && JP.id < PP && JP.target.key === RP))
+     }, Rs = PP => {
+       var JP;
+       return null === (JP = Ps(PP)) || void 0 === JP ? void 0 : JP.asked
+     }, As = PP => {
+       var JP, RP;
+       const AP = Ps(PP);
+       return null !== (JP = null !== (RP = null === AP || void 0 === AP ? void 0 : AP.about) && void 0 !== RP ? RP : null === AP || void 0 === AP ? void 0 : AP.text) && void 0 !== JP ? JP : "a change"
+     }, fs = DJ.filter(OA), ss = null === (LP = fs[fs.length - 1]) || void 0 === LP ? void 0 : LP.id, Ss = null !== (ZP = null === (nP = fs.findLast((PP => "user" === PP.role))) || void 0 === nP ? void 0 : nP.id) && void 0 !== ZP ? ZP : 0, Gs = fs.length < DJ.length, ls = fs[fs.le … [truncated]
+       var RP;
+       FA(null !== (RP = PP.retry) && void 0 !== RP ? RP : "", PP.retryShown, {
+         ...PP.retryOptions,
+ ... (30 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2261-L2266` → after: `L8264-L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8264-L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8264-L8269) · [Before (L2261-L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2261-L2266)

```diff
-           const Px = px.change;
-           if (null === Px || "unchanged" === Px.direction) return (0, Bx.jsx)("div", {
-             className: "StudioMetricCardComparison",
-             children: gx("studio:metricVsComparison", {
-               label: px.label,
-               value: px.formattedValue
+         }),
+         noticeActions: (PP, JP, RP) => ({
+           notice: RP.notice,
+           onRetry: () => {
+             fP(JP, {
+               retryOf: PP
```

#### 76. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2268-L2282` → after: `L8271-L8335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8271-L8335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8271-L8335) · [Before (L2268-L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2268-L2282)

```diff
-           });
-           const Ux = "up" === Px.direction;
-           return (0, Bx.jsxs)("div", {
-             className: bx()("StudioMetricCardComparison", {
-               StudioMetricCardComparisonAhead: Ux,
-               StudioMetricCardComparisonBehind: !Ux
-             }),
-             children: [(0, Bx.jsx)(Yx.b, {
-               name: Ux ? "caret-up" : "caret-down"
-             }), gx("studio:metricVsComparisonWithChange", {
-               percent: Px.percent,
-               label: px.label,
-               value: px.formattedValue
-             })]
-           })
+           },
+           onUseFree: () => {
+             fP(JP, {
+               useFree: !0,
+               retryOf: PP
+             })
+           },
+           onCheckKey: sP
+         })
+       }
+     }({
+       entries: fs,
+       busy: !!YJ,
+       send: (PP, JP) => {
+         let {
+           useFree: RP,
+ ... (49 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2284-L2326` → after: `L8337-L8502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8337-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8337-L8502) · [Before (L2284-L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2284-L2326)

```diff
- 
-         function Sg(xx) {
-           let {
-             icon: px,
-             iconImage: gx,
-             className: Zx,
-             label: Px,
-             value: Ux,
-             hoverInfo: Fx,
-             change: fx,
-             comparison: zx,
-             isPlaceholder: kx = !1
-           } = xx;
-           return (0, Bx.jsxs)("div", {
-             className: bx()("StudioMetricCard", Zx, {
-               StudioMetricCardPlaceholder: kx
- ... (27 more removed lines; see GitHub link above)
+       }
+       const PP = setTimeout((() => {
+         oR(Date.now())
+       }), Math.max(0, (Ts - rR - 1) % 6e4 + 1 - (Date.now() - rR)));
+       return () => {
+         clearTimeout(PP)
+       }
+     }), [Ts, hs, rR]);
+     const Ys = ps ? `${ps.id}/${ps.model.id}` : null;
+     (0, AP.useEffect)((() => {
+       QJ(!1)
+     }), [Ys]);
+     const Ws = Object.values(FP).some((PP => "" !== PP.trim())),
+       os = OJ || FJ || qJ || null !== dJ,
+       ks = "aiAnswer" === qf || ("aiNotes" === qf || "aiGameSettings" === qf || "aiGear" === qf) && os ? qf : "aiPanel",
+       xS = (0, AP.useRef)(null),
+ ... (150 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/112.js` (Changed code · before: `L2329-L2378` → after: `L8505-L8543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4eR8505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/65416e00e8be0eb4f71e25e252ff6f9323d79dca...build/bloxd.io/i61msn.7a9e44af#diff-7853e3bed2c43445222f5aaa30972c8a3b34608ee9b5a3cf031b3465bbad9e4e) · [After (L8505-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/i61msn.7a9e44af/bundles/bloxd.io/chunks/js/112.js#L8505-L8543) · [Before (L2329-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/65416e00e8be0eb4f71e25e252ff6f9323d79dca/bundles/bloxd.io/chunks/js/112.js#L2329-L2378)

```diff
-         }
- 
-         function ug(xx) {
-           var px, gx, Px, Ux, bx, Fx, kx, sx, ax, wx, Ix, cx;
-           let {
-             game: vx,
-             comparisonSelection: qx,
-             comparisonStats: hx
-           } = xx;
-           const {
-             t: nx
-           } = (0, Nx.D)(), {
-             userContext: ox,
-             isUserContextUpdating: Lx
-           } = (0, lx.c)(), Tx = (0, Zx.useContext)(yg), [Cx, Hx] = (0, Zx.useState)({
-             status: "loading"
- ... (34 more removed lines; see GitHub link above)
+         })]
+       }), (0, SP.jsxs)("div", {
+         className: "WorldCodeAiMessages",
+         ref: RA,
+         role: os ? void 0 : "log",
+         "aria-live": os ? void 0 : "polite",
+         children: [OJ && (0, SP.jsx)(lA, {
+           snapshots: WJ,
+           files: FP,
+           now: rR,
+           onRestore: qP && !YJ ? PP => {
+             (async PP => {
+               const JP = GA.current,
+                 RP = sA(PP, JP);
+               if (0 === RP.length) return;
+               if (!await BP(RP)) return;
+ ... (23 more added lines; see GitHub link above)
```
