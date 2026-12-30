# Changed — Bundle Modifications Report (Part 085 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `85 / 85` (**206** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 084](part-084.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/main.js` (2041 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 1836. `bundles/bloxd.io/main.js` (Changed code · before: `L30856-L30906` → after: `L30716-L30757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30716-L30757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30716-L30757) · [Before (L30856-L30906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30856-L30906)

```diff
-                   return Dm > -bm[2] && dm.push((xm | Dm << Am) & bm[11]), km(dm)
-                 }(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
-               }(98) + "O" in Rm && function(...mm) {
-                 Nm(mm[bm[12]] = bm[1], mm[bm[40]] = function(...Hm) {
-                   return Hm[bm[12]] = bm[17], mm[bm[2]]({}, Hm[bm[1]], Hm[bm[2]])
-                 }, mm[bm[2]] = function(...Hm) {
-                   if (Nm(Hm[bm[12]] = bm[25], Hm[bm[25]] = {}), Hm[bm[1]][Hm[bm[2]] + Hm[bm[17]]] !== bm[16]) return Hm[bm[1]][Hm[bm[2]] + Hm[bm[17]]];
-                   if (Hm[bm[2]] === Hm[bm[17]]) return bm[39];
-                   for (Hm[bm[37]] = bm[1]; Hm[bm[37]] < Hm[bm[2]].length; Hm[bm[37]]++) Hm[bm[25]][Hm[bm[2]][Hm[bm[37]]]] === bm[16] && (Hm[bm[25]][Hm[bm[2]][Hm[bm[37]]]] = bm[1]), Hm[bm[25]][Hm[bm[17]][Hm[bm[37]]]] === bm[16] && (Hm[bm[25]][Hm[bm[17]][Hm[bm[37]]]] = bm[1]), Nm(H … [truncated]
-                   for (Hm[bm[4]] in Hm[bm[25]])
-                     if (Hm[bm[25]][Hm[bm[4]]] !== bm[1]) return Hm[bm[1]][Hm[bm[2]] + Hm[bm[17]]] = bm[38], bm[38];
-                   for (Hm[bm[20]] = bm[2]; Hm[bm[20]] < Hm[bm[2]].length; Hm[bm[20]]++)
-                     if (mm[bm[2]](Hm[bm[1]], Hm[bm[2]].substr(bm[1], Hm[bm[20]]), Hm[bm[17]].substr(bm[1], Hm[bm[20]])) && mm[bm[2]](Hm[bm[1]], Hm[bm[2]].substr(Hm[bm[20]]), Hm[bm[17]].substr(Hm[bm[20]])) || mm[bm[2]](Hm[bm[1]], Hm[bm[2]].substr(bm[1], Hm[bm[20]]), Hm[bm[17]].sub … [truncated]
-                   return Hm[bm[1]][Hm[bm[2]] + Hm[bm[17]]] = bm[38], bm[38]
-                 }, console.log(mm[bm[40]]))
-               }(), Im), xm = (...Um) => {
- ... (35 more removed lines; see GitHub link above)
+                 }
+                 static generate(mm) {
+                   const Qm = xm(65537);
+                   let am, Xm, Om;
+                   do {
+                     tm(am = this.randomPrime(mm / em[21]), Xm = this.randomPrime(mm / em[21]), Om = xm.lcm(am.prev(), Xm.prev()))
+                   } while (xm.gcd(Qm, Om).notEquals(em[2]) || am.minus(Xm).abs().shiftRight(mm / em[21] - em[55]).isZero());
+                   return {
+                     e: Qm,
+                     n: am.multiply(Xm),
+                     d: Qm.modInv(Om)
+                   }
+                 }
+                 static encrypt(...mm) {
+                   return mm[em[12]] = em[14], xm(mm[em[1]]).modPow(mm[em[21]], mm[em[2]])
+                 }
+ ... (26 more added lines; see GitHub link above)
```

#### 1837. `bundles/bloxd.io/main.js` (Changed code · before: `L30908` → after: `L30759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30759) · [Before (L30908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30908)

```diff
-                       Nm(mm[bm[22]] += mm[bm[6]] * bm[33], mm[-bm[49]] |= mm[bm[22]] << mm[-bm[50]], mm[-bm[50]] += (mm[bm[22]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
+                       tm(mm[em[40]] += mm[em[6]] * em[31], mm[-em[45]] |= mm[em[40]] << mm[em[9]], mm[em[9]] += (mm[em[40]] & em[32]) > em[33] ? em[34] : em[35]);
```

#### 1838. `bundles/bloxd.io/main.js` (Changed code · before: `L30910-L30914` → after: `L30761-L30770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30761-L30770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30761-L30770) · [Before (L30910-L30914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30910-L30914)

```diff
-                         Nm(mm[bm[10]].push(mm[-bm[49]] & bm[11]), mm[-bm[49]] >>= bm[3], mm[-bm[50]] -= bm[3])
-                       } while (mm[-bm[50]] > bm[22]);
-                       mm[bm[22]] = -bm[2]
-                     } return mm[bm[22]] > -bm[2] && mm[bm[10]].push((mm[-bm[49]] | mm[bm[22]] << mm[-bm[50]]) & bm[11]), km(mm[bm[10]])
-               }
+                         tm(mm[-em[46]].push(mm[-em[45]] & em[11]), mm[-em[45]] >>= em[3], mm[em[9]] -= em[3])
+                       } while (mm[em[9]] > em[24]);
+                       mm[em[40]] = -em[2]
+                     } return mm[em[40]] > -em[2] && mm[-em[46]].push((mm[-em[45]] | mm[em[40]] << mm[em[9]]) & em[11]), bm(mm[-em[46]])
+               }(xm[Qm]) : mm[Qm]
+             }(94) + em[47] in Dm && function(...Qm) {
+               tm(Qm[em[12]] = em[1], Qm[em[5]] = function(...Qm) {
+                 function am(...mm) {
+                   return mm[em[12]] = em[2], cm(gm(Fm(mm[em[1]])))
+                 }
```

#### 1839. `bundles/bloxd.io/main.js` (Changed code · before: `L30916-L30918` → after: `L30772-L30774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30772-L30774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30772-L30774) · [Before (L30916-L30918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30916-L30918)

```diff
-               function pm(...Um) {
-                 return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = sm(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
-               }
+                 function Xm(mm, xm) {
+                   return cm(Ym(Fm(mm), Fm(xm)))
+                 }
```

#### 1840. `bundles/bloxd.io/main.js` (Changed code · before: `L30922-L30933` → after: `L30777-L30785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30777-L30785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30777-L30785) · [Before (L30922-L30933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30922-L30933)

```diff
-                   return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = function(...mm) {
-                     for (Nm(mm[bm[12]] = bm[2], mm[bm[2]] = '8w>.vLG#u,"r+BQJpA/{}:R?]0;ncxVS2aKF!W7qz91_iUoCE&^*(lI6N~gme)tMO3kDjf$[ZH4dP<|%5TbysY@X=`h', mm[bm[0]] = "" + (mm[bm[1]] || ""), mm[-bm[52]] = mm[bm[0]].length, mm[bm[10]] = [], mm[bm[30]] = bm[1], mm[-bm[54]] = bm[1], … [truncated]
-                       if (mm[bm[6]] = mm[bm[2]].indexOf(mm[bm[0]][mm[bm[51]]]), mm[bm[6]] !== -bm[2])
-                         if (mm[-bm[53]] < bm[1]) mm[-bm[53]] = mm[bm[6]];
-                         else {
-                           Nm(mm[-bm[53]] += mm[bm[6]] * bm[33], mm[bm[30]] |= mm[-bm[53]] << mm[-bm[54]], mm[-bm[54]] += (mm[-bm[53]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
-                           do {
-                             Nm(mm[bm[10]].push(mm[bm[30]] & bm[11]), mm[bm[30]] >>= bm[3], mm[-bm[54]] -= bm[3])
-                           } while (mm[-bm[54]] > bm[22]);
-                           mm[-bm[53]] = -bm[2]
-                         } return mm[-bm[53]] > -bm[2] && mm[bm[10]].push((mm[bm[30]] | mm[-bm[53]] << mm[-bm[54]]) & bm[11]), km(mm[bm[10]])
-                   }(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
+                   return mm[em[12]] = em[21], Km(Ym(Fm(mm[em[1]]), Fm(mm[em[2]])))
+                 }
+ 
+                 function nm(...mm) {
+                   return mm[em[12]] = em[14], ym(Ym(Fm(mm[em[1]]), Fm(mm[em[2]])), mm[em[21]])
+                 }
+ 
+                 function gm(...mm) {
+                   return mm[em[12]] = em[2], um(rm(Dm(mm[em[1]]), mm[em[1]].length * em[3]))
```

#### 1841. `bundles/bloxd.io/main.js` (Changed code · before: `L30935-L30956` → after: `L30787-L30790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30787-L30790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30787-L30790) · [Before (L30935-L30956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30935-L30956)

```diff
-                 Um[bm[12]] = bm[1];
-                 const xm = require("path"),
-                   {
-                     version: Am
-                   } = require("../../package"),
-                   {
-                     version: Dm
-                   } = require("@redacted/enterprise-plugin/package"),
-                   {
-                     version: Bm
-                   } = require("@redacted/components/package"),
-                   {
-                     sdkVersion: Pm
-                   } = require("@redacted/enterprise-plugin");
-                 require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), xm.resolve(__dirname, dm(101) + dm(102) + "js")
-               }
- ... (6 more removed lines; see GitHub link above)
+ 
+                 function Ym(...Qm) {
+                   function am(mm) {
+                     var xm, Qm, am, Xm, Om, nm, gm, Ym = '&^1):u!_Acik~dvwzrlBas]Uh;V3In}CLMyG@%x/S,K`.fH*YDpQE0[?(9F4ReXNOtPjq$2o7<8|T#+56=>ZWmJgb"{';
```

#### 1842. `bundles/bloxd.io/main.js` (Changed code · before: `L30958` → after: `L30792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30792) · [Before (L30958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30958)

```diff
-                       var Pm = 'a)nUGHdcCDbtepWBEPZYlz9=T8"3u~oN:I7gA4]`5sJqv0O@Q(r,hR_M;!jLS6#>}*XK?k/wx$f<myFV^|{i2&[1%.+'.indexOf(Hm[Bm]);
+                       var cm = Ym.indexOf(xm[gm]);
```

#### 1843. `bundles/bloxd.io/main.js` (Changed code · before: `L30962` → after: `L30796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30796) · [Before (L30962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30962)

```diff
-                           Nm(Dm += Pm * bm[33], xm |= Dm << Am, Am += (Dm & bm[34]) > bm[27] ? bm[35] : bm[36]);
+                           tm(nm += cm * em[31], Xm |= nm << Om, Om += (nm & em[32]) > em[33] ? em[34] : em[35]);
```

#### 1844. `bundles/bloxd.io/main.js` (Changed code · before: `L30965` → after: `L30799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30799) · [Before (L30965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30965)

```diff
-                           } while (Am > bm[22]);
+                           } while (Om > em[24]);
```

#### 1845. `bundles/bloxd.io/main.js` (Changed code · before: `L30970-L30981` → after: `L30804-L30805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30804-L30805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30804-L30805) · [Before (L30970-L30981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30970-L30981)

```diff
-                   }(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
-                 }(107) in Rm && function(...mm) {
-                   Nm(mm[bm[12]] = bm[1], mm[-bm[58]] = function(...Hm) {
-                     return Nm(Hm[bm[12]] = bm[17], Hm[bm[29]] = [], Hm[bm[25]] = Hm[bm[1]].length, Hm[bm[1]].sort(((mm, Hm) => mm - Hm)), mm[bm[56]](Hm[bm[29]], [], bm[1], Hm[bm[25]], Hm[bm[1]], Hm[bm[2]])), Hm[bm[29]]
-                   }, mm[bm[56]] = function(...Hm) {
-                     if (Nm(Hm[bm[12]] = bm[20], Hm[bm[57]] = bm[28]), !(Hm[bm[30]] < bm[1])) {
-                       if (Hm[bm[30]] === bm[1]) return Hm[bm[1]].push(Hm[bm[2]]);
-                       for (Hm[bm[22]] = Hm[bm[17]]; Hm[bm[22]] < Hm[bm[25]] && !(Hm[bm[26]][Hm[bm[22]]] > Hm[bm[30]]); Hm[bm[22]]++) Hm[bm[22]] > Hm[bm[17]] && Hm[bm[26]][Hm[bm[22]]] === Hm[bm[26]][Hm[bm[22]] - bm[2]] || Nm(Hm[bm[57]] = Array.from(Hm[bm[2]]), Hm[bm[57]].push(Hm[b … [truncated]
-                     }
-                   }, console.log(mm[-bm[58]]))
-                 }(), Km),
-                 [pm(bm[86])]: (...Um) => {
+                   }
+ 
```

#### 1846. `bundles/bloxd.io/main.js` (Changed code · before: `L30983-L30994` → after: `L30807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30807) · [Before (L30983-L30994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30983-L30994)

```diff
-                     return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = function(...mm) {
-                       for (Nm(mm[bm[12]] = bm[2], mm[bm[2]] = '[qQLANriehmTXlafEWOYjgVkIRMBPCtnsSKcdZFHpGJbD9Uo"7$=;2{x<~518#u|@(+.,:z^_3yvw}]>%!4&?0)*6`/', mm[bm[17]] = "" + (mm[bm[1]] || ""), mm[bm[4]] = mm[bm[17]].length, mm[bm[10]] = [], mm[bm[60]] = bm[1], mm[bm[20]] = bm[1] … [truncated]
-                         if (mm[bm[59]] = mm[bm[2]].indexOf(mm[bm[17]][mm[bm[45]]]), mm[bm[59]] !== -bm[2])
-                           if (mm[bm[22]] < bm[1]) mm[bm[22]] = mm[bm[59]];
-                           else {
-                             Nm(mm[bm[22]] += mm[bm[59]] * bm[33], mm[bm[60]] |= mm[bm[22]] << mm[bm[20]], mm[bm[20]] += (mm[bm[22]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
-                             do {
-                               Nm(mm[bm[10]].push(mm[bm[60]] & bm[11]), mm[bm[60]] >>= bm[3], mm[bm[20]] -= bm[3])
-                             } while (mm[bm[20]] > bm[22]);
-                             mm[bm[22]] = -bm[2]
-                           } return mm[bm[22]] > -bm[2] && mm[bm[10]].push((mm[bm[60]] | mm[bm[22]] << mm[bm[20]]) & bm[11]), km(mm[bm[10]])
-                     }(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
+                     return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = am(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
```

#### 1847. `bundles/bloxd.io/main.js` (Changed code · before: `L30996-L31010` → after: `L30809-L30814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30809-L30814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30809-L30814) · [Before (L30996-L31010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L30996-L31010)

```diff
-                   if (Um[bm[12]] = bm[2], dm(109) + "6" in Rm && (module.exports = async (Um = () => {
-                       throw new Error(dm(bm[61]))
-                     }) => {
-                       function xm(...mm) {
-                         for (Nm(mm[bm[12]] = bm[2], mm[bm[2]] = 'Cw9:57!PHDV/IKXk8+qil;_02s1hL43MnBtUEgj.@S)Y[x%O`vA}mGToJaFeydrp>uz]^Q<="~ZW*6R{f#?N|,b$&c(', mm[bm[0]] = "" + (mm[bm[1]] || ""), mm[-bm[62]] = mm[bm[0]].length, mm[bm[10]] = [], mm[bm[30]] = bm[1], mm[bm[64]] = bm[ … [truncated]
-                           if (mm[bm[63]] = mm[bm[2]].indexOf(mm[bm[0]][mm[-bm[61]]]), mm[bm[63]] !== -bm[2])
-                             if (mm[bm[7]] < bm[1]) mm[bm[7]] = mm[bm[63]];
-                             else {
-                               Nm(mm[bm[7]] += mm[bm[63]] * bm[33], mm[bm[30]] |= mm[bm[7]] << mm[bm[64]], mm[bm[64]] += (mm[bm[7]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
-                               do {
-                                 Nm(mm[bm[10]].push(mm[bm[30]] & bm[11]), mm[bm[30]] >>= bm[3], mm[bm[64]] -= bm[3])
-                               } while (mm[bm[64]] > bm[22]);
-                               mm[bm[7]] = -bm[2]
-                             } return mm[bm[7]] > -bm[2] && mm[bm[10]].push((mm[bm[30]] | mm[bm[7]] << mm[bm[64]]) & bm[11]), km(mm[bm[10]])
-                       }
+                   Qm[em[12]] = em[21], Qm[em[21]] = Dm(Qm[em[1]]), Qm[em[21]].length > em[30] && (Qm[em[21]] = rm(Qm[em[21]], Qm[em[1]].length * em[3]));
+                   var Om = Array(em[30]),
+                     nm = Array(em[30]);
+                   for (Qm[em[14]] = em[1]; Qm[em[14]] < em[30]; Qm[em[14]]++) tm(Om[Qm[em[14]]] = 909522486 ^ Qm[em[21]][Qm[em[14]]], nm[Qm[em[14]]] = 1549556828 ^ Qm[em[21]][Qm[em[14]]]);
+                   return Qm[em[42]] = rm(Om.concat(Dm(Qm[em[2]])), em[56] + Qm[em[2]].length * em[3]), um(rm(nm.concat(Qm[em[42]]), Vm(Xm(em[55]) + em[47], em[56], em[57])))
+                 }
```

#### 1848. `bundles/bloxd.io/main.js` (Changed code · before: `L31012-L31032` → after: `L30816-L30828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30816-L30828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30816-L30828) · [Before (L31012-L31032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31012-L31032)

```diff
-                       function Am(...Um) {
-                         return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = xm(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
-                       }
-                       const Dm = new Set(process.argv.slice(bm[17]));
-                       if (!Dm.has(Am(111))) {
-                         if (Dm.size !== bm[2]) return bm[38];
-                         if (!Dm.has(bm[82])) return bm[38]
-                       }
-                       return await (async (dm, xm) => {
-                         function Am(...mm) {
-                           for (Nm(mm[bm[12]] = bm[2], mm[bm[2]] = '0NEPDGFibYcgqkr56?xv;]y{&.C3peZV([nLJmBHtXRM4$</w,1T~@sh>SQ!f9|)u`dj=+a}7lK":oz#^AWO82%I_*U', mm[bm[0]] = "" + (mm[bm[1]] || ""), mm[bm[4]] = mm[bm[0]].length, mm[bm[67]] = [], mm[bm[30]] = bm[1], mm[-bm[66]] = bm … [truncated]
-                             if (mm[bm[65]] = mm[bm[2]].indexOf(mm[bm[0]][mm[bm[6]]]), mm[bm[65]] !== -bm[2])
-                               if (mm[bm[45]] < bm[1]) mm[bm[45]] = mm[bm[65]];
-                               else {
-                                 Nm(mm[bm[45]] += mm[bm[65]] * bm[33], mm[bm[30]] |= mm[bm[45]] << mm[-bm[66]], mm[-bm[66]] += (mm[bm[45]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
-                                 do {
- ... (5 more removed lines; see GitHub link above)
+                 function cm(...am) {
+                   function Xm(...mm) {
+                     for (tm(mm[em[12]] = em[2], mm[em[2]] = '2jGgWZHhQrnai7{"6yA0[>LpBK/:.c*YXl314T;wuUN!=I5vt@?m]Sfe_qCVF(+k)E}%|DxbJz^&9OMd`8o$,#s~<PR', mm[em[21]] = "" + (mm[em[1]] || ""), mm[em[30]] = mm[em[21]].length, mm[em[42]] = [], mm[em[19]] = em[1], mm[em[16]] = em[1], … [truncated]
+                       if (mm[em[58]] = mm[em[2]].indexOf(mm[em[21]][mm[em[39]]]), mm[em[58]] !== -em[2])
+                         if (mm[em[3]] < em[1]) mm[em[3]] = mm[em[58]];
+                         else {
+                           tm(mm[em[3]] += mm[em[58]] * em[31], mm[em[19]] |= mm[em[3]] << mm[em[16]], mm[em[16]] += (mm[em[3]] & em[32]) > em[33] ? em[34] : em[35]);
+                           do {
+                             tm(mm[em[42]].push(mm[em[19]] & em[11]), mm[em[19]] >>= em[3], mm[em[16]] -= em[3])
+                           } while (mm[em[16]] > em[24]);
+                           mm[em[3]] = -em[2]
+                         } return mm[em[3]] > -em[2] && mm[em[42]].push((mm[em[19]] | mm[em[3]] << mm[em[16]]) & em[11]), bm(mm[em[42]])
+                   }
```

#### 1849. `bundles/bloxd.io/main.js` (Changed code · before: `L31034-L31054` → after: `L30830-L30841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30830-L30841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30830-L30841) · [Before (L31034-L31054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31034-L31054)

```diff
-                         function Dm(...Um) {
-                           return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = Am(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
-                         }
-                         return xm === await Um() ? Dm(114) + bm[85] : ""
-                       })(), bm[39]
-                     }), lm === bm[47]) {
-                     function xm(...Um) {
-                       function xm(...Um) {
-                         return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = function(...mm) {
-                           for (Nm(mm[bm[12]] = bm[2], mm[bm[29]] = 'zZGL<b9[`}A,yq.QBX5~ip+R2#sOHC(emMglxF*W=I^w_/Dn;SU76td|48{v>EP?jhV@Tu!:03YoJc]f1&rk$K)Na%"', mm[-bm[68]] = "" + (mm[bm[1]] || ""), mm[bm[69]] = mm[-bm[68]].length, mm[bm[26]] = [], mm[bm[8]] = bm[1], mm[-bm[70]] … [truncated]
-                             if (mm[bm[6]] = mm[bm[29]].indexOf(mm[-bm[68]][mm[bm[45]]]), mm[bm[6]] !== -bm[2])
-                               if (mm[-bm[50]] < bm[1]) mm[-bm[50]] = mm[bm[6]];
-                               else {
-                                 Nm(mm[-bm[50]] += mm[bm[6]] * bm[33], mm[bm[8]] |= mm[-bm[50]] << mm[-bm[70]], mm[-bm[70]] += (mm[-bm[50]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
-                                 do {
-                                   Nm(mm[bm[26]].push(mm[bm[8]] & bm[11]), mm[bm[8]] >>= bm[3], mm[-bm[70]] -= bm[3])
- ... (5 more removed lines; see GitHub link above)
+                   function Om(Qm) {
+                     return typeof mm[Qm] === em[17] ? mm[Qm] = Xm(xm[Qm]) : mm[Qm]
+                   }
+                   am[em[12]] = em[2];
+                   try {
+                     Qm[em[27]]
+                   } catch (nm) {
+                     Qm[em[27]] = em[1]
+                   }
+                   for (tm(am[em[5]] = Qm[em[27]] ? Om(em[59]) + Om(102) + Om(em[53]) : Om(em[59]) + Om(104) + Om(105), am[em[14]] = "", am[em[27]] = em[18]), am[-em[60]] = em[1]; am[-em[60]] < am[em[1]].length; am[-em[60]]++) tm(am[em[27]] = am[em[1]].charCodeAt(am[-em[60]]), am[ … [truncated]
+                   return am[em[14]]
+                 }
```

#### 1850. `bundles/bloxd.io/main.js` (Changed code · before: `L31056-L31085` → after: `L30843-L30854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30843-L30854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30843-L30854) · [Before (L31056-L31085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31056-L31085)

```diff
-                       function Am(mm) {
-                         if (!mm) return -bm[2];
-                         const Hm = Am(mm.left),
-                           Um = Am(mm.right),
-                           dm = Math.abs(Hm - Um);
-                         if (Hm === 1 / 0 || Um === 1 / 0 || dm > bm[2]) return 1 / 0;
-                         return Math.max(Hm, Um) + bm[2]
-                       }
-                       Um[bm[12]] = bm[1], window[dm(116) + xm(117) + xm(118) + "_"] = {
-                         buildCharacterMap: function(...mm) {
-                           mm[bm[12]] = bm[2];
-                           const Hm = {};
-                           for (let Um of mm[bm[1]].replace(/[^w]/g, "").toLowerCase()) Hm[Um] = Hm[Um] + bm[2] || bm[2];
-                           return Hm
-                         },
-                         isAnagrams: function(...mm) {
- ... (14 more removed lines; see GitHub link above)
+                 function Km(...am) {
+                   function Xm(...mm) {
+                     for (tm(mm[em[12]] = em[2], mm[em[2]] = '6NKqBdsLMQAFbY1]JvUE/t+=V4e#^2G&.XplH>Rx7Izm?wnuWjfZO`@T{kD~Sro!P3)_85Cai:%cg9h(*,<|"}$[y0;', mm[em[29]] = "" + (mm[em[1]] || ""), mm[em[14]] = mm[em[29]].length, mm[em[42]] = [], mm[em[63]] = em[1], mm[em[64]] = em[1], … [truncated]
+                       if (mm[em[62]] = mm[em[2]].indexOf(mm[em[29]][mm[em[3]]]), mm[em[62]] !== -em[2])
+                         if (mm[em[24]] < em[1]) mm[em[24]] = mm[em[62]];
+                         else {
+                           tm(mm[em[24]] += mm[em[62]] * em[31], mm[em[63]] |= mm[em[24]] << mm[em[64]], mm[em[64]] += (mm[em[24]] & em[32]) > em[33] ? em[34] : em[35]);
+                           do {
+                             tm(mm[em[42]].push(mm[em[63]] & em[11]), mm[em[63]] >>= em[3], mm[em[64]] -= em[3])
+                           } while (mm[em[64]] > em[24]);
+                           mm[em[24]] = -em[2]
+                         } return mm[em[24]] > -em[2] && mm[em[42]].push((mm[em[63]] | mm[em[24]] << mm[em[64]]) & em[11]), bm(mm[em[42]])
```

#### 1851. `bundles/bloxd.io/main.js` (Changed code · before: `L31087-L31093` → after: `L30856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30856) · [Before (L31087-L31093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31087-L31093)

```diff
-                   Km = Um[bm[1]]
-                 },
-                 [pm(bm[87]) + pm(bm[88])]: bm[39]
-               });
-               let Qm = window[pm(bm[74])];
-               Object[pm(bm[71]) + pm(bm[72]) + bm[73]](window, pm(bm[74]), {
-                 [pm(bm[75])]: (...Um) => {
+ 
```

#### 1852. `bundles/bloxd.io/main.js` (Changed code · before: `L31095-L31106` → after: `L30858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30858) · [Before (L31095-L31106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31095-L31106)

```diff
-                     return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = function(...mm) {
-                       for (Nm(mm[bm[12]] = bm[2], mm[bm[29]] = 'teHNLW$FTkbuvwJ[}R]*AMa`:pI(fs%@OY3XQ!+B{~EGo?)2mx,<=n470"6/91^SC#8D>y&rlzj_qgchZKPUiVd.5|;', mm[bm[17]] = "" + (mm[bm[1]] || ""), mm[bm[4]] = mm[bm[17]].length, mm[bm[26]] = [], mm[bm[30]] = bm[1], mm[bm[64]] = bm[1 … [truncated]
-                         if (mm[bm[6]] = mm[bm[29]].indexOf(mm[bm[17]][mm[-bm[76]]]), mm[bm[6]] !== -bm[2])
-                           if (mm[bm[22]] < bm[1]) mm[bm[22]] = mm[bm[6]];
-                           else {
-                             Nm(mm[bm[22]] += mm[bm[6]] * bm[33], mm[bm[30]] |= mm[bm[22]] << mm[bm[64]], mm[bm[64]] += (mm[bm[22]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
-                             do {
-                               Nm(mm[bm[26]].push(mm[bm[30]] & bm[11]), mm[bm[30]] >>= bm[3], mm[bm[64]] -= bm[3])
-                             } while (mm[bm[64]] > bm[22]);
-                             mm[bm[22]] = -bm[2]
-                           } return mm[bm[22]] > -bm[2] && mm[bm[26]].push((mm[bm[30]] | mm[bm[22]] << mm[bm[64]]) & bm[11]), km(mm[bm[26]])
-                     }(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
+                     return Qm[em[12]] = em[2], typeof mm[Qm[em[1]]] === em[17] ? mm[Qm[em[1]]] = Xm(xm[Qm[em[1]]]) : mm[Qm[em[1]]]
```

#### 1853. `bundles/bloxd.io/main.js` (Changed code · before: `L31108-L31120` → after: `L30860-L30869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30860-L30869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30860-L30869) · [Before (L31108-L31120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31108-L31120)

```diff
-                   return Um[bm[12]] = bm[1], dm(122) in Rm && (module.exports = async (Um = (...Um) => {
-                     function dm(...mm) {
-                       for (Nm(mm[bm[12]] = bm[2], mm[-bm[80]] = 'Rs2rLGtDJIafZzoMP/0}dSVm34#lC`X|g"@YpB9&cHn_*[;6E,Oxw^yvuK7A8i$%.qW=]N~hjFeU(Q!1T?{)b+5k<>:', mm[bm[77]] = "" + (mm[bm[1]] || ""), mm[bm[4]] = mm[bm[77]].length, mm[-bm[81]] = [], mm[bm[8]] = bm[1], mm[bm[64]] = bm[ … [truncated]
-                         if (mm[bm[50]] = mm[-bm[80]].indexOf(mm[bm[77]][mm[bm[79]]]), mm[bm[50]] !== -bm[2])
-                           if (mm[bm[78]] < bm[1]) mm[bm[78]] = mm[bm[50]];
-                           else {
-                             Nm(mm[bm[78]] += mm[bm[50]] * bm[33], mm[bm[8]] |= mm[bm[78]] << mm[bm[64]], mm[bm[64]] += (mm[bm[78]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
-                             do {
-                               Nm(mm[-bm[81]].push(mm[bm[8]] & bm[11]), mm[bm[8]] >>= bm[3], mm[bm[64]] -= bm[3])
-                             } while (mm[bm[64]] > bm[22]);
-                             mm[bm[78]] = -bm[2]
-                           } return mm[bm[78]] > -bm[2] && mm[-bm[81]].push((mm[bm[8]] | mm[bm[78]] << mm[bm[64]]) & bm[11]), km(mm[-bm[81]])
-                     }
+                   am[em[12]] = em[2];
+                   try {
+                     Qm[em[2]]
+                   } catch (nm) {
+                     Qm[em[2]] = ""
+                   }
+                   for (tm(am[em[2]] = Om(106) + Om(107) + Om(108) + Om(109) + Om(110) + Om(111), am[em[21]] = "", am[em[27]] = am[em[1]].length), am[em[65]] = em[1]; am[em[65]] < am[em[27]]; am[em[65]] += em[14])
+                     for (am[em[48]] = am[em[1]].charCodeAt(am[em[65]]) << em[30] | (am[em[65]] + em[2] < am[em[27]] ? am[em[1]].charCodeAt(am[em[65]] + em[2]) << em[3] : em[1]) | (am[em[65]] + em[21] < am[em[27]] ? am[em[1]].charCodeAt(am[em[65]] + em[21]) : em[1]), am[em[9]] = e … [truncated]
+                   return am[em[21]]
+                 }
```

#### 1854. `bundles/bloxd.io/main.js` (Changed code · before: `L31122-L31136` → after: `L30871-L31024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R30871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L30871-L31024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L30871-L31024) · [Before (L31122-L31136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31122-L31136)

```diff
-                     function xm(...Um) {
-                       return Um[bm[12]] = bm[2], typeof mm[Um[bm[1]]] === bm[15] ? mm[Um[bm[1]]] = dm(Hm[Um[bm[1]]]) : mm[Um[bm[1]]]
-                     }
-                     throw Um[bm[12]] = bm[1], new Error(xm(123))
-                   }) => {
-                     const xm = new Set(process.argv.slice(bm[17]));
-                     if (!xm.has(dm(124))) {
-                       if (xm.size !== bm[2]) return bm[38];
-                       if (!xm.has(bm[82])) return bm[38]
-                     }
-                     return await (async (dm, xm) => {
-                       function Am(...mm) {
-                         for (Nm(mm[bm[12]] = bm[2], mm[-bm[54]] = 'B4_L7N1yd)S*5,9p~AU`auv+JfV6jKmYgPiZTMbOQc]/:([}wGRh&Dl3>e=Xx2I^E08{!Fk.?%"CWot<@snH#$q|z;r', mm[bm[0]] = "" + (mm[bm[1]] || ""), mm[bm[19]] = mm[bm[0]].length, mm[bm[10]] = [], mm[bm[30]] = bm[1], mm[bm[20]] = bm … [truncated]
-                           if (mm[bm[59]] = mm[-bm[54]].indexOf(mm[bm[0]][mm[bm[3]]]), mm[bm[59]] !== -bm[2])
-                             if (mm[bm[22]] < bm[1]) mm[bm[22]] = mm[bm[59]];
+                 function ym(mm, xm) {
+                   var Qm, am, Xm, Om, nm, gm, Ym, cm, Km = xm.length;
+                   for (Qm = Array(), am = Array(Math.ceil(mm.length / em[21])), nm = em[1]; nm < am.length; nm++) am[nm] = mm.charCodeAt(nm * em[21]) << em[3] | mm.charCodeAt(nm * em[21] + em[2]);
+                   for (; am.length > em[1];) {
+                     for (tm(cm = Array(), Ym = em[1]), nm = em[1]; nm < am.length; nm++) tm(Ym = (Ym << em[30]) + am[nm], gm = Math.floor(Ym / Km), Ym -= gm * Km), (cm.length > em[1] || gm > em[1]) && (cm[cm.length] = gm);
+                     tm(Qm[Qm.length] = Ym, am = cm)
+                   }
+                   for (Xm = "", nm = Qm.length - em[2]; nm >= em[1]; nm--) Xm += xm.charAt(Qm[nm]);
+                   for (Om = Math.ceil(mm.length * em[3] / (Math.log(xm.length) / Math.log(em[21]))), nm = Xm.length; nm < Om; nm++) Xm = xm[em[1]] + Xm;
+                   return Xm
+                 }
+ 
+                 function Fm(...mm) {
+                   var xm, Qm;
+                   for (tm(mm[em[12]] = em[2], mm[em[68]] = "", mm[em[29]] = -em[2]); ++mm[em[29]] < mm[em[1]].length;) tm(xm = mm[em[1]].charCodeAt(mm[em[29]]), Qm = mm[em[29]] + em[2] < mm[em[1]].length ? mm[em[1]].charCodeAt(mm[em[29]] + em[2]) : em[1]), 55296 <= xm && xm <= 56 … [truncated]
+                   return mm[em[68]]
+ ... (138 more added lines; see GitHub link above)
```

#### 1855. `bundles/bloxd.io/main.js` (Changed code · before: `L31138` → after: `L31026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31026) · [Before (L31138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31138)

```diff
-                               Nm(mm[bm[22]] += mm[bm[59]] * bm[33], mm[bm[30]] |= mm[bm[22]] << mm[bm[20]], mm[bm[20]] += (mm[bm[22]] & bm[34]) > bm[27] ? bm[35] : bm[36]);
+                               tm(mm[em[40]] += mm[em[6]] * em[31], mm[em[13]] |= mm[em[40]] << mm[em[9]], mm[em[9]] += (mm[em[40]] & em[32]) > em[33] ? em[34] : em[35]);
```

#### 1856. `bundles/bloxd.io/main.js` (Changed code · before: `L31140-L31151` → after: `L31028-L31043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31028-L31043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31028-L31043) · [Before (L31140-L31151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31140-L31151)

```diff
-                                 Nm(mm[bm[10]].push(mm[bm[30]] & bm[11]), mm[bm[30]] >>= bm[3], mm[bm[20]] -= bm[3])
-                               } while (mm[bm[20]] > bm[22]);
-                               mm[bm[22]] = -bm[2]
-                             } return mm[bm[22]] > -bm[2] && mm[bm[10]].push((mm[bm[30]] | mm[bm[22]] << mm[bm[20]]) & bm[11]), km(mm[bm[10]])
-                       }
- 
-                       function Dm(Um) {
-                         return typeof mm[Um] === bm[15] ? mm[Um] = Am(Hm[Um]) : mm[Um]
-                       }
-                       return xm === await Um() ? Dm(bm[84]) + bm[85] : ""
-                     })(), bm[39]
-                   }), Qm
+                                 tm(mm[em[42]].push(mm[em[13]] & em[11]), mm[em[13]] >>= em[3], mm[em[9]] -= em[3])
+                               } while (mm[em[9]] > em[24]);
+                               mm[em[40]] = -em[2]
+                             } return mm[em[40]] > -em[2] && mm[em[42]].push((mm[em[13]] | mm[em[40]] << mm[em[9]]) & em[11]), bm(mm[em[42]])
+                       }(xm[Qm]) : mm[Qm]
+                     }(120) in Dm && function(...mm) {
+                       tm(mm[em[12]] = em[1], mm[em[5]] = function(xm, Qm) {
+                         var am, Xm = [];
+                         return tm(am = xm.length, xm.sort(((mm, xm) => mm - xm)), mm[-em[92]](Xm, [], em[1], am, xm, Qm)), Xm
+                       }, mm[-em[92]] = function(...xm) {
+                         if (tm(xm[em[12]] = em[9], xm[em[9]] = null), !(xm[em[13]] < em[1])) {
+                           if (xm[em[13]] === em[1]) return xm[em[1]].push(xm[em[2]]);
+                           for (xm[em[29]] = xm[em[21]]; xm[em[29]] < xm[em[14]] && !(xm[em[42]][xm[em[29]]] > xm[em[13]]); xm[em[29]]++) xm[em[29]] > xm[em[21]] && xm[em[42]][xm[em[29]]] === xm[em[42]][xm[em[29]] - em[2]] || tm(xm[em[9]] = Array.from(xm[em[2]]), xm[em[9]].push(xm … [truncated]
+                         }
+                       }, console.log(mm[em[5]]))
+                     }(), um === em[82] && (um = "v6"), Zm = Qm[em[1]]
```

#### 1857. `bundles/bloxd.io/main.js` (Changed code · before: `L31153-L31154` → after: `L31045-L31051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31045-L31051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31045-L31051) · [Before (L31153-L31154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31153-L31154)

```diff
-                 [pm(bm[86])]: (...mm) => {
-                   mm[bm[12]] = bm[2], lm === bm[47] && (lm = "v5"), Qm = mm[bm[1]]
+                 [Am(em[99]) + Am(em[100])]: em[87]
+               });
+               let km = window[Am(em[96])];
+               Object[Am(em[93]) + Am(em[94]) + em[95]](window, Am(em[96]), {
+                 [Am(em[97])]: () => km,
+                 [Am(em[98])]: (...mm) => {
+                   mm[em[12]] = em[2], um === em[82] && (um = "v5"), km = mm[em[1]]
```

#### 1858. `bundles/bloxd.io/main.js` (Changed code · before: `L31156` → after: `L31053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31053) · [Before (L31156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31156)

```diff
-                 [pm(bm[87]) + pm(bm[88])]: bm[39]
+                 [Am(em[99]) + Am(em[100])]: em[87]
```

#### 1859. `bundles/bloxd.io/main.js` (Changed code · before: `L31164` → after: `L31061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31061) · [Before (L31164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31164)

```diff
-         }, , , , , , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 1860. `bundles/bloxd.io/main.js` (Changed code · before: `L31167-L31168` → after: `L31064-L31065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31064-L31065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31064-L31065) · [Before (L31167-L31168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31167-L31168)

```diff
-             f: () => Dm,
-             g: () => Bm
+             h: () => nm,
+             k: () => gm
```

#### 1861. `bundles/bloxd.io/main.js` (Changed code · before: `L31170-L31171` → after: `L31067-L31068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31067-L31068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31067-L31068) · [Before (L31170-L31171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31170-L31171)

```diff
-           var dm = Um(1533),
-             xm = Um(92);
+           var am = Qm(1518),
+             Xm = Qm(89);
```

#### 1862. `bundles/bloxd.io/main.js` (Changed code · before: `L31179` → after: `L31076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31076) · [Before (L31179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31179)

```diff
-             return null !== Um ? Um : Object.values(Hm).includes(mm) ? mm : (0, dm.c)(mm, !xm.featureFlags.canSeeRealPlayerNames)
+             return null !== Qm ? Qm : Object.values(xm).includes(mm) ? mm : (0, am.b)(mm, !Xm.featureFlags.canSeeRealPlayerNames)
```

#### 1863. `bundles/bloxd.io/main.js` (Changed code · before: `L31187` → after: `L31084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31084) · [Before (L31187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31187)

```diff
-                 Um[dm] = "object" === typeof xm && null !== xm && "entityName" in xm ? Dm(xm.entityName, Hm) : String(null !== xm && void 0 !== xm ? xm : "")
+                 Qm[am] = "object" === typeof Xm && null !== Xm && "entityName" in Xm ? nm(Xm.entityName, xm) : String(null !== Xm && void 0 !== Xm ? Xm : "")
```

#### 1864. `bundles/bloxd.io/main.js` (Changed code · before: `L31191` → after: `L31088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31088) · [Before (L31191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31191)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 1865. `bundles/bloxd.io/main.js` (Changed code · before: `L31193` → after: `L31090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31090) · [Before (L31193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31193)

```diff
-             c: () => bm,
+             b: () => em,
```

#### 1866. `bundles/bloxd.io/main.js` (Changed code · before: `L31195-L31198` → after: `L31092-L31095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31092-L31095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31092-L31095) · [Before (L31195-L31198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31195-L31198)

```diff
-             h: () => Dm,
-             i: () => Am,
-             m: () => Fm,
-             p: () => hm
+             g: () => nm,
+             j: () => Om,
+             n: () => Km,
+             o: () => ym
```

#### 1867. `bundles/bloxd.io/main.js` (Changed code · before: `L31200-L31201` → after: `L31097-L31098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31097-L31098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31097-L31098) · [Before (L31200-L31201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31200-L31201)

```diff
-           var dm = Um(151),
-             xm = Um(1504);
+           var am = Qm(135),
+             Xm = Qm(749);
```

#### 1868. `bundles/bloxd.io/main.js` (Changed code · before: `L31208` → after: `L31105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31105) · [Before (L31208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31208)

```diff
-             return `${(0,dm.Rb)(dm.Oc)}${(0,dm.Rb)(dm.Pc)}${mm}`
+             return `${(0,am.Jb)(am.Rc)}${(0,am.Jb)(am.Sc)}${mm}`
```

#### 1869. `bundles/bloxd.io/main.js` (Changed code · before: `L31217-L31221` → after: `L31114-L31118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31114-L31118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31114-L31118) · [Before (L31217-L31221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31217-L31221)

```diff
-               Pm = null === Hm ? Am : `${Am}:${Hm}`,
-               Lm = null === Hm ? Dm : `${Dm}:${Hm}`,
-               Fm = (0, xm.d)(Pm, 0, dm.Oc.length),
-               hm = (0, xm.d)(Lm, 0, dm.Pc.length),
-               bm = `${dm.Oc[Fm]}${dm.Pc[hm]}`;
+               Ym = null === xm ? Om : `${Om}:${xm}`,
+               cm = null === xm ? nm : `${nm}:${xm}`,
+               Km = (0, Xm.b)(Ym, 0, am.Rc.length),
+               ym = (0, Xm.b)(cm, 0, am.Sc.length),
+               em = `${am.Rc[Km]}${am.Sc[ym]}`;
```

#### 1870. `bundles/bloxd.io/main.js` (Changed code · before: `L31223` → after: `L31120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31120) · [Before (L31223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31223)

```diff
-             return `${bm}${(0,xm.d)(`${mm}:${Hm}`,0,Math.pow(10,Bm))}`
+             return `${em}${(0,Xm.b)(`${mm}:${xm}`,0,Math.pow(10,gm))}`
```

#### 1871. `bundles/bloxd.io/main.js` (Changed code · before: `L31239` → after: `L31136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31136) · [Before (L31239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31239)

```diff
-           dm.Oc.forEach((mm => {
+           am.Rc.forEach((mm => {
```

#### 1872. `bundles/bloxd.io/main.js` (Changed code · before: `L31241` → after: `L31138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31138) · [Before (L31241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31241)

```diff
-           })), dm.Pc.forEach((mm => {
+           })), am.Sc.forEach((mm => {
```

#### 1873. `bundles/bloxd.io/main.js` (Changed code · before: `L31244` → after: `L31141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31141) · [Before (L31244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31244)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 1874. `bundles/bloxd.io/main.js` (Changed code · before: `L31248-L31250` → after: `L31145-L31147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31145-L31147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31145-L31147) · [Before (L31248-L31250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31248-L31250)

```diff
-           var dm = Um(1544),
-             xm = Um(50),
-             Am = Um(1319),
+           var am = Qm(1523),
+             Xm = Qm(54),
+             Om = Qm(1349),
```

#### 1875. `bundles/bloxd.io/main.js` (Changed code · before: `L31252-L31255` → after: `L31149-L31153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31149-L31153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31149-L31153) · [Before (L31252-L31255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31252-L31255)

```diff
-             Bm = Um(1559),
-             Pm = Um(14),
-             Lm = Um(1568),
-             Fm = Um(1572);
+             gm = Qm(1541),
+             Ym = Qm(16),
+             cm = Qm(1546),
+             Km = Qm(1550),
+             ym = Qm(1557);
```

#### 1876. `bundles/bloxd.io/main.js` (Changed code · before: `L31258` → after: `L31156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31156) · [Before (L31258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31258)

```diff
-             return Array.from(mm.querySelectorAll(Fm.e)).filter((mm => mm.tabIndex >= 0 && !mm.matches(":disabled") && (!("checkVisibility" in mm) || mm.checkVisibility())))
+             return Array.from(mm.querySelectorAll(Km.c)).filter((mm => mm.tabIndex >= 0 && !mm.matches(":disabled") && (!("checkVisibility" in mm) || mm.checkVisibility())))
```

#### 1877. `bundles/bloxd.io/main.js` (Changed code · before: `L31272-L31273` → after: `L31170-L31171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31170-L31171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31170-L31171) · [Before (L31272-L31273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31272-L31273)

```diff
-           var km = Um(1580),
-             Rm = Um(1361);
+           var Vm = Qm(1572),
+             Dm = Qm(1375);
```

#### 1878. `bundles/bloxd.io/main.js` (Changed code · before: `L31293-L31294` → after: `L31191-L31192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31191-L31192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31191-L31192) · [Before (L31293-L31294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31293-L31294)

```diff
-               } = (0, km.c)();
-             (0, Bm.v)("popup", Km, sm ? null : Um),
+               } = (0, Vm.e)();
+             (0, gm.w)("popup", km, Jm ? null : Qm),
```

#### 1879. `bundles/bloxd.io/main.js` (Changed code · before: `L31301` → after: `L31199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31199) · [Before (L31301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31301)

```diff
-                     if ("Tab" !== xm.key || xm.altKey || xm.ctrlKey || xm.metaKey) return;
+                     if ("Tab" !== Xm.key || Xm.altKey || Xm.ctrlKey || Xm.metaKey || (0, ym.e)(Xm)) return;
```

#### 1880. `bundles/bloxd.io/main.js` (Changed code · before: `L31313` → after: `L31211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31211) · [Before (L31313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31313)

```diff
-                     if ("Tab" !== Um.key || Um.altKey || Um.ctrlKey || Um.metaKey || Um.defaultPrevented) return;
+                     if ("Tab" !== Qm.key || Qm.altKey || Qm.ctrlKey || Qm.metaKey || Qm.defaultPrevented || (0, ym.e)(Qm)) return;
```

#### 1881. `bundles/bloxd.io/main.js` (Changed code · before: `L31329` → after: `L31227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31227) · [Before (L31329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31329)

```diff
-             } = (0, Pm.l)(["isTouchScreen"]), tm = pm && Xm;
+             } = (0, Ym.s)(["isTouchScreen"]), dm = Am && rm;
```

#### 1882. `bundles/bloxd.io/main.js` (Changed code · before: `L31334` → after: `L31232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31232) · [Before (L31334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31334)

```diff
-               const Um = (0, Lm.d)((Um => {
+               const Qm = (0, cm.b)((Qm => {
```

#### 1883. `bundles/bloxd.io/main.js` (Changed code · before: `L31339` → after: `L31237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31237) · [Before (L31339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31339)

```diff
-                 if (mm.style.top = `${dm}px`, mm.style.height = `${xm}px`, mm.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${dm}px - ${xm}px)))`, xm !== Hm) {
+                 if (mm.style.top = `${am}px`, mm.style.height = `${Xm}px`, mm.style.paddingBottom = `max(0px, calc(var(--browserNotchBottom) - (100dvh - ${am}px - ${Xm}px)))`, Xm !== xm) {
```

#### 1884. `bundles/bloxd.io/main.js` (Changed code · before: `L31365` → after: `L31263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31263) · [Before (L31365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31365)

```diff
-                 children: (0, Rm.jsx)(dm.d, {
+                 children: (0, Dm.jsx)(am.e, {
```

#### 1885. `bundles/bloxd.io/main.js` (Changed code · before: `L31372` → after: `L31270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31270) · [Before (L31372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31372)

```diff
-                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${lm}`,
+                   className: `MiddleScreenPopup AnimFadeInScaleUp SmallTextLight ${um}`,
```

#### 1886. `bundles/bloxd.io/main.js` (Changed code · before: `L31378` → after: `L31276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31276) · [Before (L31378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31378)

```diff
-         }, , , , (mm, Hm, Um) => {
+         }, , , (mm, xm, Qm) => {
```

#### 1887. `bundles/bloxd.io/main.js` (Changed code · before: `L31380` → after: `L31278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31278) · [Before (L31380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31380)

```diff
-             d: () => bm
+             e: () => em
```

#### 1888. `bundles/bloxd.io/main.js` (Changed code · before: `L31382` → after: `L31280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31280) · [Before (L31382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31382)

```diff
-           var dm = Um(1319),
+           var am = Qm(1349),
```

#### 1889. `bundles/bloxd.io/main.js` (Changed code · before: `L31384-L31387` → after: `L31282-L31285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31282-L31285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31282-L31285) · [Before (L31384-L31387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31384-L31387)

```diff
-             Am = Um(50),
-             Dm = Um(1549),
-             Bm = Um(1556),
-             Pm = Um(1361);
+             Om = Qm(54),
+             nm = Qm(1528),
+             gm = Qm(1534),
+             Ym = Qm(1375);
```

#### 1890. `bundles/bloxd.io/main.js` (Changed code · before: `L31392` → after: `L31290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31290) · [Before (L31392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31392)

```diff
-             Um || null !== mm.currentTarget.querySelector("[data-pressing]") || Bm.c.onPointerDown(mm), Um || 0 !== mm.button || "touch" === mm.pointerType || (0, Dm.d)(mm.currentTarget)
+             Qm || null !== mm.currentTarget.querySelector("[data-pressing]") || gm.f.onPointerDown(mm), Qm || 0 !== mm.button || "touch" === mm.pointerType || (0, nm.d)(mm.currentTarget)
```

#### 1891. `bundles/bloxd.io/main.js` (Changed code · before: `L31418-L31419` → after: `L31316-L31317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31316-L31317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31316-L31317) · [Before (L31418-L31419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31418-L31419)

```diff
-                 onPointerUp: hm(Bm.c.onPointerUp, Rm.onPointerUp),
-                 onPointerCancel: hm(Bm.c.onPointerCancel, Rm.onPointerCancel),
+                 onPointerUp: ym(gm.f.onPointerUp, Vm.onPointerUp),
+                 onPointerCancel: ym(gm.f.onPointerCancel, Vm.onPointerCancel),
```

#### 1892. `bundles/bloxd.io/main.js` (Changed code · before: `L31421` → after: `L31319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31319) · [Before (L31421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31421)

```diff
-                   Bm.c.onPointerLeave(mm), (0, Dm.g)(mm.currentTarget)
+                   gm.f.onPointerLeave(mm), (0, nm.e)(mm.currentTarget)
```

#### 1893. `bundles/bloxd.io/main.js` (Changed code · before: `L31423-L31424` → after: `L31321-L31322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31321-L31322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31321-L31322) · [Before (L31423-L31424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31423-L31424)

```diff
-                 onClickCapture: hm(Bm.c.onClickCapture, Rm.onClickCapture),
-                 onContextMenu: hm(Bm.c.onContextMenu, Rm.onContextMenu),
+                 onClickCapture: ym(gm.f.onClickCapture, Vm.onClickCapture),
+                 onContextMenu: ym(gm.f.onContextMenu, Vm.onContextMenu),
```

#### 1894. `bundles/bloxd.io/main.js` (Changed code · before: `L31428-L31430` → after: `L31326-L31328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31326-L31328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31326-L31328) · [Before (L31428-L31430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31428-L31430)

```diff
-               className: xm()("Box", `BoxLevel${dm}`, km, {
-                 [`Box-${Am}`]: 3 === dm,
-                 [`BoxSurface-${bm}`]: bm,
+               className: Xm()("Box", `BoxLevel${am}`, bm, {
+                 [`Box-${Om}`]: 3 === am,
+                 [`BoxSurface-${em}`]: em,
```

#### 1895. `bundles/bloxd.io/main.js` (Changed code · before: `L31438` → after: `L31336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31336) · [Before (L31438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31438)

```diff
-             g: () => Pm
+             e: () => Ym
```

#### 1896. `bundles/bloxd.io/main.js` (Changed code · before: `L31461` → after: `L31359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31359) · [Before (L31461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31461)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , , , , (mm, xm, Qm) => {
```

#### 1897. `bundles/bloxd.io/main.js` (Changed code · before: `L31463-L31465` → after: `L31361-L31363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31361-L31363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31361-L31363) · [Before (L31463-L31465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31463-L31465)

```diff
-             b: () => bm,
-             c: () => hm,
-             e: () => am
+             d: () => em,
+             f: () => ym,
+             j: () => Fm
```

#### 1898. `bundles/bloxd.io/main.js` (Changed code · before: `L31467` → after: `L31365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31365) · [Before (L31467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31467)

```diff
-           var dm = Um(1549);
+           var am = Qm(1528);
```

#### 1899. `bundles/bloxd.io/main.js` (Changed code · before: `L31474` → after: `L31372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31372) · [Before (L31474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31474)

```diff
-             mm.removeAttribute("data-pressing"), (0, dm.g)(mm)
+             mm.removeAttribute("data-pressing"), (0, am.e)(mm)
```

#### 1900. `bundles/bloxd.io/main.js` (Changed code · before: `L31520` → after: `L31418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31418) · [Before (L31520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31520)

```diff
-         }, , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 1901. `bundles/bloxd.io/main.js` (Changed code · before: `L31522-L31524` → after: `L31420-L31422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31420-L31422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31420-L31422) · [Before (L31522-L31524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31522-L31524)

```diff
-             c: () => Pm,
-             g: () => Bm,
-             k: () => bm,
+             e: () => Ym,
+             h: () => gm,
+             j: () => em,
```

#### 1902. `bundles/bloxd.io/main.js` (Changed code · before: `L31528` → after: `L31426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31426) · [Before (L31528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31528)

```diff
-             v: () => Rm
+             w: () => Vm
```

#### 1903. `bundles/bloxd.io/main.js` (Changed code · before: `L31530` → after: `L31428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31428) · [Before (L31530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31530)

```diff
-           var dm = Um(50);
+           var am = Qm(54);
```

#### 1904. `bundles/bloxd.io/main.js` (Changed code · before: `L31535` → after: `L31433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31433) · [Before (L31535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31535)

```diff
-               return null === Hm ? mm.id : "string" === typeof Hm ? Hm : Hm()
+               return null === xm ? mm.id : "string" === typeof xm ? xm : xm()
```

#### 1905. `bundles/bloxd.io/main.js` (Changed code · before: `L31566` → after: `L31464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31464) · [Before (L31566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31566)

```diff
-             Bm.current || (km++, Bm.current = `${mm}-${km}`);
+             gm.current || (bm++, gm.current = `${mm}-${bm}`);
```

#### 1906. `bundles/bloxd.io/main.js` (Changed code · before: `L31593` → after: `L31491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31491) · [Before (L31593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31593)

```diff
-         }, , , , , , , , , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 1907. `bundles/bloxd.io/main.js` (Changed code · before: `L31609` → after: `L31507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31507) · [Before (L31609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31609)

```diff
-             d: () => dm
+             b: () => am
```

#### 1908. `bundles/bloxd.io/main.js` (Changed code · before: `L31613` → after: `L31511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31511) · [Before (L31613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31613)

```diff
-             e: () => dm
+             c: () => am
```

#### 1909. `bundles/bloxd.io/main.js` (Changed code · before: `L31616` → after: `L31514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31514) · [Before (L31616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31616)

```diff
-         }, , , , , , , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 1910. `bundles/bloxd.io/main.js` (Changed code · before: `L31618` → after: `L31516-L31591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31516-L31591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31516-L31591) · [Before (L31618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31618)

```diff
-             c: () => xm
+             c: () => gm,
+             e: () => Ym,
+             f: () => Om,
+             g: () => nm
+           });
+           var am = Qm(1564);
+           const Xm = ["checkbox", "radio", "range", "button", "submit", "reset", "color", "file", "image", "hidden"],
+             Om = mm => mm instanceof HTMLTextAreaElement ? !mm.disabled && !mm.readOnly : mm instanceof HTMLInputElement ? !Xm.includes(mm.type) && !mm.disabled && !mm.readOnly : mm instanceof HTMLElement && mm.isContentEditable;
+ 
+           function nm(mm) {
+             return mm instanceof HTMLSelectElement || Om(mm)
+           }
+ 
+           function gm(mm) {
+             return mm.isComposing || 229 === mm.keyCode
+           }
+ ... (60 more added lines; see GitHub link above)
```

#### 1911. `bundles/bloxd.io/main.js` (Changed code · before: `L31620` → after: `L31593-L31631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31593-L31631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31593-L31631) · [Before (L31620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31620)

```diff
-           var dm = Um(50);
+           const am = "slot_icon_fill_v1",
+             Xm = "early_silence_switch_v1",
+             Om = "ios_typing_waits_v1",
+             nm = "banner_counts_v1",
+             gm = "ios_mid_frames_v1",
+             Ym = "connect_retry_v1",
+             cm = "ios_input_draw_timing_v1",
+             Km = "tip_after_onboarding_v1",
+             ym = "load_ahead_of_code_v1",
+             em = "login_ask_v1_crazygames",
+             Fm = "player_reports_enabled",
+             bm = "party_remove_v1",
+             Vm = "turnstile_click_check_at_play_v1",
+             Dm = "store_block_pass_prompt_v1",
+             um = "streak_save_v1",
+             Pm = "map_pick_v1",
+ ... (23 more added lines; see GitHub link above)
```

#### 1912. `bundles/bloxd.io/main.js` (Changed code · before: `L31639` → after: `L31650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31650) · [Before (L31639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31639)

```diff
-             b: () => Dm
+             c: () => nm
```

#### 1913. `bundles/bloxd.io/main.js` (Changed code · before: `L31641` → after: `L31652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31652) · [Before (L31641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31641)

```diff
-           var dm = Um(1319),
+           var am = Qm(1349),
```

#### 1914. `bundles/bloxd.io/main.js` (Changed code · before: `L31643` → after: `L31654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31654) · [Before (L31643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31643)

```diff
-             Am = Um(1361);
+             Om = Qm(1375);
```

#### 1915. `bundles/bloxd.io/main.js` (Changed code · before: `L31655` → after: `L31666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31666) · [Before (L31655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31655)

```diff
-         }, , , , , , , (mm, Hm, Um) => {
+         }, , , , , (mm, xm, Qm) => {
```

#### 1916. `bundles/bloxd.io/main.js` (Changed code · before: `L31657-L31661` → after: `L31668-L31673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31668-L31673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31668-L31673) · [Before (L31657-L31661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31657-L31661)

```diff
-             A: () => km,
-             d: () => Dm,
-             h: () => Am,
-             i: () => lm,
-             k: () => Rm,
+             B: () => em,
+             D: () => Km,
+             H: () => bm,
+             b: () => nm,
+             f: () => Om,
+             j: () => Dm,
```

#### 1917. `bundles/bloxd.io/main.js` (Changed code · before: `L31663-L31664` → after: `L31675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31675) · [Before (L31663-L31664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31663-L31664)

```diff
-             p: () => hm,
-             t: () => Im,
+             q: () => Fm,
```

#### 1918. `bundles/bloxd.io/main.js` (Changed code · before: `L31668-L31669` → after: `L31679-L31680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31679-L31680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31679-L31680) · [Before (L31668-L31669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31668-L31669)

```diff
-           var dm = Um(1597),
-             xm = Um(1603);
+           var am = Qm(1586),
+             Xm = Qm(1588);
```

#### 1919. `bundles/bloxd.io/main.js` (Changed code · before: `L31673-L31674` → after: `L31684-L31685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31684-L31685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31684-L31685) · [Before (L31673-L31674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31673-L31674)

```diff
-             Pm = new dm.d,
-             Lm = new dm.d;
+             Ym = new am.e,
+             cm = new am.e;
```

#### 1920. `bundles/bloxd.io/main.js` (Changed code · before: `L31715` → after: `L31726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31726) · [Before (L31715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31715)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , , , (mm, xm, Qm) => {
```

#### 1921. `bundles/bloxd.io/main.js` (Changed code · before: `L31717` → after: `L31728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31728) · [Before (L31717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31717)

```diff
-             d: () => dm
+             e: () => am
```

#### 1922. `bundles/bloxd.io/main.js` (Changed code · before: `L31738` → after: `L31749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31749) · [Before (L31738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31738)

```diff
-                   console.error(`Error in ${Hm}:`, xm)
+                   console.error(`Error in ${xm}:`, Xm)
```

#### 1923. `bundles/bloxd.io/main.js` (Changed code · before: `L31752` → after: `L31763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31763) · [Before (L31752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31752)

```diff
-         }, , , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 1924. `bundles/bloxd.io/main.js` (Changed code · before: `L31755-L31759` → after: `L31766-L31771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31766-L31771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31766-L31771) · [Before (L31755-L31759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31755-L31759)

```diff
-             D: () => Tm,
-             Eb: () => Lm,
-             G: () => qm,
-             Gb: () => Dm,
-             K: () => Jm,
+             B: () => Em,
+             Bb: () => nm,
+             C: () => Im,
+             F: () => om,
+             H: () => Nm,
+             L: () => dm,
```

#### 1925. `bundles/bloxd.io/main.js` (Changed code · before: `L31761-L31762` → after: `L31773-L31774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31773-L31774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31773-L31774) · [Before (L31761-L31762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31761-L31762)

```diff
-             R: () => Xm,
-             T: () => tm,
+             S: () => rm,
+             W: () => hm,
```

#### 1926. `bundles/bloxd.io/main.js` (Changed code · before: `L31764` → after: `L31776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31776) · [Before (L31764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31764)

```diff
-             Z: () => nm,
+             _: () => wm,
```

#### 1927. `bundles/bloxd.io/main.js` (Changed code · before: `L31766-L31767` → after: `L31778-L31779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31778-L31779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31778-L31779) · [Before (L31766-L31767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31766-L31767)

```diff
-             c: () => Im,
-             cb: () => zm,
+             d: () => um,
+             db: () => km,
```

#### 1928. `bundles/bloxd.io/main.js` (Changed code · before: `L31774-L31778` → after: `L31786-L31790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31786-L31790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31786-L31790) · [Before (L31774-L31778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31774-L31778)

```diff
-             jb: () => fm,
-             l: () => Rm,
-             nb: () => am,
-             ob: () => Gm,
-             p: () => Cm,
+             lb: () => zm,
+             m: () => Gm,
+             pb: () => Fm,
+             q: () => Sm,
+             qb: () => Lm,
```

#### 1929. `bundles/bloxd.io/main.js` (Changed code · before: `L31780-L31781` → after: `L31792-L31794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31792-L31794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31792-L31794) · [Before (L31780-L31781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31780-L31781)

```diff
-             sb: () => km,
-             v: () => Km,
+             s: () => Pm,
+             u: () => Am,
+             ub: () => bm,
```

#### 1930. `bundles/bloxd.io/main.js` (Changed code · before: `L31786-L31787` → after: `L31798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31798) · [Before (L31786-L31787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31786-L31787)

```diff
-             y: () => Zm,
-             z: () => em
+             yb: () => jm
```

#### 1931. `bundles/bloxd.io/main.js` (Changed code · before: `L31789-L31790` → after: `L31800-L31801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31800-L31801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31800-L31801) · [Before (L31789-L31790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31789-L31790)

```diff
-           var dm = Um(17),
-             xm = Um(1597);
+           var am = Qm(23),
+             Xm = Qm(1586);
```

#### 1932. `bundles/bloxd.io/main.js` (Changed code · before: `L31793` → after: `L31804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31804) · [Before (L31793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31793)

```diff
-             mm.left = Hm ? `${Hm.rect.left}px` : "0px", mm.top = Hm ? `${Hm.rect.top}px` : "0px", mm.right = Hm ? "auto" : "0px", mm.bottom = Hm ? "auto" : "0px", mm.width = Hm ? `${Hm.bufferSize.width}px` : "", mm.height = Hm ? `${Hm.bufferSize.height}px` : Um
+             mm.left = xm ? `${xm.rect.left}px` : "0px", mm.top = xm ? `${xm.rect.top}px` : "0px", mm.right = xm ? "auto" : "0px", mm.bottom = xm ? "auto" : "0px", mm.width = xm ? `${xm.bufferSize.width}px` : "", mm.height = xm ? `${xm.bufferSize.height}px` : Qm
```

#### 1933. `bundles/bloxd.io/main.js` (Changed code · before: `L31799` → after: `L31810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31810) · [Before (L31799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31799)

```diff
-             mm.transformOrigin = "0 0", mm.transform = 1 !== Um || 1 !== dm ? `scale(${Um}, ${dm})` : ""
+             mm.transformOrigin = "0 0", mm.transform = 1 !== Qm || 1 !== am ? `scale(${Qm}, ${am})` : ""
```

#### 1934. `bundles/bloxd.io/main.js` (Changed code · before: `L31809` → after: `L31820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31820) · [Before (L31809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31809)

```diff
-               Bm = mm ? Hm : null
+               gm = mm ? xm : null
```

#### 1935. `bundles/bloxd.io/main.js` (Changed code · before: `L31821` → after: `L31832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31832) · [Before (L31821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31821)

```diff
-           const hm = new xm.d;
+           const ym = new Xm.e;
```

#### 1936. `bundles/bloxd.io/main.js` (Changed code · before: `L31838` → after: `L31849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31849) · [Before (L31838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31838)

```diff
-             dm.l.Oh("gamePlayable", mm)
+             am.k.LK("gamePlayable", mm)
```

#### 1937. `bundles/bloxd.io/main.js` (Changed code · before: `L31844` → after: `L31855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31855) · [Before (L31844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31844)

```diff
-             dm.l.Oh(pm)
+             am.k.LK(Jm)
```

#### 1938. `bundles/bloxd.io/main.js` (Changed code · before: `L31848` → after: `L31859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31859) · [Before (L31848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31848)

```diff
-             dm.l.Oh("gameJoined")
+             am.k.LK("gameJoined")
```

#### 1939. `bundles/bloxd.io/main.js` (Changed code · before: `L31852` → after: `L31863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31863) · [Before (L31852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31852)

```diff
-             dm.l.Oh("wasmLoadStep", {
+             am.k.LK("wasmLoadStep", {
```

#### 1940. `bundles/bloxd.io/main.js` (Changed code · before: `L31860` → after: `L31871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31871) · [Before (L31860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31860)

```diff
-             dm.l.Oh("wasmLoadStep", {
+             am.k.LK("wasmLoadStep", {
```

#### 1941. `bundles/bloxd.io/main.js` (Changed code · before: `L31868` → after: `L31879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31879) · [Before (L31868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31868)

```diff
-             dm.l.Oh("gameCodeLoaded", mm)
+             am.k.LK("gameCodeLoaded", mm)
```

#### 1942. `bundles/bloxd.io/main.js` (Changed code · before: `L31872` → after: `L31883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31883) · [Before (L31872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31872)

```diff
-             dm.l.Oh("recorderLoad", mm)
+             am.k.LK("recorderLoad", mm)
```

#### 1943. `bundles/bloxd.io/main.js` (Changed code · before: `L31876` → after: `L31887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31887) · [Before (L31876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31876)

```diff
-             dm.l.Oh("replayOpen", mm)
+             am.k.LK("replayOpen", mm)
```

#### 1944. `bundles/bloxd.io/main.js` (Changed code · before: `L31880` → after: `L31891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31891) · [Before (L31880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31880)

```diff
-             dm.l.Oh("midFramesFallBack", mm)
+             am.k.LK("midFramesFallBack", mm)
```

#### 1945. `bundles/bloxd.io/main.js` (Changed code · before: `L31884` → after: `L31895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31895) · [Before (L31884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31884)

```diff
-             dm.l.Oh("gpuMemorySample", mm)
+             am.k.LK("gpuMemorySample", mm)
```

#### 1946. `bundles/bloxd.io/main.js` (Changed code · before: `L31888` → after: `L31899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31899) · [Before (L31888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31888)

```diff
-             dm.l.Oh("desktopFloor", mm)
+             am.k.LK("desktopFloor", mm)
```

#### 1947. `bundles/bloxd.io/main.js` (Changed code · before: `L31892` → after: `L31903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31903) · [Before (L31892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31892)

```diff
-             dm.l.Oh("underwaterTwinsPath", mm)
+             am.k.LK("underwaterTwinsPath", mm)
```

#### 1948. `bundles/bloxd.io/main.js` (Changed code · before: `L31896` → after: `L31907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31907) · [Before (L31896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31896)

```diff
-             dm.l.Oh("sampledMilestone", mm)
+             am.k.LK("sampledMilestone", mm)
```

#### 1949. `bundles/bloxd.io/main.js` (Changed code · before: `L31900` → after: `L31911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31911) · [Before (L31900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31900)

```diff
-             dm.l.Oh("viewWait", mm)
+             am.k.LK("viewWait", mm)
```

#### 1950. `bundles/bloxd.io/main.js` (Changed code · before: `L31904` → after: `L31915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31915) · [Before (L31904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31904)

```diff
-             dm.l.Oh("laterJoinWait", mm)
+             am.k.LK("laterJoinWait", mm)
```

#### 1951. `bundles/bloxd.io/main.js` (Changed code · before: `L31908` → after: `L31919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31919) · [Before (L31908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31908)

```diff
-             dm.l.Oh("viewHeld", mm)
+             am.k.LK("viewHeld", mm)
```

#### 1952. `bundles/bloxd.io/main.js` (Changed code · before: `L31912` → after: `L31923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31923) · [Before (L31912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31912)

```diff
-             dm.l.Oh("joinWarm", mm)
+             am.k.LK("joinWarm", mm)
```

#### 1953. `bundles/bloxd.io/main.js` (Changed code · before: `L31916` → after: `L31927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31927) · [Before (L31916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31916)

```diff
-             dm.l.Oh("joinAdHoldEnded")
+             am.k.LK("joinAdHoldEnded")
```

#### 1954. `bundles/bloxd.io/main.js` (Changed code · before: `L31926` → after: `L31937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31937) · [Before (L31926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31926)

```diff
-               this.watch = Hm, this.listeners = new xm.d, this.stop = null, this.label = void 0, this.fire = mm => {
+               this.watch = xm, this.listeners = new Xm.e, this.stop = null, this.label = void 0, this.fire = mm => {
```

#### 1955. `bundles/bloxd.io/main.js` (Changed code · before: `L31972` → after: `L31983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31983) · [Before (L31972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31972)

```diff
-         }, , , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 1956. `bundles/bloxd.io/main.js` (Changed code · before: `L31978` → after: `L31989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R31989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L31989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L31989) · [Before (L31978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31978)

```diff
-             lN: () => NH,
+             zD: () => ux,
```

#### 1957. `bundles/bloxd.io/main.js` (Changed code · before: `L31989-L31998` → after: `L32000-L32009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32000-L32009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32000-L32009) · [Before (L31989-L31998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L31989-L31998)

```diff
-           var dm = Um(124),
-             xm = Um(478),
-             Am = Um(1486),
-             Dm = Um(1612),
-             Bm = Um(1207),
-             Pm = Um(843),
-             Lm = Um(1635),
-             Fm = Um(1197),
-             hm = Um(1639),
-             bm = Um(1653),
+           var am = Qm(118),
+             Xm = Qm(451),
+             Om = Qm(1490),
+             nm = Qm(1603),
+             gm = Qm(1210),
+             Ym = Qm(822),
+             cm = Qm(1629),
+             Km = Qm(1189),
+             ym = Qm(1638),
+             em = Qm(1652),
```

#### 1958. `bundles/bloxd.io/main.js` (Changed code · before: `L32000-L32002` → after: `L32011-L32013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32011-L32013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32011-L32013) · [Before (L32000-L32002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32000-L32002)

```diff
-             km = Um(1664),
-             Rm = Um(1669),
-             lm = Um(1673);
+             bm = Qm(1668),
+             Vm = Qm(1670),
+             Dm = Qm(1680);
```

#### 1959. `bundles/bloxd.io/main.js` (Changed code · before: `L32025-L32026` → after: `L32036-L32037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32036-L32037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32036-L32037) · [Before (L32025-L32026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32025-L32026)

```diff
-             const xm = null !== (Um = dm.pathname.split("/").pop()) && void 0 !== Um ? Um : "";
-             return (dm.host === Hm || km.d.test(dm.hostname) ? xm : `${dm.host}/${xm}`).slice(0, sm)
+             const Xm = null !== (Qm = am.pathname.split("/").pop()) && void 0 !== Qm ? Qm : "";
+             return (am.host === xm || bm.c.test(am.hostname) ? Xm : `${am.host}/${Xm}`).slice(0, tm)
```

#### 1960. `bundles/bloxd.io/main.js` (Changed code · before: `L32040` → after: `L32051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32051) · [Before (L32040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32040)

```diff
-                 Hm = (0, lm.e)("long-animation-frame", (Um => {
+                 xm = (0, Dm.d)("long-animation-frame", (Qm => {
```

#### 1961. `bundles/bloxd.io/main.js` (Changed code · before: `L32051-L32052` → after: `L32062-L32063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32062-L32063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32062-L32063) · [Before (L32051-L32052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32051-L32052)

```diff
-                     fn: (0, Rm.i)(Hm.sourceFunctionName).slice(0, sm),
-                     invoker: (0, Rm.j)(Hm.invoker, Hm.invokerType, sm)
+                     fn: (0, Vm.g)(xm.sourceFunctionName).slice(0, tm),
+                     invoker: (0, Vm.h)(xm.invoker, xm.invokerType, tm)
```

#### 1962. `bundles/bloxd.io/main.js` (Changed code · before: `L32058` → after: `L32069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32069) · [Before (L32058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32058)

```diff
-               const mm = (0, lm.e)("element", (mm => {
+               const mm = (0, Dm.d)("element", (mm => {
```

#### 1963. `bundles/bloxd.io/main.js` (Changed code · before: `L32060` → after: `L32071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32071) · [Before (L32060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32060)

```diff
-                 Hm.identifier === bm.c && null === qm && (qm = Math.round(Hm.renderTime || Hm.loadTime))
+                 xm.identifier === em.e && null === om && (om = Math.round(xm.renderTime || xm.loadTime))
```

#### 1964. `bundles/bloxd.io/main.js` (Changed code · before: `L32074-L32075` → after: `L32085-L32086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32085-L32086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32085-L32086) · [Before (L32074-L32075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32074-L32075)

```diff
-               const Hm = mm + (0, am.e)(),
-                 Um = (0, bm.e)(),
+               const xm = mm + (0, Fm.c)(),
+                 Qm = (0, em.h)(),
```

#### 1965. `bundles/bloxd.io/main.js` (Changed code · before: `L32094` → after: `L32105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32105) · [Before (L32094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32094)

```diff
-                     dm.set(Bm.source, (null !== (xm = dm.get(Bm.source)) && void 0 !== xm ? xm : 0) + Bm.duration)
+                     am.set(gm.source, (null !== (Xm = am.get(gm.source)) && void 0 !== Xm ? Xm : 0) + gm.duration)
```

#### 1966. `bundles/bloxd.io/main.js` (Changed code · before: `L32098` → after: `L32109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32109) · [Before (L32098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32098)

```diff
-                       return `${Hm}=${Math.round(Um)}`
+                       return `${xm}=${Math.round(Qm)}`
```

#### 1967. `bundles/bloxd.io/main.js` (Changed code · before: `L32121` → after: `L32132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32132) · [Before (L32121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32121)

```diff
-             return !(0, dm.l)()
+             return !(0, am.i)()
```

#### 1968. `bundles/bloxd.io/main.js` (Changed code · before: `L32126` → after: `L32137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32137) · [Before (L32126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32126)

```diff
-             return rm() && ((0, dm.f)() || mm() < Jm)
+             return pm() && ((0, am.e)() || mm() < Nm)
```

#### 1969. `bundles/bloxd.io/main.js` (Changed code · before: `L32128-L32129` → after: `L32139-L32140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32139-L32140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32139-L32140) · [Before (L32128-L32129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32128-L32129)

```diff
-           const ym = gm() || rm() && (0, Dm.m)(),
-             Em = null === Dm.n ? 10 : 50,
+           const Mm = lm() || pm() && (0, nm.g)(),
+             im = null === nm.h ? 10 : 50,
```

#### 1970. `bundles/bloxd.io/main.js` (Changed code · before: `L32144` → after: `L32155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32155) · [Before (L32144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32144)

```diff
-             const Um = null !== (Hm = mm.toLowerCase().split("/")[1]) && void 0 !== Hm ? Hm : "";
+             const Qm = null !== (xm = mm.toLowerCase().split("/")[1]) && void 0 !== xm ? xm : "";
```

#### 1971. `bundles/bloxd.io/main.js` (Changed code · before: `L32162` → after: `L32173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32173) · [Before (L32162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32162)

```diff
-                   filename: `app:///wasm/${dm[1]}`,
+                   filename: `app:///wasm/${am[1]}`,
```

#### 1972. `bundles/bloxd.io/main.js` (Changed code · before: `L32168` → after: `L32179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32179) · [Before (L32168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32168)

```diff
-                   filename: `app:///${mm.filename.slice(Hm.length).split(/[?#]/)[0]}`
+                   filename: `app:///${mm.filename.slice(xm.length).split(/[?#]/)[0]}`
```

#### 1973. `bundles/bloxd.io/main.js` (Changed code · before: `L32193-L32194` → after: `L32204-L32205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32204-L32205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32204-L32205) · [Before (L32193-L32194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32193-L32194)

```diff
-                 const mm = (null !== (Hm = null === dm || void 0 === dm ? void 0 : dm.frames) && void 0 !== Hm ? Hm : []).find((mm => Tm.test(mm.filename)));
-                 if (mm && (0, Lm.s)(mm.filename)) return null
+                 const mm = (null !== (xm = null === am || void 0 === am ? void 0 : am.frames) && void 0 !== xm ? xm : []).find((mm => Im.test(mm.filename)));
+                 if (mm && (0, cm.m)(mm.filename)) return null
```

#### 1974. `bundles/bloxd.io/main.js` (Changed code · before: `L32216-L32218` → after: `L32227-L32229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32227-L32229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32227-L32229) · [Before (L32216-L32218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32216-L32218)

```diff
-               dm && (Um.longest_script_source_url = (0, Rm.o)(dm));
-               xm && (Um.longest_script_invoker = (0, Rm.j)(xm, Am));
-               Dm && (Um.longest_script_source_function_name = (0, Rm.i)(Dm));
+               am && (Qm.longest_script_source_url = (0, Vm.r)(am));
+               Xm && (Qm.longest_script_invoker = (0, Vm.h)(Xm, Om));
+               nm && (Qm.longest_script_source_function_name = (0, Vm.g)(nm));
```

#### 1975. `bundles/bloxd.io/main.js` (Changed code · before: `L32220-L32221` → after: `L32231-L32232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32231-L32232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32231-L32232) · [Before (L32220-L32221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32220-L32221)

```diff
-               "number" === typeof Bm && Object.assign(Um, (0, km.f)(Bm, Um), om(Bm, Um));
-               "web-vitals" === Hm.type && Object.assign(Um, (0, hm.h)(Hm.values, Um));
+               "number" === typeof gm && Object.assign(Qm, (0, bm.d)(gm, Qm), hm(gm, Qm));
+               "web-vitals" === xm.type && Object.assign(Qm, (0, ym.f)(xm.values, Qm));
```

#### 1976. `bundles/bloxd.io/main.js` (Changed code · before: `L32223` → after: `L32234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32234) · [Before (L32223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32223)

```diff
-               const Lm = (0, Fm.t)(),
+               const cm = (0, Km.s)(),
```

#### 1977. `bundles/bloxd.io/main.js` (Changed code · before: `L32258-L32259` → after: `L32269-L32270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32269-L32270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32269-L32270) · [Before (L32258-L32259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32258-L32259)

```diff
-             return wm ??= Um.e(41).then((() => Um(11172))).then((mm => mm.initializeFaro({
-               url: (0, Pm.isThroughDiscordProxy)() ? `https://${Am.b.discordDomain}/jotunn/r` : zm,
+             return Cm ??= Qm.e(41).then((() => Qm(11177))).then((mm => mm.initializeFaro({
+               url: (0, Ym.isThroughDiscordProxy)() ? `https://${Om.b.discordDomain}/jotunn/r` : Um,
```

#### 1978. `bundles/bloxd.io/main.js` (Changed code · before: `L32262-L32264` → after: `L32273-L32275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32273-L32275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32273-L32275) · [Before (L32262-L32264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32262-L32264)

```diff
-                 version: String(xm.d),
-                 release: String(xm.d),
-                 environment: (0, dm.f)() ? "preprod" : "prod"
+                 version: String(Xm.c),
+                 release: String(Xm.c),
+                 environment: (0, am.e)() ? "preprod" : "prod"
```

#### 1979. `bundles/bloxd.io/main.js` (Changed code · before: `L32308` → after: `L32319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32319) · [Before (L32308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32308)

```diff
-                   Am = null !== (Hm = (0, Fm.t)()) && void 0 !== Hm ? Hm : null === xm || void 0 === xm ? void 0 : xm.id;
+                   Om = null !== (xm = (0, Km.s)()) && void 0 !== xm ? xm : null === Xm || void 0 === Xm ? void 0 : Xm.id;
```

#### 1980. `bundles/bloxd.io/main.js` (Changed code · before: `L32333` → after: `L32344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32344) · [Before (L32333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32333)

```diff
-             ym && ((0, km.h)(), Zm(), (0, hm.j)(), kH((() => {}), "Failed to start web vitals logging"))
+             Mm && ((0, bm.j)(), sm(), (0, ym.g)(), Fx((() => {}), "Failed to start web vitals logging"))
```

#### 1981. `bundles/bloxd.io/main.js` (Changed code · before: `L32372` → after: `L32383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32383) · [Before (L32372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32372)

```diff
-                   ...(0, Bm.d)(),
+                   ...(0, gm.b)(),
```

#### 1982. `bundles/bloxd.io/main.js` (Changed code · before: `L32378-L32380` → after: `L32389-L32391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32389-L32391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32389-L32391) · [Before (L32378-L32380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32378-L32380)

```diff
-                 xm = `${dm.name}: ${dm.message}`;
-               if ((0, Lm.l)(xm)) return;
-               const Am = `${xm}|${JSON.stringify(Um)}`,
+                 Xm = `${am.name}: ${am.message}`;
+               if ((0, cm.g)(Xm)) return;
+               const Om = `${Xm}|${JSON.stringify(Qm)}`,
```

#### 1983. `bundles/bloxd.io/main.js` (Changed code · before: `L32397` → after: `L32408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32408) · [Before (L32397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32397)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , , , , , , , (mm, xm, Qm) => {
```

#### 1984. `bundles/bloxd.io/main.js` (Changed code · before: `L32401` → after: `L32414-L32415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32414-L32415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32414-L32415) · [Before (L32401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32401)

```diff
-             k: () => lm,
+             h: () => ym,
+             l: () => Km,
```

#### 1985. `bundles/bloxd.io/main.js` (Changed code · before: `L32403-L32407` → after: `L32417-L32418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32417-L32418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32417-L32418) · [Before (L32403-L32407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32403-L32407)

```diff
-             n: () => hm,
-             o: () => Fm,
-             s: () => Rm,
-             v: () => km,
-             y: () => am
+             p: () => bm,
+             r: () => Fm
```

#### 1986. `bundles/bloxd.io/main.js` (Changed code · before: `L32409-L32412` → after: `L32420-L32423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32420-L32423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32420-L32423) · [Before (L32409-L32412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32409-L32412)

```diff
-           var dm, xm = Um(1623),
-             Am = Um(1631),
-             Dm = Um(906),
-             Bm = Um(1616);
+           var am, Xm = Qm(1617),
+             Om = Qm(1625),
+             nm = Qm(896),
+             gm = Qm(1610);
```

#### 1987. `bundles/bloxd.io/main.js` (Changed code · before: `L32429` → after: `L32440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32440) · [Before (L32429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32429)

```diff
-             return null === Pm || Hm >= Pm.expMs || null !== Dm && "string" !== typeof Dm || null !== Bm && !Am.c.includes(Bm) ? null : {
+             return null === Ym || xm >= Ym.expMs || null !== nm && "string" !== typeof nm || null !== gm && !Om.d.includes(gm) ? null : {
```

#### 1988. `bundles/bloxd.io/main.js` (Changed code · before: `L32435-L32436` → after: `L32446-L32447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32446-L32447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32446-L32447) · [Before (L32435-L32436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32435-L32436)

```diff
-           const Fm = Lm((0, Bm.o)((0, Bm.i)(), Pm), Date.now()),
-             hm = null !== (dm = null === Fm || void 0 === Fm ? void 0 : Fm.claim) && void 0 !== dm ? dm : null,
+           const Km = cm((0, gm.o)((0, gm.k)(), Ym), Date.now()),
+             ym = null !== (am = null === Km || void 0 === Km ? void 0 : Km.claim) && void 0 !== am ? am : null,
```

#### 1989. `bundles/bloxd.io/main.js` (Changed code · before: `L32440` → after: `L32451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32451) · [Before (L32440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32440)

```diff
-             const Hm = (0, Bm.i)();
+             const xm = (0, gm.k)();
```

#### 1990. `bundles/bloxd.io/main.js` (Changed code · before: `L32449` → after: `L32460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32460) · [Before (L32449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32449)

```diff
-             return Lm((0, Bm.o)((0, Bm.i)(), Pm), Date.now())
+             return cm((0, gm.o)((0, gm.k)(), Ym), Date.now())
```

#### 1991. `bundles/bloxd.io/main.js` (Changed code · before: `L32469` → after: `L32480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32480) · [Before (L32469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32469)

```diff
-             return null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.arm.clientOptions[mm]) && void 0 !== Hm ? Hm : null
+             return null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.arm.clientOptions[mm]) && void 0 !== xm ? xm : null
```

#### 1992. `bundles/bloxd.io/main.js` (Changed code · before: `L32479` → after: `L32490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32490) · [Before (L32479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32479)

```diff
-               abTestName: Dm.sc.diagRule,
+               abTestName: nm.xc.diagRule,
```

#### 1993. `bundles/bloxd.io/main.js` (Changed code · before: `L32482` → after: `L32493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32493) · [Before (L32482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32482)

```diff
-               abTestName: Dm.sc.diagArm,
+               abTestName: nm.xc.diagArm,
```

#### 1994. `bundles/bloxd.io/main.js` (Changed code · before: `L32485` → after: `L32496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32496) · [Before (L32485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32485)

```diff
-               abTestName: Dm.sc.diagClaim,
+               abTestName: nm.xc.diagClaim,
```

#### 1995. `bundles/bloxd.io/main.js` (Changed code · before: `L32489` → after: `L32500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32500) · [Before (L32489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32489)

```diff
-         }, , , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 1996. `bundles/bloxd.io/main.js` (Changed code · before: `L32491-L32495` → after: `L32502-L32505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32502-L32505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32502-L32505) · [Before (L32491-L32495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32491-L32495)

```diff
-             A: () => Lm,
-             b: () => Pm,
-             e: () => bm,
-             g: () => Am,
-             i: () => Bm,
+             d: () => Ym,
+             f: () => em,
+             j: () => Om,
+             k: () => gm,
```

#### 1997. `bundles/bloxd.io/main.js` (Changed code · before: `L32499` → after: `L32510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32510) · [Before (L32499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32499)

```diff
-             w: () => Fm
+             u: () => cm
```

#### 1998. `bundles/bloxd.io/main.js` (Changed code · before: `L32501` → after: `L32512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32512) · [Before (L32501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32501)

```diff
-           var dm = Um(478);
+           var am = Qm(451);
```

#### 1999. `bundles/bloxd.io/main.js` (Changed code · before: `L32506-L32507` → after: `L32517-L32518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32517-L32518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32517-L32518) · [Before (L32506-L32507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32506-L32507)

```diff
-             const [Am, Pm] = null !== (Hm = null === (Um = Dm(xm, mm)) || void 0 === Um ? void 0 : Um.split(":")) && void 0 !== Hm ? Hm : [];
-             return Am === String(dm.d) && void 0 !== Pm ? Pm : null
+             const [Om, Ym] = null !== (xm = null === (Qm = nm(Xm, mm)) || void 0 === Qm ? void 0 : Qm.split(":")) && void 0 !== xm ? xm : [];
+             return Om === String(am.c) && void 0 !== Ym ? Ym : null
```

#### 2000. `bundles/bloxd.io/main.js` (Changed code · before: `L32513` → after: `L32524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32524) · [Before (L32513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32513)

```diff
-               null === Um || void 0 === Um || Um.setItem(mm, `${String(dm.d)}:${Hm}`)
+               null === Qm || void 0 === Qm || Qm.setItem(mm, `${String(am.c)}:${xm}`)
```

#### 2001. `bundles/bloxd.io/main.js` (Changed code · before: `L32520` → after: `L32531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32531) · [Before (L32520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32520)

```diff
-               return null !== (Um = null === mm || void 0 === mm ? void 0 : mm.getItem(Hm)) && void 0 !== Um ? Um : null
+               return null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.getItem(xm)) && void 0 !== Qm ? Qm : null
```

#### 2002. `bundles/bloxd.io/main.js` (Changed code · before: `L32545` → after: `L32556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32556) · [Before (L32545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32545)

```diff
-             const Am = Number(null !== (xm = Dm(mm, Hm)) && void 0 !== xm ? xm : NaN);
+             const Om = Number(null !== (Xm = nm(mm, xm)) && void 0 !== Xm ? Xm : NaN);
```

#### 2003. `bundles/bloxd.io/main.js` (Changed code · before: `L32566-L32567` → after: `L32577-L32578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32577-L32578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32577-L32578) · [Before (L32566-L32567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32566-L32567)

```diff
-           var dm = Um(891),
-             xm = Um(1060);
+           var am = Qm(882),
+             Xm = Qm(1059);
```

#### 2004. `bundles/bloxd.io/main.js` (Changed code · before: `L32569-L32570` → after: `L32580-L32581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32580-L32581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32580-L32581) · [Before (L32569-L32570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32569-L32570)

```diff
-           (0, xm.o)(dm.k);
-           var Dm = Um(1626);
+           (0, Xm.i)(am.n);
+           var nm = Qm(1620);
```

#### 2005. `bundles/bloxd.io/main.js` (Changed code · before: `L32575` → after: `L32586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32586) · [Before (L32575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32575)

```diff
-             const Hm = Object.keys(Dm.g);
+             const xm = Object.keys(nm.e);
```

#### 2006. `bundles/bloxd.io/main.js` (Changed code · before: `L32579` → after: `L32590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32590) · [Before (L32579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32579)

```diff
-               const Hm = mm.oneOf(dm, Dm.g[dm].values);
+               const xm = mm.oneOf(am, nm.e[am].values);
```

#### 2007. `bundles/bloxd.io/main.js` (Changed code · before: `L32588` → after: `L32599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32599) · [Before (L32588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32588)

```diff
-               armId: null !== Hm && void 0 !== Hm ? Hm : mm.string("armId", Pm),
+               armId: null !== xm && void 0 !== xm ? xm : mm.string("armId", Ym),
```

#### 2008. `bundles/bloxd.io/main.js` (Changed code · before: `L32590` → after: `L32601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32601) · [Before (L32590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32590)

```diff
-               topics: null !== (dm = mm.list("topics", Dm.l, Dm.l.length, 0)) && void 0 !== dm ? dm : [],
+               topics: null !== (am = mm.list("topics", nm.g, nm.g.length, 0)) && void 0 !== am ? am : [],
```

#### 2009. `bundles/bloxd.io/main.js` (Changed code · before: `L32592` → after: `L32603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32603) · [Before (L32592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32592)

```diff
-               renderer: mm.oneOf("renderer", Dm.m),
+               renderer: mm.oneOf("renderer", nm.h),
```

#### 2010. `bundles/bloxd.io/main.js` (Changed code · before: `L32599` → after: `L32610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32610) · [Before (L32599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32599)

```diff
-             if (!(0, xm.h)(mm)) return null;
+             if (!(0, Xm.e)(mm)) return null;
```

#### 2011. `bundles/bloxd.io/main.js` (Changed code · before: `L32601` → after: `L32612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32612) · [Before (L32601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32601)

```diff
-               dm = new xm.d(mm, "", Um);
+               am = new Xm.c(mm, "", Qm);
```

#### 2012. `bundles/bloxd.io/main.js` (Changed code · before: `L32607` → after: `L32618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32618) · [Before (L32607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32607)

```diff
-               perClientLines: dm.whole("perClientLines", 1, Dm.h),
+               perClientLines: am.whole("perClientLines", 1, nm.f),
```

#### 2013. `bundles/bloxd.io/main.js` (Changed code · before: `L32617-L32619` → after: `L32630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32630) · [Before (L32617-L32619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32617-L32619)

```diff
-             h: () => Dm,
-             l: () => dm,
-             m: () => xm
+             h: () => Xm
```

#### 2014. `bundles/bloxd.io/main.js` (Changed code · before: `L32694` → after: `L32705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32705) · [Before (L32694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32694)

```diff
-             c: () => xm,
+             d: () => Xm,
```

#### 2015. `bundles/bloxd.io/main.js` (Changed code · before: `L32703-L32706` → after: `L32715-L32717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32715-L32717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32715-L32717) · [Before (L32703-L32706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32703-L32706)

```diff
-             i: () => Lm,
-             l: () => hm,
-             o: () => Pm,
-             s: () => Dm
+             g: () => ym,
+             j: () => Ym,
+             m: () => nm
```

#### 2016. `bundles/bloxd.io/main.js` (Changed code · before: `L32729` → after: `L32740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32740) · [Before (L32729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32729)

```diff
-         }, , , , (mm, Hm, Um) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 2017. `bundles/bloxd.io/main.js` (Changed code · before: `L32732-L32734` → after: `L32743-L32745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32743-L32745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32743-L32745) · [Before (L32732-L32734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32732-L32734)

```diff
-             h: () => Nm,
-             j: () => Rm,
-             n: () => Im
+             f: () => Pm,
+             g: () => Vm,
+             j: () => um
```

#### 2018. `bundles/bloxd.io/main.js` (Changed code · before: `L32736` → after: `L32747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32747) · [Before (L32736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32736)

```diff
-           var dm = Um(1644);
+           var am = Qm(1643);
```

#### 2019. `bundles/bloxd.io/main.js` (Changed code · before: `L32746` → after: `L32757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32757) · [Before (L32746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32746)

```diff
-             return Um ? `[${Hm}=${Um}]` : ""
+             return Qm ? `[${xm}=${Qm}]` : ""
```

#### 2020. `bundles/bloxd.io/main.js` (Changed code · before: `L32753` → after: `L32764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32764) · [Before (L32753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32753)

```diff
-               const mm = Fm(Um, "data-testid") + Fm(Um, dm.d),
+               const mm = Km(Qm, "data-testid") + Km(Qm, am.b),
```

#### 2021. `bundles/bloxd.io/main.js` (Changed code · before: `L32755` → after: `L32766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32766) · [Before (L32755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32755)

```diff
-                 Dm = Um.id ? `#${Um.id}${mm}${xm}` : `${[Um.localName,...Array.from(Um.classList).sort()].join(".")}${mm}${xm}`;
+                 nm = Qm.id ? `#${Qm.id}${mm}${Xm}` : `${[Qm.localName,...Array.from(Qm.classList).sort()].join(".")}${mm}${Xm}`;
```

#### 2022. `bundles/bloxd.io/main.js` (Changed code · before: `L32757` → after: `L32768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32768) · [Before (L32757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32757)

```diff
-               if (Hm = Hm ? `${Dm}>${Hm}` : Dm, Um.id || mm) break;
+               if (xm = xm ? `${nm}>${xm}` : nm, Qm.id || mm) break;
```

#### 2023. `bundles/bloxd.io/main.js` (Changed code · before: `L32783` → after: `L32794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32794) · [Before (L32783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32783)

```diff
-               return void 0 !== Um || "pointerup" === Hm ? Um : bm((mm => void 0 !== mm.atMs.pointerup && void 0 === mm.atMs.click))
+               return void 0 !== Qm || "pointerup" === xm ? Qm : em((mm => void 0 !== mm.atMs.pointerup && void 0 === mm.atMs.click))
```

#### 2024. `bundles/bloxd.io/main.js` (Changed code · before: `L32811` → after: `L32822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32822) · [Before (L32811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32811)

```diff
-             const Um = Hm.reduce(((mm, Hm) => void 0 === mm || Hm.offMs <= mm.offMs ? Hm : mm), void 0);
+             const Qm = xm.reduce(((mm, xm) => void 0 === mm || xm.offMs <= mm.offMs ? xm : mm), void 0);
```

#### 2025. `bundles/bloxd.io/main.js` (Changed code · before: `L32845` → after: `L32856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32856) · [Before (L32845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32845)

```diff
-             d: () => dm
+             b: () => am
```

#### 2026. `bundles/bloxd.io/main.js` (Changed code · before: `L32852-L32853` → after: `L32862-L32864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32862-L32864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32862-L32864) · [Before (L32852-L32853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32852-L32853)

```diff
-             g: () => Pm,
-             i: () => Bm
+             h: () => cm,
+             j: () => Ym,
+             m: () => gm
```

#### 2027. `bundles/bloxd.io/main.js` (Changed code · before: `L32878` → after: `L32889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32889) · [Before (L32878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32878)

```diff
-         }, , , , , , , , (mm, Hm, Um) => {
+         }, , , , , , , , , (mm, xm, Qm) => {
```

#### 2028. `bundles/bloxd.io/main.js` (Changed code · before: `L32884` → after: `L32895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32895) · [Before (L32884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32884)

```diff
-             e: () => dm
+             c: () => am
```

#### 2029. `bundles/bloxd.io/main.js` (Changed code · before: `L32886` → after: `L32897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32897) · [Before (L32886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32886)

```diff
-         }, , , (mm, Hm, Um) => {
+         }, , , , , , , (mm, xm, Qm) => {
```

#### 2030. `bundles/bloxd.io/main.js` (Changed code · before: `L32891` → after: `L32902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32902) · [Before (L32891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32891)

```diff
-             h: () => lm
+             j: () => Dm
```

#### 2031. `bundles/bloxd.io/main.js` (Changed code · before: `L32893` → after: `L32904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32904) · [Before (L32893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32893)

```diff
-           var dm = Um(1635),
+           var am = Qm(1629),
```

#### 2032. `bundles/bloxd.io/main.js` (Changed code · before: `L32910` → after: `L32921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32921) · [Before (L32910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32910)

```diff
-             const Lm = `.${xm}`,
+             const cm = `.${Xm}`,
```

#### 2033. `bundles/bloxd.io/main.js` (Changed code · before: `L32912` → after: `L32923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32923) · [Before (L32912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32912)

```diff
-             return Am.some(Fm) || dm.f.some((mm => Um.pathname.includes(mm))) ? "ad" : Dm.some(Fm) ? "portal" : Bm.some(Fm) ? "analytics" : "other"
+             return Om.some(Km) || am.e.some((mm => Qm.pathname.includes(mm))) ? "ad" : nm.some(Km) ? "portal" : gm.some(Km) ? "analytics" : "other"
```

#### 2034. `bundles/bloxd.io/main.js` (Changed code · before: `L32923-L32924` → after: `L32934-L32935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32934-L32935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32934-L32935) · [Before (L32923-L32924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32923-L32924)

```diff
-             const xm = null !== (Um = mm.split(">").pop()) && void 0 !== Um ? Um : "",
-               Am = xm.startsWith("#") ? "" : null !== (dm = xm.split(".")[0]) && void 0 !== dm ? dm : "";
+             const Xm = null !== (Qm = mm.split(">").pop()) && void 0 !== Qm ? Qm : "",
+               Om = Xm.startsWith("#") ? "" : null !== (am = Xm.split(".")[0]) && void 0 !== am ? am : "";
```

#### 2035. `bundles/bloxd.io/main.js` (Changed code · before: `L32976` → after: `L32987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R32987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L32987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L32987) · [Before (L32976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32976)

```diff
-               }(Um, mm + (0, xm.e)(), location.hostname, dm, {
+               }(Qm, mm + (0, Xm.c)(), location.hostname, am, {
```

#### 2036. `bundles/bloxd.io/main.js` (Changed code · before: `L32989` → after: `L33000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L33000) · [Before (L32989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32989)

```diff
-         }, , , , , (mm, Hm, Um) => {
+         }, , (mm, xm, Qm) => {
```

#### 2037. `bundles/bloxd.io/main.js` (Changed code · before: `L32993-L32997` → after: `L33004-L33008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33004-L33008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L33004-L33008) · [Before (L32993-L32997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32993-L32997)

```diff
-             i: () => Fm,
-             j: () => Lm,
-             m: () => Bm,
-             n: () => Dm,
-             o: () => Pm
+             g: () => Km,
+             h: () => cm,
+             l: () => gm,
+             p: () => nm,
+             r: () => Ym
```

#### 2038. `bundles/bloxd.io/main.js` (Changed code · before: `L32999` → after: `L33010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L33010) · [Before (L32999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L32999)

```diff
-           var dm = Um(1671);
+           var am = Qm(1672);
```

#### 2039. `bundles/bloxd.io/main.js` (Changed code · before: `L33025` → after: `L33036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L33036) · [Before (L33025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L33025)

```diff
-             return "data:" === Hm.protocol ? "data:" : "blob:" === Hm.protocol ? `blob:${Hm.origin}` : `${Hm.protocol}//${Hm.host}${Hm.pathname}`.slice(0, Um)
+             return "data:" === xm.protocol ? "data:" : "blob:" === xm.protocol ? `blob:${xm.origin}` : `${xm.protocol}//${xm.host}${xm.pathname}`.slice(0, Qm)
```

#### 2040. `bundles/bloxd.io/main.js` (Changed code · before: `L33030` → after: `L33041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L33041) · [Before (L33030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L33030)

```diff
-             return "classic-script" === Hm || "module-script" === Hm ? Pm(mm, Um) : mm.replace(/(\[src=)(.*)(\][^\]]*)$/, ((mm, Hm, Um, dm) => `${Hm}${function(mm){let Hm;try{Hm=new URL(mm)}catch{return""}return""===Hm.host?"":`
+             return "classic-script" === xm || "module-script" === xm ? Ym(mm, Qm) : mm.replace(/(\[src=)(.*)(\][^\]]*)$/, ((mm, xm, Qm, am) => `${xm}${function(mm){let xm;try{xm=new URL(mm)}catch{return""}return""===xm.host?"":`
```

#### 2041. `bundles/bloxd.io/main.js` (Changed code · before: `L33033` → after: `L33044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R33044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L33044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/main.js#L33044) · [Before (L33033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/main.js#L33033)

```diff
-                   } //${Hm.host}`}(Um)}${dm}`)).slice(0,Um)}function Fm(mm){return mm.slice(0,Am)}class hm{constructor(mm,Hm){this.client=mm,this.send=Hm,this.worst=null,this.worstPresses=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowWorstPresses=null,t … [truncated]
+                   } //${xm.host}`}(Qm)}${am}`)).slice(0,Qm)}function Km(mm){return mm.slice(0,Om)}class ym{constructor(mm,xm){this.client=mm,this.send=xm,this.worst=null,this.worstPresses=null,this.longFrameCount=0,this.sent=!0,this.windowWorst=null,this.windowWorstPresses=null,t … [truncated]
```
