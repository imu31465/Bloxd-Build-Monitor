# Changed — Bundle Modifications Report (Part 027 / 171)

- **Updated at**: `2026-12-01T05:29 JST`
- **Part**: `27 / 171` (**395** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 026](part-026.md) · [Part 028 →](part-028.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (u1vbvt.471173eb → qj933q.ae719458 · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (3110 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 2307. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23140-L23145` → after: `L23140-L23145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23140-L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23140-L23145) · [Before (L23140-L23145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23140-L23145)

```diff
- const OF = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
-   VF = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
-   HF = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
-   WF = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
-   mF = /\b[xyz]\s*[:=]?\s*-?$/i,
-   fF = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
+ const Vm = /\b(?:all[- ]time|ever|total|in total|since logging|altogether|so far)\b/i,
+   Em = /\b(?:(?:this|a|per|past|last|that|each|every)\s+(?:week|7 days)|weekly)\b/i,
+   zm = /\b(?:(?:this|per|past|last|each|every)\s+(?:day|month|\d+\s+days?)|today|yesterday|daily|monthly)\b/i,
+   Ym = /^\s*(?:seconds?|secs?|s\b|minutes?|mins?|hours?|days?|blocks?|coins?|gold|hp|damage|times|x\b|y\b|z\b)/i,
+   gm = /\b[xyz]\s*[:=]?\s*-?$/i,
+   bm = /^\s+(?:of\s+(?:your|the|all|these|those|my)\s+)?(?:[A-Za-z_]+\s+)?(?:players?|people|kids|deaths?|kills?)\b/i;
```

#### 2308. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23147-L23150` → after: `L23147-L23150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23147-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23147-L23150) · [Before (L23147-L23150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23147-L23150)

```diff
- function GF(CC, DC, lC) {
-   var oC;
-   const aC = fF.exec(CC.slice(DC)),
-     PC = DC + (null !== (oC = null === aC || void 0 === aC ? void 0 : aC[0].length) && void 0 !== oC ? oC : 0);
+ function Wm(ss, Qs, fs) {
+   var Ts;
+   const ws = bm.exec(ss.slice(Qs)),
+     Ds = Qs + (null !== (Ts = null === ws || void 0 === ws ? void 0 : ws[0].length) && void 0 !== Ts ? Ts : 0);
```

#### 2309. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23152-L23154` → after: `L23152-L23154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23152-L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23152-L23154) · [Before (L23152-L23154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23152-L23154)

```diff
-     start: PC,
-     end: PC,
-     text: ")" === CC[PC] ? `, ${lC}` : ` (${lC})`,
+     start: Ds,
+     end: Ds,
+     text: ")" === ss[Ds] ? `, ${fs}` : ` (${fs})`,
```

#### 2310. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23158-L23159` → after: `L23158-L23159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23158-L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23158-L23159) · [Before (L23158-L23159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23158-L23159)

```diff
- const gF = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
-   zF = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
+ const Xm = /(?:->|\u2192|=>|\bto|\bfrom|\bby|\babout|\baround|\broughly|\bnearly|\balmost|\bover|\bunder|~)[\s*_]*$/i,
+   Rm = /^[\s*_]*(?:->|\u2192|=>|more\b|extra\b|fewer\b|additional\b|less\b)/i;
```

#### 2311. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23161-L23162` → after: `L23161-L23162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23161-L23162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23161-L23162) · [Before (L23161-L23162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23161-L23162)

```diff
- function YF(CC, DC) {
-   return DC ? String(CC) : CC.toLocaleString("en-US")
+ function Pm(ss, Qs) {
+   return Qs ? String(ss) : ss.toLocaleString("en-US")
```

#### 2312. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23164` → after: `L23164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23164) · [Before (L23164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23164)

```diff
- const NF = {
+ const om = {
```

#### 2313. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23174-L23178` → after: `L23174-L23178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23174-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23174-L23178) · [Before (L23174-L23178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23174-L23178)

```diff
-   pF = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
-   CJ = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
-   DJ = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
- const lJ = [function(CC, DC) {
-   return gU(CC, DC.goodStages).flatMap((lC => {
+   Sm = /\b(return|returns|returned|returning|come back|comes back|came back|coming back)(?:\s+to\s+play)?\s+((?:about|around|nearly)\s+)?$/i,
+   si = /^(\s+)(?:returns|return visits|comebacks)(?=\s+(?:per|a|each|for each)\s+(?:player|person)\b)/i,
+   Qi = /^(\s+more\s+)(?:players|people)\s+(?:come back|return)\b/i;
+ const fi = [function(ss, Qs) {
+   return Rt(ss, Qs.goodStages).flatMap((fs => {
```

#### 2314. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23180-L23188` → after: `L23180-L23188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23180-L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23180-L23188) · [Before (L23180-L23188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23180-L23188)

```diff
-       start: oC,
-       end: aC
-     } = lC;
-     const PC = CC.slice(oC, aC),
-       AC = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(PC);
-     if (null !== AC) return [{
-       start: oC,
-       end: oC + AC[0].length,
-       text: qF("some", PC),
+       start: Ts,
+       end: ws
+     } = fs;
+     const Ds = ss.slice(Ts, ws),
+       Ks = /^(?:many|a\s+lot\s+of|lots\s+of)\b/i.exec(Ds);
+     if (null !== Ks) return [{
+       start: Ts,
+       end: Ts + Ks[0].length,
+       text: xm("some", Ds),
```

#### 2315. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23191-L23199` → after: `L23191-L23199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23191-L23199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23191-L23199) · [Before (L23191-L23199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23191-L23199)

```diff
-     const KC = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(PC);
-     if (null === KC) return [];
-     const LC = KC[2],
-       vC = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(CC.slice(aC));
-     if (null !== vC && "sessions" === UF(ZF(DC.facts, vC[1])) && function(CC, DC, lC, oC, aC) {
-         const PC = CC.slice(lC),
-           AC = XF.find((CC => {
-             let [DC] = CC;
-             return DC.test(PC)
+     const ls = /^(?:the\s+)?(?:most|majority)(\s+of)?(.*)$/is.exec(Ds);
+     if (null === ls) return [];
+     const Fs = ls[2],
+       vs = /^\s*\(\s*(\d+(?:\.\d+)?)%\s*\)/.exec(ss.slice(ws));
+     if (null !== vs && "sessions" === tm(dm(Qs.facts, vs[1])) && function(ss, Qs, fs, Ts, ws) {
+         const Ds = ss.slice(fs),
+           Ks = em.find((ss => {
+             let [Qs] = ss;
+             return Qs.test(Ds)
```

#### 2316. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23201-L23212` → after: `L23201-L23212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23201-L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23201-L23212) · [Before (L23201-L23212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23201-L23212)

```diff
-           KC = /[,;:](?=\s)|[.!?](?!\d)/.exec(PC),
-           LC = PC.slice(0, null === KC ? PC.length : KC.index),
-           vC = uF.test(LC) || aC.facts.stepNames.some((CC => BF(LC, CC))),
-           bC = ZF(aC.facts, oC).map((CC => "sessions" === CC.noun ? CC.side : null));
-         if (void 0 === AC || vC || !bC.every((CC => null === CC || CC === AC[2]))) return !1;
-         const cC = `${CC.slice(0,DC)}${oC}% of players${CC.slice(lC)}`,
-           hC = tF(cC, aC).find((CC => CC.start === DC));
-         return void 0 !== hC && FF(cC, hC, aC, !1).length > 0
-       }(CC, oC, aC + vC[0].length, vC[1], DC)) return [{
-       start: oC,
-       end: aC + vC[0].length,
-       text: `${vC[1]}% of players`,
+           ls = /[,;:](?=\s)|[.!?](?!\d)/.exec(Ds),
+           Fs = Ds.slice(0, null === ls ? Ds.length : ls.index),
+           vs = Cm.test(Fs) || ws.facts.stepNames.some((ss => Zm(Fs, ss))),
+           Us = dm(ws.facts, Ts).map((ss => "sessions" === ss.noun ? ss.side : null));
+         if (void 0 === Ks || vs || !Us.every((ss => null === ss || ss === Ks[2]))) return !1;
+         const Hs = `${ss.slice(0,Qs)}${Ts}% of players${ss.slice(fs)}`,
+           as = qm(Hs, ws).find((ss => ss.start === Qs));
+         return void 0 !== as && mm(Hs, as, ws, !1).length > 0
+       }(ss, Ts, ws + vs[0].length, vs[1], Qs)) return [{
+       start: Ts,
+       end: ws + vs[0].length,
+       text: `${vs[1]}% of players`,
```

#### 2317. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23215-L23219` → after: `L23215-L23219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23215-L23219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23215-L23219) · [Before (L23215-L23219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23215-L23219)

```diff
-     const bC = (0, VP.e)(function(CC, DC) {
-         return CC.slice(...(0, OP.Q)(CC, DC))
-       }(CC, oC), cF, VP.r).map((CC => Number(CC[1]))),
-       cC = null === vC ? Math.max(...bC) : Number(vC[1]),
-       hC = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(LC);
+     const Us = (0, gD.f)(function(ss, Qs) {
+         return ss.slice(...(0, YD.Q)(ss, Qs))
+       }(ss, Ts), Hm, gD.q).map((ss => Number(ss[1]))),
+       Hs = null === vs ? Math.max(...Us) : Number(vs[1]),
+       as = /^\s+(?:your|the|all|these|those|my|them)\b/i.test(Fs);
```

#### 2318. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23221-L23223` → after: `L23221-L23223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23221-L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23221-L23223) · [Before (L23221-L23223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23221-L23223)

```diff
-       start: oC,
-       end: aC,
-       text: qF((cC >= 45 ? "nearly half of" : cC >= 30 ? hC ? "many of" : "many" : hC ? "some of" : "some") + LC, PC),
+       start: Ts,
+       end: ws,
+       text: xm((Hs >= 45 ? "nearly half of" : Hs >= 30 ? as ? "many of" : "many" : as ? "some of" : "some") + Fs, Ds),
```

#### 2319. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23227-L23234` → after: `L23227-L23234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23227-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23227-L23234) · [Before (L23227-L23234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23227-L23234)

```diff
- }, function(CC, DC) {
-   const lC = [...DC.facts.shares].flatMap((CC => {
-     let [DC, lC] = CC;
-     return lC.flatMap((CC => {
-       if ("players" !== CC.noun || null === CC.step) return [];
-       const lC = [CC.step.from, CC.step.to].flatMap((CC => {
-         const DC = null === CC || void 0 === CC ? void 0 : CC.split(": ")[1];
-         return null === CC ? [] : void 0 !== DC && /^[a-z_]{4,}$/i.test(DC) ? [CC, DC] : [CC]
+ }, function(ss, Qs) {
+   const fs = [...Qs.facts.shares].flatMap((ss => {
+     let [Qs, fs] = ss;
+     return fs.flatMap((ss => {
+       if ("players" !== ss.noun || null === ss.step) return [];
+       const fs = [ss.step.from, ss.step.to].flatMap((ss => {
+         const Qs = null === ss || void 0 === ss ? void 0 : ss.split(": ")[1];
+         return null === ss ? [] : void 0 !== Qs && /^[a-z_]{4,}$/i.test(Qs) ? [ss, Qs] : [ss]
```

#### 2320. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23237-L23238` → after: `L23237-L23238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23237-L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23237-L23238) · [Before (L23237-L23238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23237-L23238)

```diff
-         value: DC,
-         names: lC
+         value: Qs,
+         names: fs
```

#### 2321. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23240-L23241` → after: `L23240-L23241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23240-L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23240-L23241) · [Before (L23240-L23241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23240-L23241)

```diff
-         value: 100 - DC,
-         names: lC
+         value: 100 - Qs,
+         names: fs
```

#### 2322. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23245-L23246` → after: `L23245-L23246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23245-L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23245-L23246) · [Before (L23245-L23246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23245-L23246)

```diff
-   return Bq(CC, DC.facts.timeMarks, lC, BF).map((CC => ({
-     ...CC,
+   return Zx(ss, Qs.facts.timeMarks, fs, Zm).map((ss => ({
+     ...ss,
```

#### 2323. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23249-L23253` → after: `L23249-L23253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23249-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23249-L23253) · [Before (L23249-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23249-L23253)

```diff
- }, function(CC, DC) {
-   return [...tF(CC, DC).flatMap((lC => FF(CC, lC, DC, !1))), ...tF(CC, DC, !0).flatMap((lC => FF(CC, lC, DC, !0)))]
- }, function(CC, DC) {
-   return tF(CC, DC).flatMap((lC => {
-     var oC;
+ }, function(ss, Qs) {
+   return [...qm(ss, Qs).flatMap((fs => mm(ss, fs, Qs, !1))), ...qm(ss, Qs, !0).flatMap((fs => mm(ss, fs, Qs, !0)))]
+ }, function(ss, Qs) {
+   return qm(ss, Qs).flatMap((fs => {
+     var Ts;
```

#### 2324. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23255-L23268` → after: `L23255-L23268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23255-L23268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23255-L23268) · [Before (L23255-L23268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23255-L23268)

```diff
-       start: aC,
-       end: PC,
-       facts: AC
-     } = lC;
-     const KC = dF(AC);
-     if (null === KC || !KC.isLost || null === KC.to) return [];
-     const LC = `\`?(?:${[KC.from,KC.to].flatMap((CC=>null===CC?[]:[jF(CC)])).join("|")})\`?`,
-       vC = null === (oC = /(\d+)$/.exec(KC.to)) || void 0 === oC ? void 0 : oC[1],
-       bC = new RegExp(`^((?:\\s+of\\s+${kF}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${LC})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropped off|drop out|drop … [truncated]
-     if (null === bC || !nF.test(CC.slice(PC + bC[0].length))) return [];
-     return "" === bC[1] && /^\s+(?:drop|drops)\b/i.test(bC[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(CC.slice(0, aC)) ? [] : [{
-       start: PC,
-       end: PC + bC[0].length,
-       text: `${bC[1]} didn't reach ${sF(KC.to,DC.markdown)}`,
+       start: ws,
+       end: Ds,
+       facts: Ks
+     } = fs;
+     const ls = rm(Ks);
+     if (null === ls || !ls.isLost || null === ls.to) return [];
+     const Fs = `\`?(?:${[ls.from,ls.to].flatMap((ss=>null===ss?[]:[km(ss)])).join("|")})\`?`,
+       vs = null === (Ts = /(\d+)$/.exec(ls.to)) || void 0 === Ts ? void 0 : Ts[1],
+       Us = new RegExp(`^((?:\\s+of\\s+${Bm}(?:players|people)(?:\\s+(?:who|that)\\s+reach(?:ed)?\\s+${Fs})?)?)\\s+(?:(?:then|just|still)\\s+)?(?:quit|quits|leave|leaves|left|stop playing|stops playing|stopped playing|stop|stops|stopped|drop off|drops off|dropped off|drop out|drop … [truncated]
+     if (null === Us || !Gm.test(ss.slice(Ds + Us[0].length))) return [];
+     return "" === Us[1] && /^\s+(?:drop|drops)\b/i.test(Us[0]) && /\b(?:a|the|this|that|its|your)\s+$/i.test(ss.slice(0, ws)) ? [] : [{
+       start: Ds,
+       end: Ds + Us[0].length,
+       text: `${Us[1]} didn't reach ${Lm(ls.to,Qs.markdown)}`,
```

#### 2325. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23272-L23274` → after: `L23272-L23274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23272-L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23272-L23274) · [Before (L23272-L23274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23272-L23274)

```diff
- }, function(CC, DC) {
-   return tF(CC, DC).flatMap((lC => {
-     var oC, aC;
+ }, function(ss, Qs) {
+   return qm(ss, Qs).flatMap((fs => {
+     var Ts, ws;
```

#### 2326. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23276-L23290` → after: `L23276-L23290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23276-L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23276-L23290) · [Before (L23276-L23290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23276-L23290)

```diff
-       end: PC,
-       facts: AC,
-       sentence: KC
-     } = lC;
-     const LC = dF(AC),
-       vC = new RegExp(`^(\\s+of\\s+)${kF}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(CC.slice(PC));
-     if (null === LC || null === LC.from || null === LC.to || null === vC) return [];
-     const bC = TF(LC.to),
-       cC = DC.facts.stepNames.some((CC => TF(CC) !== bC && BF(KC, CC))),
-       hC = null === (oC = /(\d+)$/.exec(LC.from)) || void 0 === oC ? void 0 : oC[1],
-       kC = void 0 !== hC && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${hC}(?![\\d%])`, "i").test(KC);
-     if (!BF(KC, LC.to) || cC || kC || wF.test(KC)) return [];
-     const QC = SF(KC, LC.to, "i")[0][0],
-       rC = /^[^:`]*$/.test(LC.from) ? LC.from : null === (aC = /^(.+?):\s*(\d+)$/.exec(LC.from)) || void 0 === aC ? void 0 : aC.slice(1).join(" "),
-       yC = void 0 === rC || /[:`]/.test(QC) ? sF(LC.from, DC.markdown) : rC;
+       end: Ds,
+       facts: Ks,
+       sentence: ls
+     } = fs;
+     const Fs = rm(Ks),
+       vs = new RegExp(`^(\\s+of\\s+)${Bm}(players|people)\\b(?!['\u2019])(?!\\s+(?:who|that|at|from|on|in|of|reaching)\\b)`, "i").exec(ss.slice(Ds));
+     if (null === Fs || null === Fs.from || null === Fs.to || null === vs) return [];
+     const Us = Jm(Fs.to),
+       Hs = Qs.facts.stepNames.some((ss => Jm(ss) !== Us && Zm(ls, ss))),
+       as = null === (Ts = /(\d+)$/.exec(Fs.from)) || void 0 === Ts ? void 0 : Ts[1],
+       Bs = void 0 !== as && new RegExp(`\\b(?:after|from|between|past|beyond|once)\\b(?:[^.!?]{0,24}[^.!?\\d])?${as}(?![\\d%])`, "i").test(ls);
+     if (!Zm(ls, Fs.to) || Hs || Bs || jm.test(ls)) return [];
+     const Os = hm(ls, Fs.to, "i")[0][0],
+       As = /^[^:`]*$/.test(Fs.from) ? Fs.from : null === (ws = /^(.+?):\s*(\d+)$/.exec(Fs.from)) || void 0 === ws ? void 0 : ws.slice(1).join(" "),
+       Ms = void 0 === As || /[:`]/.test(Os) ? Lm(Fs.from, Qs.markdown) : As;
```

#### 2327. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23292-L23294` → after: `L23292-L23294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23292-L23294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23292-L23294) · [Before (L23292-L23294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23292-L23294)

```diff
-       start: PC,
-       end: PC + vC[0].length,
-       text: `${vC[1]}players who reached ${yC}`,
+       start: Ds,
+       end: Ds + vs[0].length,
+       text: `${vs[1]}players who reached ${Ms}`,
```

#### 2328. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23298` → after: `L23298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23298) · [Before (L23298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23298)

```diff
- }, function(CC, DC) {
+ }, function(ss, Qs) {
```

#### 2329. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23300-L23304` → after: `L23300-L23304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23300-L23304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23300-L23304) · [Before (L23300-L23304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23300-L23304)

```diff
-     periods: lC,
-     wholeCounts: oC
-   } = DC.facts, aC = IF(CC);
-   return [...DE(CC, lC.allTimeCounts, oC, aC).map((CC => ({
-     ...CC,
+     periods: fs,
+     wholeCounts: Ts
+   } = Qs.facts, ws = Im(ss);
+   return [...wN(ss, fs.allTimeCounts, Ts, ws).map((ss => ({
+     ...ss,
```

#### 2330. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23306-L23307` → after: `L23306-L23307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23306-L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23306-L23307) · [Before (L23306-L23307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23306-L23307)

```diff
-   }))), ...aE(CC, oC, aC).map((CC => ({
-     ...CC,
+   }))), ...lN(ss, Ts, ws).map((ss => ({
+     ...ss,
```

#### 2331. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23310-L23312` → after: `L23310-L23312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23310-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23310-L23312) · [Before (L23310-L23312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23310-L23312)

```diff
- }, function(CC, DC) {
-   return ut(CC, DC.facts.eventTimes, IF(CC)).map((CC => ({
-     ...CC,
+ }, function(ss, Qs) {
+   return jq(ss, Qs.facts.eventTimes, Im(ss)).map((ss => ({
+     ...ss,
```

#### 2332. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23315` → after: `L23315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23315) · [Before (L23315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23315)

```diff
- }, function(CC, DC) {
+ }, function(ss, Qs) {
```

#### 2333. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23317-L23338` → after: `L23317-L23338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23317-L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23317-L23338) · [Before (L23317-L23338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23317-L23338)

```diff
-     checked: lC,
-     facts: oC
-   } = DC;
-   if (null === lC) return [];
-   const aC = IF(CC);
-   return Fi(CC, lC).flatMap((DC => {
-     var lC;
-     const PC = DC.index + DC.raw.length;
-     if (DC.isChecked || !eF(DC.index, PC, aC)) return [];
-     if (gF.test(CC.slice(Math.max(0, DC.index - 20), DC.index)) || zF.test(CC.slice(PC)) || Xq(CC, DC.index, PC)) return [];
-     const AC = DC.raw.endsWith("%"),
-       KC = AC ? Number(DC.raw.slice(0, -1)) : JF(DC.raw);
-     if (null === KC || !AC && (KC < 1e3 || /k$/i.test(DC.raw))) return [];
-     const LC = (AC ? [...oC.shares.keys()] : [...oC.periods.counts]).filter((CC => AC ? Math.abs(CC - KC) <= 2 : Math.abs(CC - KC) <= .03 * CC)),
-       vC = AC && [...oC.shares.keys()].some((CC => Math.abs(100 - CC - KC) < .5));
-     if (1 !== LC.length || vC) return [];
- ... (6 more removed lines; see GitHub link above)
+     checked: fs,
+     facts: Ts
+   } = Qs;
+   if (null === fs) return [];
+   const ws = Im(ss);
+   return iy(ss, fs).flatMap((Qs => {
+     var fs;
+     const Ds = Qs.index + Qs.raw.length;
+     if (Qs.isChecked || !pm(Qs.index, Ds, ws)) return [];
+     if (Xm.test(ss.slice(Math.max(0, Qs.index - 20), Qs.index)) || Rm.test(ss.slice(Ds)) || ex(ss, Qs.index, Ds)) return [];
+     const Ks = Qs.raw.endsWith("%"),
+       ls = Ks ? Number(Qs.raw.slice(0, -1)) : im(Qs.raw);
+     if (null === ls || !Ks && (ls < 1e3 || /k$/i.test(Qs.raw))) return [];
+     const Fs = (Ks ? [...Ts.shares.keys()] : [...Ts.periods.counts]).filter((ss => Ks ? Math.abs(ss - ls) <= 2 : Math.abs(ss - ls) <= .03 * ss)),
+       vs = Ks && [...Ts.shares.keys()].some((ss => Math.abs(100 - ss - ls) < .5));
+     if (1 !== Fs.length || vs) return [];
+ ... (6 more added lines; see GitHub link above)
```

#### 2334. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23342` → after: `L23342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23342) · [Before (L23342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23342)

```diff
- }, function(CC, DC) {
+ }, function(ss, Qs) {
```

#### 2335. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23344-L23355` → after: `L23344-L23355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23344-L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23344-L23355) · [Before (L23344-L23355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23344-L23355)

```diff
-     allTimeCounts: lC,
-     weeklyCounts: oC
-   } = DC.facts.periods;
-   if (0 === lC.size) return [];
-   const aC = IF(CC),
-     PC = Fi(CC, new Set).flatMap((CC => {
-       const DC = JF(CC.raw),
-         lC = CC.index + CC.raw.length;
-       return null !== DC && eF(CC.index, lC, aC) ? [{
-         ...CC,
-         value: DC,
-         end: lC
+     allTimeCounts: fs,
+     weeklyCounts: Ts
+   } = Qs.facts.periods;
+   if (0 === fs.size) return [];
+   const ws = Im(ss),
+     Ds = iy(ss, new Set).flatMap((ss => {
+       const Qs = im(ss.raw),
+         fs = ss.index + ss.raw.length;
+       return null !== Qs && pm(ss.index, fs, ws) ? [{
+         ...ss,
+         value: Qs,
+         end: fs
```

#### 2336. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23358-L23366` → after: `L23358-L23366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23358-L23366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23358-L23366) · [Before (L23358-L23366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23358-L23366)

```diff
-     AC = [],
-     KC = new Set;
-   for (const LC of PC) {
-     const [DC, aC] = (0, OP.Q)(CC, LC.index), vC = CC.slice(DC, aC), bC = DC + Math.max(0, ...[...CC.slice(DC, LC.index).matchAll(/[,;:]\s/g)].map((CC => CC.index + 2))), cC = /[,;:]\s/.exec(CC.slice(LC.end, aC)), hC = CC.slice(bC, null === cC ? aC : LC.end + cC.index), kC = OF.t … [truncated]
-     if (lC.has(LC.value) && !kC && !QC && !/^\s*\(?\s*all[- ]time/i.test(CC.slice(LC.end)) && (AC.push(GF(CC, LC.end, "all time")), !KC.has(DC) && !VF.test(vC))) {
-       KC.add(DC);
-       for (const lC of PC) {
-         const PC = lC.value >= 100 && !WF.test(CC.slice(lC.end));
-         lC.index >= DC && lC.end <= aC && oC.has(lC.value) && PC && AC.push(GF(CC, lC.end, "this week"))
+     Ks = [],
+     ls = new Set;
+   for (const Fs of Ds) {
+     const [Qs, ws] = (0, YD.Q)(ss, Fs.index), vs = ss.slice(Qs, ws), Us = Qs + Math.max(0, ...[...ss.slice(Qs, Fs.index).matchAll(/[,;:]\s/g)].map((ss => ss.index + 2))), Hs = /[,;:]\s/.exec(ss.slice(Fs.end, ws)), as = ss.slice(Us, null === Hs ? ws : Fs.end + Hs.index), Bs = Vm.t … [truncated]
+     if (fs.has(Fs.value) && !Bs && !Os && !/^\s*\(?\s*all[- ]time/i.test(ss.slice(Fs.end)) && (Ks.push(Wm(ss, Fs.end, "all time")), !ls.has(Qs) && !Em.test(vs))) {
+       ls.add(Qs);
+       for (const fs of Ds) {
+         const Ds = fs.value >= 100 && !Ym.test(ss.slice(fs.end));
+         fs.index >= Qs && fs.end <= ws && Ts.has(fs.value) && Ds && Ks.push(Wm(ss, fs.end, "this week"))
```

#### 2337. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23370-L23371` → after: `L23370-L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23370-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23370-L23371) · [Before (L23370-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23370-L23371)

```diff
-   return AC
- }, function(CC, DC) {
+   return Ks
+ }, function(ss, Qs) {
```

#### 2338. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23373-L23389` → after: `L23373-L23389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23373-L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23373-L23389) · [Before (L23373-L23389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23373-L23389)

```diff
-     playsPerPlayer: lC,
-     playsPerPlayerShares: oC
-   } = DC.facts.periods;
-   if (0 === lC.size) return [];
-   const aC = IF(CC);
-   return (0, VP.e)(CC, /(\d+(?:\.\d+)?)(%?)/g, VP.r).flatMap((DC => {
-     var PC, AC, KC;
-     const LC = Number(DC[1]),
-       vC = DC.index + DC[0].length;
-     if (!eF(DC.index, vC, aC)) return [];
-     const bC = CC.slice(vC);
-     if ("%" === DC[2]) {
-       const CC = oC.has(LC) ? DJ.exec(bC) : null;
-       return null === CC ? [] : [{
-         start: vC,
-         end: vC + CC[0].length,
- ... (1 more removed lines; see GitHub link above)
+     playsPerPlayer: fs,
+     playsPerPlayerShares: Ts
+   } = Qs.facts.periods;
+   if (0 === fs.size) return [];
+   const ws = Im(ss);
+   return (0, gD.f)(ss, /(\d+(?:\.\d+)?)(%?)/g, gD.q).flatMap((Qs => {
+     var Ds, Ks, ls;
+     const Fs = Number(Qs[1]),
+       vs = Qs.index + Qs[0].length;
+     if (!pm(Qs.index, vs, ws)) return [];
+     const Us = ss.slice(vs);
+     if ("%" === Qs[2]) {
+       const ss = Ts.has(Fs) ? Qi.exec(Us) : null;
+       return null === ss ? [] : [{
+         start: vs,
+         end: vs + ss[0].length,
+ ... (1 more added lines; see GitHub link above)
```

#### 2339. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23393-L23399` → after: `L23393-L23399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23393-L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23393-L23399) · [Before (L23393-L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23393-L23399)

```diff
-     const cC = 10 ** (null !== (PC = null === (AC = DC[1].split(".")[1]) || void 0 === AC ? void 0 : AC.length) && void 0 !== PC ? PC : 0);
-     if (![...lC].some((CC => Math.round(CC * cC) === Math.round(LC * cC)))) return [];
-     const hC = CJ.exec(bC);
-     if (null !== hC) return [{
-       start: vC,
-       end: vC + hC[0].length,
-       text: `${hC[1]}plays`,
+     const Hs = 10 ** (null !== (Ds = null === (Ks = Qs[1].split(".")[1]) || void 0 === Ks ? void 0 : Ks.length) && void 0 !== Ds ? Ds : 0);
+     if (![...fs].some((ss => Math.round(ss * Hs) === Math.round(Fs * Hs)))) return [];
+     const as = si.exec(Us);
+     if (null !== as) return [{
+       start: vs,
+       end: vs + as[0].length,
+       text: `${as[1]}plays`,
```

#### 2340. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23402-L23404` → after: `L23402-L23404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23402-L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23402-L23404) · [Before (L23402-L23404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23402-L23404)

```diff
-     const kC = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(bC) ? pF.exec(CC.slice(0, DC.index)) : null;
-     if (null === kC) return [];
-     const QC = NF[kC[1].toLowerCase().replace(/\s+/g, " ")];
+     const Bs = /^\s+times\b(?!\s+(?:the|as|more|less|a)\b)/i.test(Us) ? Sm.exec(ss.slice(0, Qs.index)) : null;
+     if (null === Bs) return [];
+     const Os = om[Bs[1].toLowerCase().replace(/\s+/g, " ")];
```

#### 2341. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23406-L23408` → after: `L23406-L23408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23406-L23408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23406-L23408) · [Before (L23406-L23408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23406-L23408)

```diff
-       start: DC.index - kC[0].length,
-       end: DC.index,
-       text: `${qF(QC,kC[1])} ${null!==(KC=kC[2])&&void 0!==KC?KC:""}`,
+       start: Qs.index - Bs[0].length,
+       end: Qs.index,
+       text: `${xm(Os,Bs[1])} ${null!==(ls=Bs[2])&&void 0!==ls?ls:""}`,
```

#### 2342. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23414-L23417` → after: `L23414-L23417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23414-L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23414-L23417) · [Before (L23414-L23417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23414-L23417)

```diff
- function oJ(CC, DC) {
-   const lC = CC.split("\n");
-   let oC = !1;
-   return lC.map(((CC, aC) => Tb.test(CC) ? (oC = !oC && db(lC, aC, lC.length), CC) : oC ? CC : DC(CC))).join("\n")
+ function Ti(ss, Qs) {
+   const fs = ss.split("\n");
+   let Ts = !1;
+   return fs.map(((ss, ws) => IU.test(ss) ? (Ts = !Ts && pU(fs, ws, fs.length), ss) : Ts ? ss : Qs(ss))).join("\n")
```

#### 2343. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23420-L23425` → after: `L23420-L23425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23420-L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23420-L23425) · [Before (L23420-L23425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23420-L23425)

```diff
- function aJ(CC, DC, lC) {
-   const oC = [],
-     aC = {
-       facts: DC,
-       goodStages: lC,
-       markdown: CC,
+ function wi(ss, Qs, fs) {
+   const Ts = [],
+     ws = {
+       facts: Qs,
+       goodStages: fs,
+       markdown: ss,
```

#### 2344. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23429-L23440` → after: `L23429-L23440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23429-L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23429-L23440) · [Before (L23429-L23440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23429-L23440)

```diff
-     PC = oJ(CC, (CC => lJ.reduce(((CC, DC) => function(CC, DC, lC) {
-       const oC = IF(CC);
-       let aC = "",
-         PC = 0;
-       for (const AC of [...DC].sort(((CC, DC) => CC.start - DC.start))) {
-         if (AC.start < PC || !eF(AC.start, AC.end, oC)) continue;
-         const DC = CC.slice(AC.start, AC.end);
-         DC !== AC.text && (lC.push({
-           kind: AC.kind,
-           from: DC.trim(),
-           to: AC.text.trim()
-         }), aC += CC.slice(PC, AC.start) + AC.text, PC = AC.end)
+     Ds = Ti(ss, (ss => fi.reduce(((ss, Qs) => function(ss, Qs, fs) {
+       const Ts = Im(ss);
+       let ws = "",
+         Ds = 0;
+       for (const Ks of [...Qs].sort(((ss, Qs) => ss.start - Qs.start))) {
+         if (Ks.start < Ds || !pm(Ks.start, Ks.end, Ts)) continue;
+         const Qs = ss.slice(Ks.start, Ks.end);
+         Qs !== Ks.text && (fs.push({
+           kind: Ks.kind,
+           from: Qs.trim(),
+           to: Ks.text.trim()
+         }), ws += ss.slice(Ds, Ks.start) + Ks.text, Ds = Ks.end)
```

#### 2345. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23442-L23443` → after: `L23442-L23443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23442-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23442-L23443) · [Before (L23442-L23443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23442-L23443)

```diff
-       return aC + CC.slice(PC)
-     }(CC, DC(CC, aC), oC)), CC)));
+       return ws + ss.slice(Ds)
+     }(ss, Qs(ss, ws), Ts)), ss)));
```

#### 2346. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23445-L23461` → after: `L23445-L23461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23445-L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23445-L23461) · [Before (L23445-L23461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23445-L23461)

```diff
-     markdown: PC,
-     repairs: oC
-   }
- }
- const PJ = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
-   AJ = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
- 
- function KJ(CC, DC) {
-   const lC = [];
-   return oJ(CC, (CC => {
-     const oC = CC.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
-     for (const aC of Fi(oC, DC)) {
-       const CC = oC.slice(aC.index + aC.raw.length, aC.index + aC.raw.length + 40),
-         DC = aC.raw.endsWith("%") && !AJ.test(CC);
-       lC.push({
-         isChecked: aC.isChecked,
- ... (1 more removed lines; see GitHub link above)
+     markdown: Ds,
+     repairs: Ts
+   }
+ }
+ const Di = /^\s*(?:(?:of|the|your|all|new|more|fewer|unique|daily|returning|other|active|real|extra)\s+){0,3}(?:players?|sessions?|plays|people|visits|visitors|users|joins|kids)\b/i,
+   Ki = /^\s*(?:(?:more|less|extra|bonus)\s+)?(?:damage|dmg|health|hp|speed|chance|boost|bonus|discount|off|faster|slower|cheaper|stronger|weaker|knockback|cooldown|armou?r|defen[cs]e|resistance|heal(?:ing)?|xp|coins?|gold|price|cost|reward)\b/i;
+ 
+ function li(ss, Qs) {
+   const fs = [];
+   return Ti(ss, (ss => {
+     const Ts = ss.replace(/`[^`\n]+`|\[\[[^\]\n]*\]\]/g, " ");
+     for (const ws of iy(Ts, Qs)) {
+       const ss = Ts.slice(ws.index + ws.raw.length, ws.index + ws.raw.length + 40),
+         Qs = ws.raw.endsWith("%") && !Ki.test(ss);
+       fs.push({
+         isChecked: ws.isChecked,
+ ... (1 more added lines; see GitHub link above)
```

#### 2347. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23464-L23465` → after: `L23464-L23465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23464-L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23464-L23465) · [Before (L23464-L23465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23464-L23465)

```diff
-     return CC
-   })), lC
+     return ss
+   })), fs
```

#### 2348. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23468-L23475` → after: `L23468-L23475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23468-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23468-L23475) · [Before (L23468-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23468-L23475)

```diff
- function LJ(CC, DC) {
-   const lC = CC.split("\n"),
-     oC = [],
-     aC = [];
-   let PC = !1;
-   for (let AC = 0; AC < lC.length;) {
-     if (Tb.test(lC[AC]) && (PC = !PC), PC || !EX.test(lC[AC])) {
-       oC.push(lC[AC]), AC++;
+ function Fi(ss, Qs) {
+   const fs = ss.split("\n"),
+     Ts = [],
+     ws = [];
+   let Ds = !1;
+   for (let Ks = 0; Ks < fs.length;) {
+     if (IU.test(fs[Ks]) && (Ds = !Ds), Ds || !Ne.test(fs[Ks])) {
+       Ts.push(fs[Ks]), Ks++;
```

#### 2349. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23479-L23483` → after: `L23479-L23483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23479-L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23479-L23483) · [Before (L23479-L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23479-L23483)

```diff
-       end: CC,
-       textEnd: KC
-     } = ZX(lC, AC), LC = lC.slice(AC, KC).join("\n"), vC = KJ(LC, DC);
-     if (!(vC.some((CC => CC.isAboutPlayers)) && vC.every((CC => !CC.isChecked)))) {
-       oC.push(...lC.slice(AC, KC)), AC = KC;
+       end: ss,
+       textEnd: ls
+     } = de(fs, Ks), Fs = fs.slice(Ks, ls).join("\n"), vs = li(Fs, Qs);
+     if (!(vs.some((ss => ss.isAboutPlayers)) && vs.every((ss => !ss.isChecked)))) {
+       Ts.push(...fs.slice(Ks, ls)), Ks = ls;
```

#### 2350. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23486-L23488` → after: `L23486-L23488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23486-L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23486-L23488) · [Before (L23486-L23488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23486-L23488)

```diff
-     aC.push(LC);
-     const bC = /^ */.exec(lC[AC])[0].length;
-     for (AC = CC; AC < lC.length && EX.test(lC[AC]) && /^ */.exec(lC[AC])[0].length > bC;) AC = ZX(lC, AC).end
+     ws.push(Fs);
+     const Us = /^ */.exec(fs[Ks])[0].length;
+     for (Ks = ss; Ks < fs.length && Ne.test(fs[Ks]) && /^ */.exec(fs[Ks])[0].length > Us;) Ks = de(fs, Ks).end
```

#### 2351. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23491-L23492` → after: `L23491-L23492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23491-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23491-L23492) · [Before (L23491-L23492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23491-L23492)

```diff
-     markdown: oC.join("\n"),
-     dropped: aC
+     markdown: Ts.join("\n"),
+     dropped: ws
```

#### 2352. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23495-L23498` → after: `L23495-L23498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23495-L23498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23495-L23498) · [Before (L23495-L23498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23495-L23498)

```diff
- const vJ = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
-   bJ = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
-   cJ = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
-   hJ = 3;
+ const vi = "(?:(?:final|big|last|giant|huge|scary|tough|main)\\s+)?",
+   Ui = "(?:for|against|about|before|beat|beating|defeat|defeating|fight|fighting|face|facing|reach|reaching|survive|surviving|kill|killing|warn|until|by|to|vs|versus|past)",
+   Hi = /^(?:\s*(?:[.,;:!?)]|\u2014|\u2013|\s-\s|$)|\s+(?:and|or|but|so|to|with|before|by|is|are|was|has|comes|arrives|appears|spawns|gets|can|will|would|who|that|which|when|because|if|without|alone|first|faster)\b)/i,
+   ai = 3;
```

#### 2353. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23500-L23501` → after: `L23500-L23501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23500-L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23500-L23501) · [Before (L23500-L23501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23500-L23501)

```diff
- function kJ(CC) {
-   return `(?:\\b${CC}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${CC}s?\\b)`
+ function Bi(ss) {
+   return `(?:\\b${ss}s?(?:_start)?[\\s:#]*\\d+\\b|\\b\\d+\\s+${ss}s?\\b)`
```

#### 2354. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23504-L23506` → after: `L23504-L23506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23504-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23504-L23506) · [Before (L23504-L23506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23504-L23506)

```diff
- function QJ(CC) {
-   const DC = [];
-   for (const lC of CC.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) DC.push([lC.index, lC.index + lC[0].length]);
+ function Oi(ss) {
+   const Qs = [];
+   for (const fs of ss.matchAll(/`[^`]*`|\[\[[^\]]*\]\]|\[[^\]]*\]\([^)]*\)|"[^"\n]*"|\u201c[^\u201d\n]*\u201d/g)) Qs.push([fs.index, fs.index + fs[0].length]);
```

#### 2355. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23523` → after: `L23523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23523) · [Before (L23523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23523)

```diff
-     for (const DC of (0, VP.e)(CC[aC], lC, oC)) {
+     for (const Qs of (0, gD.f)(ss[ws], fs, Ts)) {
```

#### 2356. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23539` → after: `L23539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23539) · [Before (L23539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23539)

```diff
-   return "final" === CC ? "final\\s+wave" : (0, OP.j)(CC)
+   return "final" === ss ? "final\\s+wave" : (0, YD.i)(ss)
```

#### 2357. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23546-L23548` → after: `L23546-L23548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23546-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23546-L23548) · [Before (L23546-L23548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23546-L23548)

```diff
-     AC = `[\\w'\u2019-]+${PC}`,
-     KC = `(?:['\u2019]s)?${PC}(?:${AC}){0,${hJ}}?`,
-     LC = new RegExp(`(?:^|[^\\w-])${oC}(?![\\w-])${KC}${aC}|${aC}${KC}(?:${AC})?${oC}(?![\\w-])`, "i");
+     Ks = `[\\w'\u2019-]+${Ds}`,
+     ls = `(?:['\u2019]s)?${Ds}(?:${Ks}){0,${ai}}?`,
+     Fs = new RegExp(`(?:^|[^\\w-])${Ts}(?![\\w-])${ls}${ws}|${ws}${ls}(?:${Ks})?${Ts}(?![\\w-])`, "i");
```

#### 2358. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23553-L23554` → after: `L23553-L23554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23553-L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23553-L23554) · [Before (L23553-L23554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23553-L23554)

```diff
-   const lC = new RegExp(`\\b(${DC})\\s+\\d+`, "i").exec(CC);
-   return null === lC ? DC : lC[1]
+   const fs = new RegExp(`\\b(${Qs})\\s+\\d+`, "i").exec(ss);
+   return null === fs ? Qs : fs[1]
```

#### 2359. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23559` → after: `L23559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23559) · [Before (L23559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23559)

```diff
-   return (null !== (DC = null === CC || void 0 === CC ? void 0 : CC.ordinals) && void 0 !== DC ? DC : []).filter((CC => /^[a-z]{3,20}$/.test(CC.thing)))
+   return (null !== (Qs = null === ss || void 0 === ss ? void 0 : ss.ordinals) && void 0 !== Qs ? Qs : []).filter((ss => /^[a-z]{3,20}$/.test(ss.thing)))
```

#### 2360. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23577` → after: `L23577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23577) · [Before (L23577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23577)

```diff
-     const DC = `${LC.unit}\n${LC.n}`;
+     const Qs = `${Fs.unit}\n${Fs.n}`;
```

#### 2361. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23580-L23584` → after: `L23580-L23584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23580-L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23580-L23584) · [Before (L23580-L23584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23580-L23584)

```diff
-       vC = new RegExp(`(?:^|[^\\w-])${bJ}\\s+(?:the|your)\\s+${vJ}$`, "i"),
-       bC = new RegExp(`${oC}(?![\\w-])`, "gi"),
-       cC = "final" === LC.thing ? ` (${RJ(CC,LC.unit)} ${LC.n})` : ` ${"round"===LC.unit?"in":"on"} ${RJ(CC,LC.unit)} ${LC.n}`,
-       hC = new RegExp(kJ(LC.unit), "i"),
-       kC = new RegExp(`(?:^|[^\\d.,])${LC.n}(?!\\d|[.,]\\d)`),
+       vs = new RegExp(`(?:^|[^\\w-])${Ui}\\s+(?:the|your)\\s+${vi}$`, "i"),
+       Us = new RegExp(`${Ts}(?![\\w-])`, "gi"),
+       Hs = "final" === Fs.thing ? ` (${ni(ss,Fs.unit)} ${Fs.n})` : ` ${"round"===Fs.unit?"in":"on"} ${ni(ss,Fs.unit)} ${Fs.n}`,
+       as = new RegExp(Bi(Fs.unit), "i"),
+       Bs = new RegExp(`(?:^|[^\\d.,])${Fs.n}(?!\\d|[.,]\\d)`),
```

#### 2362. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23592` → after: `L23592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23592) · [Before (L23592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23592)

```diff
-     lC.has(rC) || !vC.test(XC.slice(0, yC)) || /^(?:['\u2019]s\b|-)/.test(XC.slice(RC)) || kC.test(XC.slice(EC, xC)) || hC.test(XC.slice(RC, xC)) || !cJ.test(XC.slice(RC)) || (aC[rC] = `${XC.slice(0,RC)}${cC}${XC.slice(RC)}`, AC.push({
+     fs.has(As) || !vs.test(es.slice(0, Ms)) || /^(?:['\u2019]s\b|-)/.test(es.slice(ns)) || Bs.test(es.slice(Ns, cs)) || as.test(es.slice(ns, cs)) || !Hi.test(es.slice(ns)) || (ws[As] = `${es.slice(0,ns)}${Hs}${es.slice(ns)}`, Ks.push({
```

#### 2363. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23594` → after: `L23594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23594) · [Before (L23594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23594)

```diff
-       text: `${XC.slice(yC,RC)}${cC}`
+       text: `${es.slice(Ms,ns)}${Hs}`
```

#### 2364. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23598` → after: `L23598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23598) · [Before (L23598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23598)

```diff
-     markdown: 0 === AC.length ? CC : aC.join("\n"),
+     markdown: 0 === Ks.length ? ss : ws.join("\n"),
```

#### 2365. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23637` → after: `L23637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23637) · [Before (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23637)

```diff
-     sections: CC.sections.map(((CC, DC) => bC[DC + 1] === CC.markdown ? CC : {
+     sections: ss.sections.map(((ss, Qs) => Us[Qs + 1] === ss.markdown ? ss : {
```

#### 2366. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23647` → after: `L23647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23647) · [Before (L23647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23647)

```diff
-     aC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.ordinals) && void 0 !== lC ? lC : [],
+     ws = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.ordinals) && void 0 !== fs ? fs : [],
```

#### 2367. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23653` → after: `L23653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23653) · [Before (L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23653)

```diff
-       return `${DC}\n${lC}`
+       return `${Qs}\n${fs}`
```

#### 2368. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23667` → after: `L23667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23667) · [Before (L23667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23667)

```diff
-     })).filter((CC => "final" !== CC)), bC = vC.includes("boss") ? "boss" : null !== (AC = vC[0]) && void 0 !== AC ? AC : null;
+     })).filter((ss => "final" !== ss)), Us = vs.includes("boss") ? "boss" : null !== (Ks = vs[0]) && void 0 !== Ks ? Ks : null;
```

#### 2369. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23676` → after: `L23676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23676) · [Before (L23676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23676)

```diff
-       const lC = LC ? `${DC("your last")} ${CC}, ${DC("with the")} ${bC}` : `${DC("your")} ${bC} ${CC}`;
+       const fs = Fs ? `${Qs("your last")} ${ss}, ${Qs("with the")} ${Us}` : `${Qs("your")} ${Us} ${ss}`;
```

#### 2370. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23682-L23683` → after: `L23682-L23683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23682-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23682-L23683) · [Before (L23682-L23683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23682-L23683)

```diff
-       paren: `${DC("your last")} ${CC}`,
-       inline: `${DC("your last")} ${CC}`
+       paren: `${Qs("your last")} ${ss}`,
+       inline: `${Qs("your last")} ${ss}`
```

#### 2371. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23691-L23692` → after: `L23691-L23692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23691-L23692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23691-L23692) · [Before (L23691-L23692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23691-L23692)

```diff
-   return 0 === DC.size ? [...CC] : CC.map((CC => "string" !== typeof CC ? CC : CC.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((CC, oC, aC, PC) => {
-     const AC = `${oC.toLowerCase()}\n${aC}`,
+   return 0 === Qs.size ? [...ss] : ss.map((ss => "string" !== typeof ss ? ss : ss.replace(/\b(wave|level|round|stage)\s+(\d+)\b(?![\d.,]\d)(\s*\(|\s*\u2192)?/gi, ((ss, Ts, ws, Ds) => {
+     const Ks = `${Ts.toLowerCase()}\n${ws}`,
```

#### 2372. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23694` → after: `L23694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23694) · [Before (L23694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23694)

```diff
-     return void 0 === KC || lC.has(AC) || null !== PC && void 0 !== PC && PC.includes("\u2192") ? CC : (lC.add(AC), void 0 === PC ? `${oC} ${aC} (${KC.paren})` : `${oC} ${aC}, ${KC.inline}${PC}`)
+     return void 0 === ls || fs.has(Ks) || null !== Ds && void 0 !== Ds && Ds.includes("\u2192") ? ss : (fs.add(Ks), void 0 === Ds ? `${Ts} ${ws} (${ls.paren})` : `${Ts} ${ws}, ${ls.inline}${Ds}`)
```

#### 2373. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23729` → after: `L23729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23729) · [Before (L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23729)

```diff
-     keep: (0, VP.i)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
+     keep: (0, gD.h)(/\b(?:iron|items?|mobs?|blocks?|ores?|loot|chests?|resources?|gold)\s+$/i),
```

#### 2374. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23789-L23790` → after: `L23789-L23790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23789-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23789-L23790) · [Before (L23789-L23790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23789-L23790)

```diff
-   const lC = (0, OP.j)(DC);
-   return new RegExp(`\\b(?:from|is|currently|now)\\s+${lC}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${lC}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(CC.replace(/(\d),(?=\d{3}\b)/g, "$1"))
+   const fs = (0, YD.i)(Qs);
+   return new RegExp(`\\b(?:from|is|currently|now)\\s+${fs}(?![\\d.,]*\\d)|(?:^|[^\\d.,])${fs}(?:\\s*(?:seconds?|secs?|ms|milliseconds?|coins|gold))?\\s*(?:to|->|\u2192)\\s*\\d`, "i").test(ss.replace(/(\d),(?=\d{3}\b)/g, "$1"))
```

#### 2375. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23795` → after: `L23795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23795) · [Before (L23795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23795)

```diff
-   return new RegExp(`(?:^|\\W)${(0,OP.j)(DC)}(?![\\w])`).test(CC)
+   return new RegExp(`(?:^|\\W)${(0,YD.i)(Qs)}(?![\\w])`).test(ss)
```

#### 2376. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23831` → after: `L23831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23831) · [Before (L23831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23831)

```diff
-     } = vC[0], hC = bC.split(".").pop(), kC = /(?:ms|millis?)$/i.test(hC) || /\*\s*1000$/.test(cC) ? rI(/ms$/i.test(hC) ? hC : `${hC}_MS`, cC.trim()) : null, QC = null === kC ? null : /^[\d.]+/.exec(kC)[0];
+     } = vs[0], as = Us.split(".").pop(), Bs = /(?:ms|millis?)$/i.test(as) || /\*\s*1000$/.test(Hs) ? OI(/ms$/i.test(as) ? as : `${as}_MS`, Hs.trim()) : null, Os = null === Bs ? null : /^[\d.]+/.exec(Bs)[0];
```

#### 2377. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23842` → after: `L23842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23842) · [Before (L23842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23842)

```diff
-         return `${CC} (\`${bC}${PC?"":` = ${cC.trim()}${null===kC?"":` // ${kC}`}`}\`)`
+         return `${ss} (\`${Us}${Ds?"":` = ${Hs.trim()}${null===Bs?"":` // ${Bs}`}`}\`)`
```

#### 2378. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23853` → after: `L23853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23853) · [Before (L23853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23853)

```diff
-     const oC = null !== (lC = CC.calls) && void 0 !== lC ? lC : null;
+     const Ts = null !== (fs = ss.calls) && void 0 !== fs ? fs : null;
```

#### 2379. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23925` → after: `L23925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23925) · [Before (L23925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23925)

```diff
-       phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${CC}\\b(?!\\s*-)`, "i"),
+       phrase: new RegExp(`\\b(?:the|your|their|a|an)\\s+(?:(?:free|starter|starting)\\s+)?${ss}\\b(?!\\s*-)`, "i"),
```

#### 2380. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23935` → after: `L23935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23935) · [Before (L23935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23935)

```diff
-         return [/^[A-Z]/.test(oC) ? `${vC[0].toUpperCase()}${vC.slice(1)}` : vC, ...aC, PC].join(" ")
+         return [/^[A-Z]/.test(Ts) ? `${vs[0].toUpperCase()}${vs.slice(1)}` : vs, ...ws, Ds].join(" ")
```

#### 2381. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23957` → after: `L23957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23957) · [Before (L23957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23957)

```diff
-       return [`\`${DC}\``, `${DC}:`, `"${DC}"`, `${DC} event`]
+       return [`\`${Qs}\``, `${Qs}:`, `"${Qs}"`, `${Qs} event`]
```

#### 2382. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23965` → after: `L23965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23965) · [Before (L23965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23965)

```diff
-     rewrite: CC => `${CC} (logged as \`${AC}\`)`
+     rewrite: ss => `${ss} (logged as \`${Ks}\`)`
```

#### 2383. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23973` → after: `L23973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23973) · [Before (L23973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23973)

```diff
-     rewrite: CC => `${CC} (logged as \`${KC}\`)`
+     rewrite: ss => `${ss} (logged as \`${ls}\`)`
```

#### 2384. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L23993` → after: `L23993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R23993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L23993) · [Before (L23993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L23993)

```diff
-         return DC.includes(oC) ? `${lC} (logged as \`${CC}: ${oC}\`)` : null
+         return Qs.includes(Ts) ? `${fs} (logged as \`${ss}: ${Ts}\`)` : null
```

#### 2385. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24002` → after: `L24002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24002) · [Before (L24002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24002)

```diff
-   for (const oC of (0, VP.e)(CC, new RegExp(DC.phrase.source, "gi"), DC.keep)) {
+   for (const Ts of (0, gD.f)(ss, new RegExp(Qs.phrase.source, "gi"), Qs.keep)) {
```

#### 2386. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24011` → after: `L24011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24011) · [Before (L24011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24011)

```diff
-     if (null !== KC && KC !== oC[0]) return `${CC.slice(0,aC)}${KC}${CC.slice(PC)}`
+     if (null !== ls && ls !== Ts[0]) return `${ss.slice(0,ws)}${ls}${ss.slice(Ds)}`
```

#### 2387. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24062` → after: `L24062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24062) · [Before (L24062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24062)

```diff
-   WJ = new RegExp(String.raw`(${HJ})\s*,\s*(${HJ})\s*,\s*(${HJ})(?![\w.])`, "g"),
+   bi = new RegExp(String.raw`(${gi})\s*,\s*(${gi})\s*,\s*(${gi})(?![\w.])`, "g"),
```

#### 2388. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24064-L24066` → after: `L24064-L24066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24064-L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24064-L24066) · [Before (L24064-L24066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24064-L24066)

```diff
-   fJ = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${HJ}|x)(\s*,\s*)(${HJ}|y)(\s*,\s*)(${HJ}|z)(\s*\]?\s*\))`, "g"),
-   GJ = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${HJ}|x)(\s*,\s*)(${HJ}|y)(\s*,\s*)(${HJ}|z)(\s*\]?\s*,)`, "g"),
-   gJ = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${HJ})\s*,\s*(${HJ})\s*,\s*(${HJ})\s*\]`),
+   Xi = new RegExp(String.raw`(\bapi\s*\.\s*setPosition\s*\(\s*[A-Za-z_$][\w$.[\]]*\s*,\s*)(\[\s*)?(${gi}|x)(\s*,\s*)(${gi}|y)(\s*,\s*)(${gi}|z)(\s*\]?\s*\))`, "g"),
+   Ri = new RegExp(String.raw`(\bapi\s*\.\s*setBlock\s*\(\s*)(\[\s*)?(${gi}|x)(\s*,\s*)(${gi}|y)(\s*,\s*)(${gi}|z)(\s*\]?\s*,)`, "g"),
+   Pi = new RegExp(String.raw`^(.*?)\breturn\s*\[\s*(${gi})\s*,\s*(${gi})\s*,\s*(${gi})\s*\]`),
```

#### 2389. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24098` → after: `L24098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24098) · [Before (L24098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24098)

```diff
-         const PC = null !== (aC = lC.get(CC)) && void 0 !== aC ? aC : new Map;
+         const Ds = null !== (ws = fs.get(ss)) && void 0 !== ws ? ws : new Map;
```

#### 2390. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24113` → after: `L24113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24113) · [Before (L24113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24113)

```diff
-       for (const PC of [...CC.callbacks, ...null !== (lC = CC.functions) && void 0 !== lC ? lC : []]) {
+       for (const Ds of [...ss.callbacks, ...null !== (fs = ss.functions) && void 0 !== fs ? fs : []]) {
```

#### 2391. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24136` → after: `L24136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24136) · [Before (L24136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24136)

```diff
-         of [...null !== (oC = CC.messages) && void 0 !== oC ? oC : [], ...null !== (aC = CC.calls) && void 0 !== aC ? aC : []]) {
+         of [...null !== (Ts = ss.messages) && void 0 !== Ts ? Ts : [], ...null !== (ws = ss.calls) && void 0 !== ws ? ws : []]) {
```

#### 2392. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24145` → after: `L24145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24145) · [Before (L24145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24145)

```diff
-         text: `${PC.name} = ${PC.value}`,
+         text: `${Ds.name} = ${Ds.value}`,
```

#### 2393. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24155` → after: `L24155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24155) · [Before (L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24155)

```diff
-     for (const oC of (0, VP.e)(aC, WJ, mJ)) DC.add(AO([oC[1], oC[2], oC[3]]));
+     for (const Ts of (0, gD.f)(ws, bi, Wi)) Qs.add(FV([Ts[1], Ts[2], Ts[3]]));
```

#### 2394. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24161` → after: `L24161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24161) · [Before (L24161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24161)

```diff
-         test: `${null!==AC&&void 0!==AC?AC:""} ${aC.slice(0,CC.index)}`,
+         test: `${null!==Ks&&void 0!==Ks?Ks:""} ${ws.slice(0,ss.index)}`,
```

#### 2395. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24165` → after: `L24165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24165) · [Before (L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24165)

```diff
-         test: `${null!==AC&&void 0!==AC?AC:""} ${lC[1]}`,
+         test: `${null!==Ks&&void 0!==Ks?Ks:""} ${fs[1]}`,
```

#### 2396. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24171` → after: `L24171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24171) · [Before (L24171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24171)

```diff
-     oC(vC ? PO(LC.test, !1) : null !== bC && void 0 !== bC ? bC : PO(PC, !1), LC.position, PC)
+     Ts(vs ? lV(Fs.test, !1) : null !== Us && void 0 !== Us ? Us : lV(Ds, !1), Fs.position, Ds)
```

#### 2397. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24189-L24191` → after: `L24189-L24191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24189-L24191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24189-L24191) · [Before (L24189-L24191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24189-L24191)

```diff
-         if (null === CC || "" === CC[1] || !new RegExp(`^${HJ}$`).test(AC)) continue;
-         const KC = null !== (oC = DC.get(CC[1])) && void 0 !== oC ? oC : {};
-         KC[CC[2].toLowerCase()] = AC, DC.set(CC[1], KC), lC.set(CC[1], [...null !== (aC = lC.get(CC[1])) && void 0 !== aC ? aC : [], PC])
+         if (null === ss || "" === ss[1] || !new RegExp(`^${gi}$`).test(Ks)) continue;
+         const ls = null !== (Ts = Qs.get(ss[1])) && void 0 !== Ts ? Ts : {};
+         ls[ss[2].toLowerCase()] = Ks, Qs.set(ss[1], ls), fs.set(ss[1], [...null !== (ws = fs.get(ss[1])) && void 0 !== ws ? ws : [], Ds])
```

#### 2398. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24224-L24226` → after: `L24224-L24226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24224-L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24224-L24226) · [Before (L24224-L24226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24224-L24226)

```diff
-   if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${CC}\b|\{[^}]*\b${CC}\b|${CC}\b)|\(([^()]*\b)?${CC}\b[^()]*\)\s*=>`).test(DC)) return !0;
-   const LC = new Set(null !== (aC = lC.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== aC ? aC : []),
-     vC = [...null !== (PC = oC.messages) && void 0 !== PC ? PC : [], ...null !== (AC = oC.calls) && void 0 !== AC ? AC : []].flatMap((CC => {
+   if (new RegExp(String.raw`\b(?:const|let|var)\s+(?:\[[^\]]*\b${ss}\b|\{[^}]*\b${ss}\b|${ss}\b)|\(([^()]*\b)?${ss}\b[^()]*\)\s*=>`).test(Qs)) return !0;
+   const Fs = new Set(null !== (ws = fs.match(/[A-Za-z_$][\w$]*/g)) && void 0 !== ws ? ws : []),
+     vs = [...null !== (Ds = Ts.messages) && void 0 !== Ds ? Ds : [], ...null !== (Ks = Ts.calls) && void 0 !== Ks ? Ks : []].flatMap((ss => {
```

#### 2399. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24233` → after: `L24233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24233) · [Before (L24233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24233)

```diff
-   return [...oC.callbacks, ...null !== (KC = oC.functions) && void 0 !== KC ? KC : []].some((DC => {
+   return [...Ts.callbacks, ...null !== (ls = Ts.functions) && void 0 !== ls ? ls : []].some((Qs => {
```

#### 2400. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24235` → after: `L24235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24235) · [Before (L24235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24235)

```diff
-     return (LC.has(DC.name) || vC.includes(DC.name)) && ((null !== (lC = DC.params) && void 0 !== lC ? lC : []).includes(CC) || (null !== (oC = null === (aC = DC.body) || void 0 === aC ? void 0 : aC.locals) && void 0 !== oC ? oC : []).includes(CC))
+     return (Fs.has(Qs.name) || vs.includes(Qs.name)) && ((null !== (fs = Qs.params) && void 0 !== fs ? fs : []).includes(ss) || (null !== (Ts = null === (ws = Qs.body) || void 0 === ws ? void 0 : ws.locals) && void 0 !== Ts ? Ts : []).includes(ss))
```

#### 2401. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24262-L24263` → after: `L24262-L24263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24262-L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24262-L24263) · [Before (L24262-L24263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24262-L24263)

```diff
-   }(lC, PC), bC = Object.keys(zJ).filter((CC => zJ[CC].test(lC))), cC = LC.get(bC[0]), hC = null === vC ? function(CC, DC) {
-     const lC = [...CC.matchAll(new RegExp(String.raw`\b${DM}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((CC => {
+   }(fs, Ds), Us = Object.keys(oi).filter((ss => oi[ss].test(fs))), Hs = Fs.get(Us[0]), as = null === vs ? function(ss, Qs) {
+     const fs = [...ss.matchAll(new RegExp(String.raw`\b${su}\s+(?:the\s+|your\s+|their\s+)([a-z]+)\b(?!\s+(?:of|to)\b)`, "gi"))].flatMap((ss => {
```

#### 2402. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24280` → after: `L24280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24280) · [Before (L24280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24280)

```diff
-   } : 1 !== bC.length || void 0 === cC || 1 !== cC.size || YJ.test(lC) || NJ.test(lC) ? null !== hC ? {
+   } : 1 !== Us.length || void 0 === Hs || 1 !== Hs.size || Si.test(fs) || sV.test(fs) ? null !== as ? {
```

#### 2403. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24282` → after: `L24282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24282) · [Before (L24282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24282)

```diff
-     position: hC.position,
+     position: as.position,
```

#### 2404. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24284` → after: `L24284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24284) · [Before (L24284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24284)

```diff
-     event: hC.place
+     event: as.place
```

#### 2405. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24291` → after: `L24291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24291) · [Before (L24291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24291)

```diff
-   for (const iC of null !== (QC = null === aC || void 0 === aC ? void 0 : aC.codeLines) && void 0 !== QC ? QC : []) {
+   for (const ys of null !== (Os = null === ws || void 0 === ws ? void 0 : ws.codeLines) && void 0 !== Os ? Os : []) {
```

#### 2406. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24293` → after: `L24293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24293) · [Before (L24293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24293)

```diff
-     for (const CC of (0, VP.e)(iC, WJ, mJ)) KC.add(AO([CC[1], CC[2], CC[3]]))
+     for (const ss of (0, gD.f)(ys, bi, Wi)) ls.add(FV([ss[1], ss[2], ss[3]]))
```

#### 2407. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24303` → after: `L24303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24303) · [Before (L24303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24303)

```diff
-     (aC.length > 0 ? aC.every((lC => !vO(lC, CC, DC, oC))) : "event" === kC.source ? !KC.has(AO(lC)) && !hC.isAtEvent(Number(lC[0]), Number(lC[2])) : !KC.has(AO(lC)) && (null === rC || !LR(Number(lC[0]), Number(lC[2]), rC))) && yC.add(lC.join(", "))
+     (ws.length > 0 ? ws.every((fs => !HV(fs, ss, Qs, Ts))) : "event" === Bs.source ? !ls.has(FV(fs)) && !as.isAtEvent(Number(fs[0]), Number(fs[2])) : !ls.has(FV(fs)) && (null === As || !vn(Number(fs[0]), Number(fs[2]), As))) && Ms.add(fs.join(", "))
```

#### 2408. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24312-L24315` → after: `L24312-L24315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24312-L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24312-L24315) · [Before (L24312-L24315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24312-L24315)

```diff
-   const aC = new RegExp(String.raw`\bthe\s+(?:${oC.join("|")})\b`, "gi");
-   return CC.replace(DC ? aO : oO, (CC => CC.replace(aC, (CC => {
-     const DC = `the ${lC}`;
-     return CC === CC.toUpperCase() ? DC.toUpperCase() : /^The/.test(CC) ? `T${DC.slice(1)}` : DC
+   const ws = new RegExp(String.raw`\bthe\s+(?:${Ts.join("|")})\b`, "gi");
+   return ss.replace(Qs ? KV : DV, (ss => ss.replace(ws, (ss => {
+     const Qs = `the ${fs}`;
+     return ss === ss.toUpperCase() ? Qs.toUpperCase() : /^The/.test(ss) ? `T${Qs.slice(1)}` : Qs
```

#### 2409. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24344` → after: `L24344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24344) · [Before (L24344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24344)

```diff
-     nextChange: hC
+     nextChange: as
```

#### 2410. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24346-L24347` → after: `L24346-L24347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24346-L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24346-L24347) · [Before (L24346-L24347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24346-L24347)

```diff
-   if (null === hC || null === hC.code) return AC;
-   const kC = CX(hC),
+   if (null === as || null === as.code) return Ks;
+   const Bs = se(as),
```

#### 2411. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24349` → after: `L24349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24349) · [Before (L24349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24349)

```diff
-     rC = cO(hC.code, null !== (aC = hC.where) && void 0 !== aC ? aC : "", kC, DC, lC, oC, PC);
+     As = BV(as.code, null !== (ws = as.where) && void 0 !== ws ? ws : "", Bs, Qs, fs, Ts, Ds);
```

#### 2412. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24355` → after: `L24355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24355) · [Before (L24355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24355)

```diff
-       return `${arguments.length<=1?void 0:arguments[1]}${null!==(DC=arguments.length<=2?void 0:arguments[2])&&void 0!==DC?DC:""}${lC}${arguments.length<=4?void 0:arguments[4]}${oC}${arguments.length<=6?void 0:arguments[6]}${aC}${arguments.length<=8?void 0:arguments[8]}`
+       return `${arguments.length<=1?void 0:arguments[1]}${null!==(Qs=arguments.length<=2?void 0:arguments[2])&&void 0!==Qs?Qs:""}${fs}${arguments.length<=4?void 0:arguments[4]}${Ts}${arguments.length<=6?void 0:arguments[6]}${ws}${arguments.length<=8?void 0:arguments[8]}`
```

#### 2413. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24376` → after: `L24376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24376) · [Before (L24376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24376)

```diff
-     const CC = [...DC.playerText, ...(null !== (iC = DC.messages) && void 0 !== iC ? iC : []).map((CC => {
+     const ss = [...Qs.playerText, ...(null !== (ys = Qs.messages) && void 0 !== ys ? ys : []).map((ss => {
```

#### 2414. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24381-L24382` → after: `L24381-L24382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24381-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24381-L24382) · [Before (L24381-L24382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24381-L24382)

```diff
-       })), null !== (XC = null === lC || void 0 === lC ? void 0 : lC.gameText) && void 0 !== XC ? XC : ""].join("\n"),
-       oC = ["exit", "finish line", "finish"].filter((DC => !new RegExp(`\\b${DC.split(" ")[0]}`, "i").test(CC)));
+       })), null !== (es = null === fs || void 0 === fs ? void 0 : fs.gameText) && void 0 !== es ? es : ""].join("\n"),
+       Ts = ["exit", "finish line", "finish"].filter((Qs => !new RegExp(`\\b${Qs.split(" ")[0]}`, "i").test(ss)));
```

#### 2415. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24392` → after: `L24392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24392) · [Before (L24392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24392)

```diff
-   return 0 === QC.length ? AC : {
+   return 0 === Os.length ? Ks : {
```

#### 2416. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24413-L24418` → after: `L24413-L24418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24413-L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24413-L24418) · [Before (L24413-L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24413-L24418)

```diff
-     KC = null !== AC && AC.length >= 3 && !/^-?\d+$/.test(AC) ? AC : null,
-     LC = [...new Set([CC, aC, ...null === KC ? [] : [KC, KC.replace(/_/g, " ")]])].sort(((CC, DC) => DC.length - CC.length)).map(OP.j),
-     vC = null !== (DC = null === (lC = /(?:^|\s|:)(-?\d+)$/.exec(CC)) || void 0 === lC ? void 0 : lC[1]) && void 0 !== DC ? DC : null,
-     bC = null === vC ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,OP.j)(vC)}(?![\\w]|\\.\\d)`,
-     cC = `(${LC.join("|")})(?![\\w])${bC}`,
-     hC = {
+     ls = null !== Ks && Ks.length >= 3 && !/^-?\d+$/.test(Ks) ? Ks : null,
+     Fs = [...new Set([ss, ws, ...null === ls ? [] : [ls, ls.replace(/_/g, " ")]])].sort(((ss, Qs) => Qs.length - ss.length)).map(YD.i),
+     vs = null !== (Qs = null === (fs = /(?:^|\s|:)(-?\d+)$/.exec(ss)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== Qs ? Qs : null,
+     Us = null === vs ? "" : `|([A-Za-z][\\w-]*)\\s+${(0,YD.i)(vs)}(?![\\w]|\\.\\d)`,
+     Hs = `(${Fs.join("|")})(?![\\w])${Us}`,
+     as = {
```

#### 2417. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24422-L24424` → after: `L24422-L24424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24422-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24422-L24424) · [Before (L24422-L24424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24422-L24424)

```diff
-       parts: (0, OP.G)(CC),
-       atStart: new RegExp(`^(?:${cC})`, "i"),
-       anywhere: new RegExp(`(?:${cC})`, "gi")
+       parts: (0, YD.E)(ss),
+       atStart: new RegExp(`^(?:${Hs})`, "i"),
+       anywhere: new RegExp(`(?:${Hs})`, "gi")
```

#### 2418. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24426` → after: `L24426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24426) · [Before (L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24426)

```diff
-   return XO.set(CC, hC), hC
+   return NV.set(ss, as), as
```

#### 2419. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24457` → after: `L24457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24457) · [Before (L24457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24457)

```diff
-   for (const lC of (0, VP.e)(CC, DC.anywhere, QO)) {
+   for (const fs of (0, gD.f)(ss, Qs.anywhere, MV)) {
```

#### 2420. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24478` → after: `L24478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24478) · [Before (L24478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24478)

```diff
-   return [CC, ...DC.flowSteps].some((DC => DC.from === CC.from && (0, OP.G)(DC.to).some((CC => iO.test(CC)))))
+   return [ss, ...Qs.flowSteps].some((Qs => Qs.from === ss.from && (0, YD.E)(Qs.to).some((ss => nV.test(ss)))))
```

#### 2421. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24487` → after: `L24487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24487) · [Before (L24487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24487)

```diff
-   for (const lC of (0, VP.e)(CC, SO, (0, VP.l)("\\w.,"))) {
+   for (const fs of (0, gD.f)(ss, LV, (0, gD.l)("\\w.,"))) {
```

#### 2422. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24524` → after: `L24524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24524) · [Before (L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24524)

```diff
-   }(DC, CC)))))) && void 0 !== aC ? aC : null : 1 === lC.length && MO.test(DC) ? lC[0] : null
+   }(Qs, ss)))))) && void 0 !== ws ? ws : null : 1 === fs.length && pV.test(Qs) ? fs[0] : null
```

#### 2423. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24557` → after: `L24557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24557) · [Before (L24557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24557)

```diff
-   return null !== DC.word && null !== CC.number && EO(DC.word, CC) ? `${DC.word} ${CC.number}` : DC.isValue && null !== CC.value ? CC.value : CC.plain
+   return null !== Qs.word && null !== ss.number && GV(Qs.word, ss) ? `${Qs.word} ${ss.number}` : Qs.isValue && null !== ss.value ? ss.value : ss.plain
```

#### 2424. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24570` → after: `L24570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24570) · [Before (L24570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24570)

```diff
-   const AC = null === DC.to.number ? null : new RegExp(`^${(0,OP.j)(DC.to.number)}(?![\\w]|\\.\\d)`).exec(aC);
+   const Ks = null === Qs.to.number ? null : new RegExp(`^${(0,YD.i)(Qs.to.number)}(?![\\w]|\\.\\d)`).exec(ws);
```

#### 2425. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24595` → after: `L24595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24595) · [Before (L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24595)

```diff
-   for (const hC of CC.matchAll(eO)) {
+   for (const as of ss.matchAll(qV)) {
```

#### 2426. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24597` → after: `L24597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24597) · [Before (L24597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24597)

```diff
-     const [kC, QC, rC, yC, iC] = hC, XC = hC.index, RC = XC + kC.length;
+     const [Bs, Os, As, Ms, ys] = as, es = as.index, ns = es + Bs.length;
```

#### 2427. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24624` → after: `L24624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24624) · [Before (L24624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24624)

```diff
-       TC = null !== (LC = null !== (vC = IO(UC, EC, ZC)) && void 0 !== vC ? vC : IO(UC, EC, zO(ZC, SC))) && void 0 !== LC ? LC : BC && 1 === ZC.length && 0 === UO(UC).length ? ZC[0] : null;
+       us = null !== (Fs = null !== (vs = xV(rs, Ns, ts)) && void 0 !== vs ? vs : xV(rs, Ns, oV(ts, Zs))) && void 0 !== Fs ? Fs : Ls && 1 === ts.length && 0 === rV(rs).length ? ts[0] : null;
```

#### 2428. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24634-L24635` → after: `L24634-L24635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24634-L24635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24634-L24635) · [Before (L24634-L24635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24634-L24635)

```diff
-     })), IC = mO(WO(null === QC || void 0 === QC ? void 0 : QC.toLowerCase(), rC, yC), oC), eC = XC + kC.indexOf(yC) - (null !== (bC = null === nC || void 0 === nC || null === (cC = nC[1]) || void 0 === cC ? void 0 : cC.length) && void 0 !== bC ? bC : 0);
-     let qC = `${IC} `,
+     })), xs = WV(bV(null === Os || void 0 === Os ? void 0 : Os.toLowerCase(), As, Ms), Ts), qs = es + Bs.indexOf(Ms) - (null !== (Us = null === Gs || void 0 === Gs || null === (Hs = Gs[1]) || void 0 === Hs ? void 0 : Hs.length) && void 0 !== Us ? Us : 0);
+     let ms = `${xs} `,
```

#### 2429. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24638` → after: `L24638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24638) · [Before (L24638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24638)

```diff
-     if (null !== MC) qC = `${IC} ${MC.text} after ${jC.slice(0,dC.length)}`, tC = RC + uC.length + dC.length + MC.length, FC = tC;
+     if (null !== ps) ms = `${xs} ${ps.text} after ${hs.slice(0,Is.length)}`, is = ns + ks.length + Is.length + ps.length, Vs = is;
```

#### 2430. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24645` → after: `L24645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24645) · [Before (L24645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24645)

```diff
-         qC = `${IC} ${DC.slice(lC[0].length,lC[0].length+oC.length)} after ${CC}`, tC = RC + CC.length + lC[0].length + oC.length, FC = tC
+         ms = `${xs} ${Qs.slice(fs[0].length,fs[0].length+Ts.length)} after ${ss}`, is = ns + ss.length + fs[0].length + Ts.length, Vs = is
```

#### 2431. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24648` → after: `L24648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24648) · [Before (L24648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24648)

```diff
-         qC = `${IC} ${/^[a-z][a-z_]*$/.test(CC)&&new RegExp(`\\bthe\\s+${(0,OP.j)(CC)}\\b`,"i").test(UC)?"the ":""}${CC} after `, tC = RC
+         ms = `${xs} ${/^[a-z][a-z_]*$/.test(ss)&&new RegExp(`\\bthe\\s+${(0,YD.i)(ss)}\\b`,"i").test(rs)?"the ":""}${ss} after `, is = ns
```

#### 2432. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24666` → after: `L24666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24666) · [Before (L24666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24666)

```diff
-       const [hC, kC] = cC, QC = cC.index, rC = QC + hC.length, yC = hj(CC, QC);
+       const [as, Bs] = Hs, Os = Hs.index, As = Os + as.length, Ms = Hk(ss, Os);
```

#### 2433. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24674` → after: `L24674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24674) · [Before (L24674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24674)

```diff
-         nC = null === RC ? IO(yC, XC, EC) : null !== (LC = DC.find((CC => xC.some((DC => dO(DC, CC)))))) && void 0 !== LC ? LC : null;
+         Gs = null === ns ? xV(Ms, es, Ns) : null !== (Fs = Qs.find((ss => cs.some((Qs => IV(Qs, ss)))))) && void 0 !== Fs ? Fs : null;
```

#### 2434. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24677-L24679` → after: `L24677-L24679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24677-L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24677-L24679) · [Before (L24677-L24679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24677-L24679)

```diff
-         uC = /[_:]/.test(nC.to.plain) ? `\`${nC.step.to}\`` : nC.to.plain,
-         jC = `${mO(WO(void 0,void 0,kC),oC)} ${null===wC?uC:fO(nC.to,wC)}`,
-         SC = QC - (null !== (vC = null === RC || void 0 === RC || null === (bC = RC[1]) || void 0 === bC ? void 0 : bC.length) && void 0 !== vC ? vC : 0);
+         ks = /[_:]/.test(Gs.to.plain) ? `\`${Gs.step.to}\`` : Gs.to.plain,
+         hs = `${WV(bV(void 0,void 0,Bs),Ts)} ${null===Cs?ks:XV(Gs.to,Cs)}`,
+         Zs = Os - (null !== (vs = null === ns || void 0 === ns || null === (Us = ns[1]) || void 0 === Us ? void 0 : Us.length) && void 0 !== vs ? vs : 0);
```

#### 2435. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24691` → after: `L24691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24691) · [Before (L24691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24691)

```diff
-     const lC = (0, VP.e)(CC, DC.from.anywhere, QO).at(-1);
+     const fs = (0, gD.f)(ss, Qs.from.anywhere, MV).at(-1);
```

#### 2436. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24716` → after: `L24716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24716) · [Before (L24716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24716)

```diff
-         cC = CV.test((0, VP.y)((0, VP.y)(LC, aC.to.anywhere, QO, rO), aC.from.anywhere, QO, rO));
+         Hs = fE.test((0, gD.t)((0, gD.t)(Fs, ws.to.anywhere, MV, yV), ws.from.anywhere, MV, yV));
```

#### 2437. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24718-L24719` → after: `L24718-L24719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24718-L24719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24718-L24719) · [Before (L24718-L24719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24718-L24719)

```diff
-       const hC = CC => DC.flowSteps.some((DC => DC.from === CC && DC.to === aC.step.to || DC.from === aC.step.to && DC.to === CC)),
-         kC = DC.flowSteps.filter((CC => CC.from === aC.step.from && CC.to !== aC.step.to && CC.share >= pO && !hC(CC.to))).sort(((CC, DC) => DC.share - CC.share))[0];
+       const as = ss => Qs.flowSteps.some((Qs => Qs.from === ss && Qs.to === ws.step.to || Qs.from === ws.step.to && Qs.to === ss)),
+         Bs = Qs.flowSteps.filter((ss => ss.from === ws.step.from && ss.to !== ws.step.to && ss.share >= QE && !as(ss.to))).sort(((ss, Qs) => Qs.share - ss.share))[0];
```

#### 2438. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24740` → after: `L24740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24740) · [Before (L24740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24740)

```diff
-   return `${DC[1]}${lC.charAt(0).toUpperCase()}${lC.slice(1)}`
+   return `${Qs[1]}${fs.charAt(0).toUpperCase()}${fs.slice(1)}`
```

#### 2439. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24769` → after: `L24769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24769) · [Before (L24769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24769)

```diff
-           lC.push(`- ${CC.join(" ")}`), DC++
+           fs.push(`- ${ss.join(" ")}`), Qs++
```

#### 2440. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24778` → after: `L24778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24778) · [Before (L24778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24778)

```diff
-     layout: 0 === DC ? CC : {
+     layout: 0 === Qs ? ss : {
```

#### 2441. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24791` → after: `L24791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24791) · [Before (L24791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24791)

```diff
-       markdown: `${lC.join("\n")}${DC}${CC.markdown}`.trim()
+       markdown: `${fs.join("\n")}${Qs}${ss.markdown}`.trim()
```

#### 2442. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24818` → after: `L24818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24818) · [Before (L24818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24818)

```diff
-   const DC = (0, OP.o)(CC, LV - 1),
+   const Qs = (0, YD.p)(ss, UE - 1),
```

#### 2443. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24820` → after: `L24820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24820) · [Before (L24820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24820)

```diff
-   return `${(lC>LV/2?DC.slice(0,lC):DC).replace(/[\s,.;:!?-]+$/,"")}\u2026`
+   return `${(fs>UE/2?Qs.slice(0,fs):Qs).replace(/[\s,.;:!?-]+$/,"")}\u2026`
```

#### 2444. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24844` → after: `L24844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24844) · [Before (L24844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24844)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${cV}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wave\s+(?:starts|begin … [truncated]
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:(?:at|on|for|in|during)\s+(?:the\s+(?:start|beginning)\s+of\s+)?|(?:when|as)\s+)wave(?:_start)?\s*:?\s*(\d{1,3})${BE}(?:\s+(?:starts|begins|start|begin))?|(?:when|as)\s+(?:a|each|every|the)\s+(?:new\s+)?wave\s+(?:starts|begin … [truncated]
```

#### 2445. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24856` → after: `L24856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24856) · [Before (L24856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24856)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${bV}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${cV}(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:at|on|after|upon)\s+(?:reaching\s+|saving\s+)?|when\s+${aE}?(?:reach(?:es)?|saves?|gets?\s+to)\s+)(?:the\s+)?checkpoint\s*:?\s*(\d{1,3})${BE}(?!\w)\s*`, "i"),
```

#### 2446. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24868` → after: `L24868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24868) · [Before (L24868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24868)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${bV}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${bV}dies?)(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${aE}(?:dies|die)|(?:on|after|upon)\s+(?:each\s+|every\s+|a\s+|their\s+)?death|after\s+(?:they\s+)?(?:die|dying)|each\s+time\s+${aE}dies?)(?!\w)\s*`, "i"),
```

#### 2447. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24881` → after: `L24881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24881) · [Before (L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24881)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${bV}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:(?:on|after|for)\s+(?:each|every|a)\s+kill|when\s+${aE}(?:gets?\s+a\s+kill|kills?\s+(?:someone|another\s+player|a\s+player)))(?!\w)\s*`, "i"),
```

#### 2448. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24893` → after: `L24893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24893) · [Before (L24893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24893)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${bV}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${aE}(?:wins?|finish(?:es)?|escapes?)|(?:on|after|at)\s+(?:the\s+)?(?:win|finish(?:\s+line)?|victory))(?!\w)\s*`, "i"),
```

#### 2449. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24905` → after: `L24905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24905) · [Before (L24905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24905)

```diff
-   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${bV}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
+   ideaPlace: new RegExp(String.raw`^(?:right\s+)?(?:when\s+${aE}(?:buys?|purchases?)\s+(?:something|anything|an\s+item)|(?:on|after)\s+(?:each\s+|every\s+|a\s+)?(?:purchase|buying))(?!\w)\s*`, "i"),
```

#### 2450. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24915` → after: `L24915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24915) · [Before (L24915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24915)

```diff
-   return /[|&?=<>!,]/.test(DC) ? `(${DC})` : DC
+   return /[|&?=<>!,]/.test(Qs) ? `(${Qs})` : Qs
```

#### 2451. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24921` → after: `L24921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24921) · [Before (L24921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24921)

```diff
-   return null !== (DC = null !== (lC = null === (oC = /^(.+)\.toString\(\)$/.exec(PC)) || void 0 === oC ? void 0 : oC[1]) && void 0 !== lC ? lC : null === (aC = /^String\((.+)\)$/.exec(PC)) || void 0 === aC ? void 0 : aC[1]) && void 0 !== DC ? DC : CC
+   return null !== (Qs = null !== (fs = null === (Ts = /^(.+)\.toString\(\)$/.exec(Ds)) || void 0 === Ts ? void 0 : Ts[1]) && void 0 !== fs ? fs : null === (ws = /^String\((.+)\)$/.exec(Ds)) || void 0 === ws ? void 0 : ws[1]) && void 0 !== Qs ? Qs : ss
```

#### 2452. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24931` → after: `L24931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24931) · [Before (L24931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24931)

```diff
-     return "literal" in lC && new RegExp(String.raw`\b${DC}\s*[:#]?\s*$`, "i").test(lC.literal) && void 0 !== aC && "code" in aC
+     return "literal" in fs && new RegExp(String.raw`\b${Qs}\s*[:#]?\s*$`, "i").test(fs.literal) && void 0 !== ws && "code" in ws
```

#### 2453. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24956` → after: `L24956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24956) · [Before (L24956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24956)

```diff
-   if (NM(aC) && /\p{L}{2}/u.test(aC)) return `"${hV(aC)}"`;
+   if (Pu(ws) && /\p{L}{2}/u.test(ws)) return `"${OE(ws)}"`;
```

#### 2454. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24960` → after: `L24960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24960) · [Before (L24960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24960)

```diff
-   }(PC) ? `\`${PC}\`` : null
+   }(Ds) ? `\`${Ds}\`` : null
```

#### 2455. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24965` → after: `L24965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24965) · [Before (L24965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24965)

```diff
-   const aC = (null !== (oC = CC.messages) && void 0 !== oC ? oC : []).filter((CC => DC.isMessage(CC) && (null === lC || kV(CC.where).includes(lC)))),
+   const ws = (null !== (Ts = ss.messages) && void 0 !== Ts ? Ts : []).filter((ss => Qs.isMessage(ss) && (null === fs || AE(ss.where).includes(fs)))),
```

#### 2456. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24987` → after: `L24987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24987) · [Before (L24987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24987)

```diff
-                   '"' === AC || "'" === AC ? oC = AC : "([{".includes(AC) ? lC++ : ")]}".includes(AC) ? lC-- : "+" === AC && 0 === lC && (DC.push(CC.slice(aC, PC).trim()), aC = PC + 1)
+                   '"' === Ks || "'" === Ks ? Ts = Ks : "([{".includes(Ks) ? fs++ : ")]}".includes(Ks) ? fs-- : "+" === Ks && 0 === fs && (Qs.push(ss.slice(ws, Ds).trim()), ws = Ds + 1)
```

#### 2457. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24990` → after: `L24990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24990) · [Before (L24990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24990)

```diff
-               return DC.push(CC.slice(aC).trim()), DC.every((CC => "" !== CC)) ? DC : null
+               return Qs.push(ss.slice(ws).trim()), Qs.every((ss => "" !== ss)) ? Qs : null
```

#### 2458. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L24998-L24999` → after: `L24998-L24999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R24998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L24998-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L24998-L24999) · [Before (L24998-L24999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L24998-L24999)

```diff
-             }))) && void 0 !== DC ? DC : null
-           }(null !== (lC = null === oC || void 0 === oC ? void 0 : oC[1]) && void 0 !== lC ? lC : DC);
+             }))) && void 0 !== Qs ? Qs : null
+           }(null !== (fs = null === Ts || void 0 === Ts ? void 0 : Ts[1]) && void 0 !== fs ? fs : Qs);
```

#### 2459. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25011` → after: `L25011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25011) · [Before (L25011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25011)

```diff
-       } = AC[0], bC = oC.indexOf(KC, aC[0].length), cC = null !== (DC = null === (lC = /["']/.exec(KC)) || void 0 === lC ? void 0 : lC[0]) && void 0 !== DC ? DC : '"';
+       } = Ks[0], Us = Ts.indexOf(ls, ws[0].length), Hs = null !== (Qs = null === (fs = /["']/.exec(ls)) || void 0 === fs ? void 0 : fs[0]) && void 0 !== Qs ? Qs : '"';
```

#### 2460. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25030` → after: `L25030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25030) · [Before (L25030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25030)

```diff
-   return new Set([...CC.callbacks, ...null !== (DC = CC.functions) && void 0 !== DC ? DC : []].map((CC => {
+   return new Set([...ss.callbacks, ...null !== (Qs = ss.functions) && void 0 !== Qs ? Qs : []].map((ss => {
```

#### 2461. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25045` → after: `L25045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25045) · [Before (L25045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25045)

```diff
-   if (null === oC || null === aC || OI.test(null !== (lC = aC[1]) && void 0 !== lC ? lC : "") || SV.test(oC.text)) return null;
+   if (null === Ts || null === ws || iI.test(null !== (fs = ws[1]) && void 0 !== fs ? fs : "") || LE.test(Ts.text)) return null;
```

#### 2462. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25060` → after: `L25060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25060) · [Before (L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25060)

```diff
-       const aC = null !== (DC = null === (lC = CC.ideaPlace) || void 0 === lC ? void 0 : lC.exec(AC)) && void 0 !== DC ? DC : null;
+       const ws = null !== (Qs = null === (fs = ss.ideaPlace) || void 0 === fs ? void 0 : fs.exec(Ks)) && void 0 !== Qs ? Qs : null;
```

#### 2463. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25063` → after: `L25063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25063) · [Before (L25063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25063)

```diff
-         number: null !== (oC = aC[1]) && void 0 !== oC ? oC : null,
+         number: null !== (Ts = ws[1]) && void 0 !== Ts ? Ts : null,
```

#### 2464. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25078-L25079` → after: `L25078-L25079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25078-L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25078-L25079) · [Before (L25078-L25079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25078-L25079)

```diff
-     number: hC
-   } = KC, kC = null === cC.numberWord ? -1 : RV(bC.read.parts, cC.numberWord), QC = xV(bC.read, kC, hC, DC);
+     number: as
+   } = ls, Bs = null === Hs.numberWord ? -1 : cE(Us.read.parts, Hs.numberWord), Os = jE(Us.read, Bs, as, Qs);
```

#### 2465. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25081-L25083` → after: `L25081-L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25081-L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25081-L25083) · [Before (L25081-L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25081-L25083)

```diff
-   const rC = null === hC ? "" : `at ${cC.numberWord} ${hC} `,
-     yC = `hange your ${cC.noun} message (${QC}) so ${rC}it also ${vC.verb} ${vC.after}`;
-   return `${oC.head}${/^[A-Z]/.test(oC.text)?"C":"c"}${yC}`
+   const As = null === as ? "" : `at ${Hs.numberWord} ${as} `,
+     Ms = `hange your ${Hs.noun} message (${Os}) so ${As}it also ${vs.verb} ${vs.after}`;
+   return `${Ts.head}${/^[A-Z]/.test(Ts.text)?"C":"c"}${Ms}`
```

#### 2466. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25105` → after: `L25105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25105) · [Before (L25105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25105)

```diff
-     hC = [...bC.matchAll(/[A-Za-z_$][\w$]*/g)].flatMap((CC => {
+     as = [...Us.matchAll(/[A-Za-z_$][\w$]*/g)].flatMap((ss => {
```

#### 2467. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25143` → after: `L25143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25143) · [Before (L25143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25143)

```diff
-         player: "broadcastMessage" === PC[3] ? null : null !== (DC = AC[0]) && void 0 !== DC ? DC : null,
+         player: "broadcastMessage" === Ds[3] ? null : null !== (Qs = Ks[0]) && void 0 !== Qs ? Qs : null,
```

#### 2468. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25145` → after: `L25145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25145) · [Before (L25145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25145)

```diff
-         condition: null !== (lC = PC[2]) && void 0 !== lC ? lC : null,
+         condition: null !== (fs = Ds[2]) && void 0 !== fs ? fs : null,
```

#### 2469. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25149-L25150` → after: `L25149-L25150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25149-L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25149-L25150) · [Before (L25149-L25150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25149-L25150)

```diff
-   if (0 === hC.length || null === QC || /\b(?:replace|instead)\b/i.test(bC)) return null;
-   const rC = hC[hC.length - 1],
+   if (0 === as.length || null === Os || /\b(?:replace|instead)\b/i.test(Us)) return null;
+   const As = as[as.length - 1],
```

#### 2470. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25154-L25155` → after: `L25154-L25155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25154-L25155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25154-L25155) · [Before (L25154-L25155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25154-L25155)

```diff
-       const oC = null === CC.mention ? "join" === CC.kind && "onPlayerJoin" === rC : CC.mention.test(yC),
-         aC = (null !== (lC = DC.messages) && void 0 !== lC ? lC : []).filter((DC => CC.isMessage(DC) && kV(DC.where).includes(rC)));
+       const Ts = null === ss.mention ? "join" === ss.kind && "onPlayerJoin" === As : ss.mention.test(Ms),
+         ws = (null !== (fs = Qs.messages) && void 0 !== fs ? fs : []).filter((Qs => ss.isMessage(Qs) && AE(Qs.where).includes(As)));
```

#### 2471. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25179-L25180` → after: `L25179-L25180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25179-L25180) · [Before (L25179-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25179-L25180)

```diff
-     jC = null !== RC.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${RC.numberWord}s?\b`, "i").test(yC),
-     SC = null === RC.numberWord || jC ? new Set : new Set((0, OP.r)(yC).filter((CC => !/\d\s*%/.test(CC))).flatMap((CC => [...CC.matchAll(new RegExp(String.raw`\b${RC.numberWord}\s*:?\s*(\d{1,3})\b${cV}`, "gi"))].map((CC => CC[1])))));
+     hs = null !== ns.numberWord && new RegExp(String.raw`\b(?:each|every|all)\s+(?:new\s+)?${ns.numberWord}s?\b`, "i").test(Ms),
+     Zs = null === ns.numberWord || hs ? new Set : new Set((0, YD.r)(Ms).filter((ss => !/\d\s*%/.test(ss))).flatMap((ss => [...ss.matchAll(new RegExp(String.raw`\b${ns.numberWord}\s*:?\s*(\d{1,3})\b${BE}`, "gi"))].map((ss => ss[1])))));
```

#### 2472. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25182` → after: `L25182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25182) · [Before (L25182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25182)

```diff
-   const BC = null !== (lC = null === uC || void 0 === uC ? void 0 : uC[2]) && void 0 !== lC ? lC : 1 === SC.size ? [...SC][0] : null;
+   const Ls = null !== (fs = null === ks || void 0 === ks ? void 0 : ks[2]) && void 0 !== fs ? fs : 1 === Zs.size ? [...Zs][0] : null;
```

#### 2473. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25191` → after: `L25191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25191) · [Before (L25191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25191)

```diff
-   })) && TV.test(CC), dC = null !== (oC = RC.mention) && void 0 !== oC ? oC : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
+   })) && uE.test(ss), Is = null !== (Ts = ns.mention) && void 0 !== Ts ? Ts : /\bjoin(?:s|ed|ing)?\b|\bonPlayerJoin\b/i;
```

#### 2474. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25195-L25197` → after: `L25195-L25197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25195-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25195-L25197) · [Before (L25195-L25197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25195-L25197)

```diff
-         lC = null === DC ? CC : CC.slice(DC[0].length),
-         oC = (null === DC ? (0, VP.B)(lC, /\s+(?=[A-Z`"])/g, (0, VP.v)(".!?")) : [lC]).some((CC => {
-           const DC = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(CC) ? `${MC} ${CC}` : CC;
+         fs = null === Qs ? ss : ss.slice(Qs[0].length),
+         Ts = (null === Qs ? (0, gD.v)(fs, /\s+(?=[A-Z`"])/g, (0, gD.s)(".!?")) : [fs]).some((ss => {
+           const Qs = /^(?:at|in|inside)\s+(?:that|this|the\s+same)\b/i.test(ss) ? `${ps} ${ss}` : ss;
```

#### 2475. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25211` → after: `L25211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25211) · [Before (L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25211)

```diff
-           literal: `${oC}${/[.!?]$/.test(oC)||""===oC?" ":". "}${DC}`
+           literal: `${Ts}${/[.!?]$/.test(Ts)||""===Ts?" ":". "}${Qs}`
```

#### 2476. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25215` → after: `L25215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25215) · [Before (L25215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25215)

```diff
-         literal: `. ${DC}`
+         literal: `. ${Qs}`
```

#### 2477. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25226` → after: `L25226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25226) · [Before (L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25226)

```diff
-       return lC.map((CC => "literal" in CC ? (0, OP.V)(CC.literal, DC) : CC.code)).join(" + ")
+       return fs.map((ss => "literal" in ss ? (0, YD.W)(ss.literal, Qs) : ss.code)).join(" + ")
```

#### 2478. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25228-L25229` → after: `L25228-L25229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25228-L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25228-L25229) · [Before (L25228-L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25228-L25229)

```diff
-     FC = `${ZC.line.slice(0,ZC.start)}${ZC.isList?`[${tC}]`:tC}${ZC.line.slice(ZC.end)}`,
-     JC = null === BC ? kC.map((CC => CC === QC.line ? `${QC.indent}${FC}` : CC)) : [`${QC.indent}if (${null!==(aC=null===(PC=QC.condition)||void 0===PC?void 0:PC.trim())&&void 0!==aC?aC:`${yV(iV(wC))} === ${BC}`}) ${FC}`, `${QC.indent}else ${ZC.line}`],
+     Vs = `${ts.line.slice(0,ts.start)}${ts.isList?`[${is}]`:is}${ts.line.slice(ts.end)}`,
+     Es = null === Ls ? Bs.map((ss => ss === Os.line ? `${Os.indent}${Vs}` : ss)) : [`${Os.indent}if (${null!==(ws=null===(Ds=Os.condition)||void 0===Ds?void 0:Ds.trim())&&void 0!==ws?ws:`${eE(nE(Cs))} === ${Ls}`}) ${Vs}`, `${Os.indent}else ${ts.line}`],
```

#### 2479. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25231` → after: `L25231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25231) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25231)

```diff
-     VC = IC ? `Change your ${RC.noun} message (${sC}) to "${QC.words}"${OC}` : `Change your ${RC.noun} message (${sC}) so ${null===BC?"":`at ${RC.numberWord} ${BC} `}it also says "${QC.words}"${OC}`,
+     Ys = xs ? `Change your ${ns.noun} message (${ds}) to "${Os.words}"${zs}` : `Change your ${ns.noun} message (${ds}) so ${null===Ls?"":`at ${ns.numberWord} ${Ls} `}it also says "${Os.words}"${zs}`,
```

#### 2480. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25250` → after: `L25250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25250) · [Before (L25250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25250)

```diff
-   const oC = null !== (lC = null === DC || void 0 === DC ? void 0 : DC.messages) && void 0 !== lC ? lC : [];
+   const Ts = null !== (fs = null === Qs || void 0 === Qs ? void 0 : Qs.messages) && void 0 !== fs ? fs : [];
```

#### 2481. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25275` → after: `L25275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25275) · [Before (L25275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25275)

```diff
-     return tV(null !== aC && void 0 !== aC ? aC : PC, void 0 === AC ? LC ? "players coming back" : "keeping players" : LC ? "how many players come back" : "how many players stay")
+     return iE(null !== ws && void 0 !== ws ? ws : Ds, void 0 === Ks ? Fs ? "players coming back" : "keeping players" : Fs ? "how many players come back" : "how many players stay")
```

#### 2482. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25289-L25290` → after: `L25289-L25290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25289-L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25289-L25290) · [Before (L25289-L25290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25289-L25290)

```diff
-       const aC = null !== (lC = CC.match(VV)) && void 0 !== lC ? lC : [],
-         PC = null !== (oC = DC.match(VV)) && void 0 !== oC ? oC : [],
+       const ws = null !== (fs = ss.match(YE)) && void 0 !== fs ? fs : [],
+         Ds = null !== (Ts = Qs.match(YE)) && void 0 !== Ts ? Ts : [],
```

#### 2483. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25303` → after: `L25303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25303) · [Before (L25303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25303)

```diff
-       return "" === LC ? KC : [...KC, LC]
+       return "" === Fs ? ls : [...ls, Fs]
```

#### 2484. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25318` → after: `L25318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25318) · [Before (L25318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25318)

```diff
-     dataFacts: hC,
+     dataFacts: as,
```

#### 2485. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25328` → after: `L25328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25328) · [Before (L25328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25328)

```diff
-       aC.set(bC.name, (null !== (PC = aC.get(bC.name)) && void 0 !== PC ? PC : 0) + 1)
+       ws.set(Us.name, (null !== (Ds = ws.get(Us.name)) && void 0 !== Ds ? Ds : 0) + 1)
```

#### 2486. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25335-L25337` → after: `L25335-L25337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25335-L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25335-L25337) · [Before (L25335-L25337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25335-L25337)

```diff
-         cC = (0, OP.A)(bC.name),
-         hC = null !== (AC = bC.usedIn) && void 0 !== AC ? AC : "",
-         kC = void 0 === PC ? null : null !== (KC = ih(PC)) && void 0 !== KC ? KC : null;
+         Hs = (0, YD.x)(Us.name),
+         as = null !== (Ks = Us.usedIn) && void 0 !== Ks ? Ks : "",
+         Bs = void 0 === Ds ? null : null !== (ls = Na(Ds)) && void 0 !== ls ? ls : null;
```

#### 2487. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25339` → after: `L25339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25339) · [Before (L25339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25339)

```diff
-       if (null === QC && null !== CC && (QC = Os(bC.name, hC, CC, cC)), null === QC) continue;
+       if (null === Os && null !== ss && (Os = mL(Us.name, as, ss, Hs)), null === Os) continue;
```

#### 2488. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25344` → after: `L25344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25344) · [Before (L25344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25344)

```diff
-         value: null !== (LC = null === PC || void 0 === PC ? void 0 : PC.value) && void 0 !== LC ? LC : CC,
+         value: null !== (Fs = null === Ds || void 0 === Ds ? void 0 : Ds.value) && void 0 !== Fs ? Fs : ss,
```

#### 2489. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25346` → after: `L25346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25346) · [Before (L25346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25346)

```diff
-         codeKind: null === rC ? kC : null,
+         codeKind: null === As ? Bs : null,
```

#### 2490. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25348-L25349` → after: `L25348-L25349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25348-L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25348-L25349) · [Before (L25348-L25349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25348-L25349)

```diff
-         hazard: null !== (vC = null === rC || void 0 === rC ? void 0 : rC.hazard) && void 0 !== vC ? vC : null,
-         usedIn: hC
+         hazard: null !== (vs = null === As || void 0 === As ? void 0 : As.hazard) && void 0 !== vs ? vs : null,
+         usedIn: as
```

#### 2491. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25356` → after: `L25356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25356) · [Before (L25356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25356)

```diff
-   }(PC), rC), XC = gh(QB(PC), rC), RC = null !== (lC = null === AC || void 0 === AC ? void 0 : AC.places) && void 0 !== lC ? lC : OV, EC = null !== (oC = null === LC || void 0 === LC ? void 0 : LC.grounds) && void 0 !== oC ? oC : null, xC = (() => {
+   }(Ds), As), es = oa(OZ(Ds), As), ns = null !== (fs = null === Ks || void 0 === Ks ? void 0 : Ks.places) && void 0 !== fs ? fs : zE, Ns = null !== (Ts = null === Fs || void 0 === Fs ? void 0 : Fs.grounds) && void 0 !== Ts ? Ts : null, cs = (() => {
```

#### 2492. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25377` → after: `L25377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25377) · [Before (L25377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25377)

```diff
-             const DC = (null !== (aC = oC.get(CC.name)) && void 0 !== aC ? aC : []).filter((CC => JSON.stringify(CC.selection) !== JSON.stringify(yC.selection)));
+             const Qs = (null !== (ws = Ts.get(ss.name)) && void 0 !== ws ? ws : []).filter((ss => JSON.stringify(ss.selection) !== JSON.stringify(Ms.selection)));
```

#### 2493. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25389` → after: `L25389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25389) · [Before (L25389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25389)

```diff
-         const [AC, [KC]] = PC[0], LC = new RegExp(`${(0,OP.j)(AC)}(?![\\w$])`);
+         const [Ks, [ls]] = Ds[0], Fs = new RegExp(`${(0,YD.i)(Ks)}(?![\\w$])`);
```

#### 2494. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25394` → after: `L25394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25394) · [Before (L25394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25394)

```diff
-           var hC, kC, QC, rC;
+           var as, Bs, Os, As;
```

#### 2495. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25403` → after: `L25403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25403) · [Before (L25403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25403)

```diff
-           if (vC || !bC || /^\s*[#|]/.test(iC) || nX.test(iC) || 0 === (0, VP.e)(iC.replace(/\[\[[^\]\n]+\]\]/g, " "), LC, VP.o).length) continue;
+           if (vs || !Us || /^\s*[#|]/.test(ys) || Ge.test(ys) || 0 === (0, gD.f)(ys.replace(/\[\[[^\]\n]+\]\]/g, " "), Fs, gD.n).length) continue;
```

#### 2496. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25408` → after: `L25408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25408) · [Before (L25408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25408)

```diff
-           const DC = null !== (hC = null === (kC = xX.exec(iC)) || void 0 === kC ? void 0 : kC[0].length) && void 0 !== hC ? hC : 0,
+           const Qs = null !== (as = null === (Bs = ce.exec(ys)) || void 0 === Bs ? void 0 : Bs[0].length) && void 0 !== as ? as : 0,
```

#### 2497. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25416` → after: `L25416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25416) · [Before (L25416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25416)

```diff
-             PC = aC + (null !== (QC = null === (rC = US.exec(iC.slice(aC))) || void 0 === rC ? void 0 : rC[0].length) && void 0 !== QC ? QC : 0),
+             Ds = ws + (null !== (Os = null === (As = th.exec(ys.slice(ws))) || void 0 === As ? void 0 : As[0].length) && void 0 !== Os ? Os : 0),
```

#### 2498. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25418-L25419` → after: `L25418-L25419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25418-L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25418-L25419) · [Before (L25418-L25419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25418-L25419)

```diff
-             XC = `${TS(KC)} [[Heatmap]].`;
-           return cC[yC] = `${iC.slice(0,PC)}${AC} ${XC}${iC.slice(PC)}`, {
+             es = `${Jh(ls)} [[Heatmap]].`;
+           return Hs[Ms] = `${ys.slice(0,Ds)}${Ks} ${es}${ys.slice(Ds)}`, {
```

#### 2499. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25435` → after: `L25435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25435) · [Before (L25435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25435)

```diff
-       }(LC.markdown, [...null !== hC && void 0 !== hC ? hC : [], ...null !== kC && void 0 !== kC ? kC : []], PC);
+       }(Fs.markdown, [...null !== as && void 0 !== as ? as : [], ...null !== Bs && void 0 !== Bs ? Bs : []], Ds);
```

#### 2500. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25443-L25445` → after: `L25443-L25445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25443-L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25443-L25445) · [Before (L25443-L25445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25443-L25445)

```diff
-     const CC = [...(null !== cC && void 0 !== cC ? cC : []).flatMap((CC => [CC.reason, CC.typical])), ...xC.repairs.map((CC => CC.to))];
-     return Mi(vC, null === bC ? CC : [bC.change, ...CC])
-   })(), wC = new Set((null !== cC && void 0 !== cC ? cC : []).flatMap((CC => "good" === CC.verdict ? [CC.key] : []))), uC = xy(KC), jC = Fj(EC, PC), SC = xC.markdown, BC = null === LC ? SC : aJ(SC, LC, wC, "young" === KC, nC).markdown, sC = uC ? kj(BC, (ZC = AC, null === ZC ? []  … [truncated]
+     const ss = [...(null !== Hs && void 0 !== Hs ? Hs : []).flatMap((ss => [ss.reason, ss.typical])), ...cs.repairs.map((ss => ss.to))];
+     return Iy(vs, null === Us ? ss : [Us.change, ...ss])
+   })(), Cs = new Set((null !== Hs && void 0 !== Hs ? Hs : []).flatMap((ss => "good" === ss.verdict ? [ss.key] : []))), ks = jM(ls), hs = qk(Ns, Ds), Zs = cs.markdown, Ls = null === Fs ? Zs : wi(Zs, Fs, Cs, "young" === ls, Gs).markdown, ds = ks ? ak(Ls, (ts = Ks, null === ts ? []  … [truncated]
```

#### 2501. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25464` → after: `L25464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25464) · [Before (L25464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25464)

```diff
-         markdown: 0 === aC.length ? CC : PC,
+         markdown: 0 === ws.length ? ss : Ds,
```

#### 2502. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25493` → after: `L25493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25493) · [Before (L25493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25493)

```diff
-         return `${CC.slice(0,aC.end)}${AC}${CC.slice(PC)}`
+         return `${ss.slice(0,ws.end)}${Ks}${ss.slice(Ds)}`
```

#### 2503. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25531` → after: `L25531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25531) · [Before (L25531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25531)

```diff
-         markdown: 0 === DC.length ? CC : lC,
+         markdown: 0 === Qs.length ? ss : fs,
```

#### 2504. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25548` → after: `L25548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25548) · [Before (L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25548)

```diff
-           const DC = `the ${CC}`;
+           const Qs = `the ${ss}`;
```

#### 2505. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25559` → after: `L25559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25559) · [Before (L25559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25559)

```diff
-         of lC) aC = (0, VP.y)(aC, new RegExp(`(${(0,OP.j)(PC)})(?![\\w-])`, "gi"), (0, VP.l)("\\w-"), (CC => {
+         of fs) ws = (0, gD.t)(ws, new RegExp(`(${(0,YD.i)(Ds)})(?![\\w-])`, "gi"), (0, gD.l)("\\w-"), (ss => {
```

#### 2506. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25561` → after: `L25561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25561) · [Before (L25561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25561)

```diff
-         return /^T/.test(DC) ? `T${AC.slice(1)}` : AC
+         return /^T/.test(Qs) ? `T${Ks.slice(1)}` : Ks
```

#### 2507. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25568` → after: `L25568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25568) · [Before (L25568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25568)

```diff
-     eC = [...null !== hC && void 0 !== hC ? hC : [], ...null !== kC && void 0 !== kC ? kC : []].flatMap((CC => "deaths" === CC.kind ? [CC.square] : [])),
+     qs = [...null !== as && void 0 !== as ? as : [], ...null !== Bs && void 0 !== Bs ? Bs : []].flatMap((ss => "deaths" === ss.kind ? [ss.square] : [])),
```

#### 2508. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25573` → after: `L25573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25573) · [Before (L25573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25573)

```diff
-         pb: []
+         QH: []
```

#### 2509. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25599` → after: `L25599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25599) · [Before (L25599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25599)

```diff
-         pb: []
+         QH: []
```

#### 2510. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25602` → after: `L25602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25602) · [Before (L25602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25602)

```diff
-         pb: oC
+         QH: Ts
```

#### 2511. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25626` → after: `L25626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25626) · [Before (L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25626)

```diff
-         KC = `${null!==lC&&void 0!==lC?lC:""}\n${AC}\n${AC.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
+         ls = `${null!==fs&&void 0!==fs?fs:""}\n${Ks}\n${Ks.replace(/([a-z])([A-Z])/g,"$1 $2")}`,
```

#### 2512. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25635` → after: `L25635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25635) · [Before (L25635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25635)

```diff
-     }(tC, PC, null !== (aC = null === jC || void 0 === jC ? void 0 : jC.text) && void 0 !== aC ? aC : null, FC).markdown,
+     }(is, Ds, null !== (ws = null === hs || void 0 === hs ? void 0 : hs.text) && void 0 !== ws ? ws : null, Vs).markdown,
```

#### 2513. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25639` → after: `L25639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25639) · [Before (L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25639)

```diff
-           if (null === DC || void 0 === DC || CC.length > OP.t || 0 === (null !== (lC = DC.messages) && void 0 !== lC ? lC : []).length) return {
+           if (null === Qs || void 0 === Qs || ss.length > YD.t || 0 === (null !== (fs = Qs.messages) && void 0 !== fs ? fs : []).length) return {
```

#### 2514. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25677` → after: `L25677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25677) · [Before (L25677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25677)

```diff
-         aC = null === oC || null === PC ? oC : {
+         ws = null === Ts || null === Ds ? Ts : {
```

#### 2515. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25702` → after: `L25702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25702) · [Before (L25702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25702)

```diff
-           return null === CC || 0 === lC.length ? CC : {
+           return null === ss || 0 === fs.length ? ss : {
```

#### 2516. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25706` → after: `L25706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25706) · [Before (L25706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25706)

```diff
-         }(null !== (CC = null === LC || void 0 === LC ? void 0 : LC.grounds) && void 0 !== CC ? CC : null, xC.repairs),
+         }(null !== (ss = null === Fs || void 0 === Fs ? void 0 : Fs.grounds) && void 0 !== ss ? ss : null, cs.repairs),
```

#### 2517. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25714` → after: `L25714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25714) · [Before (L25714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25714)

```diff
-             lC = null === AC ? DC : AR(DC, AC, nC).markdown;
+             fs = null === Ks ? Qs : Kn(Qs, Ks, Gs).markdown;
```

#### 2518. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25752` → after: `L25752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25752) · [Before (L25752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25752)

```diff
-         layout: 0 === DC ? OC : {
+         layout: 0 === Qs ? zs : {
```

#### 2519. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25787` → after: `L25787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25787) · [Before (L25787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25787)

```diff
-     NC = null === nC || null === mC || null === zC || zC === mC ? nC : Mi(nC, HV(mC, zC));
+     sQ = null === Gs || null === Ws || null === os || os === Ws ? Gs : Iy(Gs, gE(Ws, os));
```

#### 2520. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25831` → after: `L25831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25831) · [Before (L25831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25831)

```diff
-   return new RegExp(`(?:^|[^\\w$])${(0,OP.j)(DC)}(?![\\w$])`, "i").test(CC)
+   return new RegExp(`(?:^|[^\\w$])${(0,YD.i)(Qs)}(?![\\w$])`, "i").test(ss)
```

#### 2521. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25839` → after: `L25839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25839) · [Before (L25839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25839)

```diff
-   return (0, VP.e)(CC, /[A-Za-z_$][\w$]*(?![\w$])/g, VP.o).map((CC => {
+   return (0, gD.f)(ss, /[A-Za-z_$][\w$]*(?![\w$])/g, gD.n).map((ss => {
```

#### 2522. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25848` → after: `L25848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25848) · [Before (L25848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25848)

```diff
-     oC = null !== (DC = new RegExp(String.raw`^\s*${lC}\s*===?\s*(-?\d+)\s*$`).exec(CC)) && void 0 !== DC ? DC : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${lC}\s*$`).exec(CC);
+     Ts = null !== (Qs = new RegExp(String.raw`^\s*${fs}\s*===?\s*(-?\d+)\s*$`).exec(ss)) && void 0 !== Qs ? Qs : new RegExp(String.raw`^\s*(-?\d+)\s*===?\s*${fs}\s*$`).exec(ss);
```

#### 2523. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25859` → after: `L25859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25859) · [Before (L25859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25859)

```diff
-   const oC = new Set([...DC.callbacks, ...null !== (lC = DC.functions) && void 0 !== lC ? lC : []].map((CC => {
+   const Ts = new Set([...Qs.callbacks, ...null !== (fs = Qs.functions) && void 0 !== fs ? fs : []].map((ss => {
```

#### 2524. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25877` → after: `L25877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25877) · [Before (L25877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25877)

```diff
-         const PC = new RegExp(`^${(0,OP.j)(DC)} (\\d{1,4})$`).exec(CC);
+         const Ds = new RegExp(`^${(0,YD.i)(Qs)} (\\d{1,4})$`).exec(ss);
```

#### 2525. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25884` → after: `L25884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25884) · [Before (L25884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25884)

```diff
-         else if (CC.startsWith(`${DC}: `) && CC.length > DC.length + 2) {
+         else if (ss.startsWith(`${Qs}: `) && ss.length > Qs.length + 2) {
```

#### 2526. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25914` → after: `L25914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25914) · [Before (L25914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25914)

```diff
-   if (null === CC || null === DC || null === oC || void 0 === oC || CC.length > OP.x || "" === CC.trim()) return null;
+   if (null === ss || null === Qs || null === Ts || void 0 === Ts || ss.length > YD.v || "" === ss.trim()) return null;
```

#### 2527. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25916` → after: `L25916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25916) · [Before (L25916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25916)

```diff
-   const AC = kH(aC, `${lC}\n${DC}`, oC)[0],
+   const Ks = Az(ws, `${fs}\n${Qs}`, Ts)[0],
```

#### 2528. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25924` → after: `L25924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25924) · [Before (L25924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25924)

```diff
-       const oC = [...DC.callbacks, ...null !== (lC = DC.functions) && void 0 !== lC ? lC : []].filter((DC => DC.name === CC));
+       const Ts = [...Qs.callbacks, ...null !== (fs = Qs.functions) && void 0 !== fs ? fs : []].filter((Qs => Qs.name === ss));
```

#### 2529. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25928-L25929` → after: `L25928-L25929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25928-L25929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25928-L25929) · [Before (L25928-L25929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25928-L25929)

```diff
-   const hC = dk(CC);
-   if (kS(CC) || gV.test(hC)) return null;
+   const as = IB(ss);
+   if (Bh(ss) || PE.test(as)) return null;
```

#### 2530. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25945-L25946` → after: `L25945-L25946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25945-L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25945-L25946) · [Before (L25945-L25946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25945-L25946)

```diff
-     yC = cC.body.locals.some((CC => !rC.has(CC) && Gk(hC, CC) && !fk(hC, CC))),
-     iC = [...cC.body.locals, ...rC].some((CC => fk(hC, CC)));
+     Ms = Hs.body.locals.some((ss => !As.has(ss) && RB(as, ss) && !XB(as, ss))),
+     ys = [...Hs.body.locals, ...As].some((ss => XB(as, ss)));
```

#### 2531. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25952` → after: `L25952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25952) · [Before (L25952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25952)

```diff
-       const vC = null !== (oC = null === (aC = CC.valueExpression) || void 0 === aC ? void 0 : aC.trim()) && void 0 !== oC ? oC : null;
+       const vs = null !== (Ts = null === (ws = ss.valueExpression) || void 0 === ws ? void 0 : ws.trim()) && void 0 !== Ts ? Ts : null;
```

#### 2532. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25958` → after: `L25958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25958) · [Before (L25958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25958)

```diff
-             aC = yC === pV[0] || yC === pV[3] || oC !== lC || /^[A-Za-z_$][\w$.]*$/.test(null !== lC && void 0 !== lC ? lC : "");
+             ws = Ms === Qz[0] || Ms === Qz[3] || Ts !== fs || /^[A-Za-z_$][\w$.]*$/.test(null !== fs && void 0 !== fs ? fs : "");
```

#### 2533. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25960` → after: `L25960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25960) · [Before (L25960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25960)

```diff
-             LC = `${oC} === ${Number(DC)}`;
+             Fs = `${Ts} === ${Number(Qs)}`;
```

#### 2534. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25965-L25967` → after: `L25965-L25967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25965-L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25965-L25967) · [Before (L25965-L25967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25965-L25967)

```diff
-         cC = null === bC ? null : null !== (PC = null !== (AC = null !== (KC = bC[1]) && void 0 !== KC ? KC : bC[2]) && void 0 !== AC ? AC : bC[3]) && void 0 !== PC ? PC : null,
-         hC = null !== cC && void 0 !== cC ? cC : CC.numberExpression,
-         kC = null === hC ? null : lH.exec(hC),
+         Hs = null === Us ? null : null !== (Ds = null !== (Ks = null !== (ls = Us[1]) && void 0 !== ls ? ls : Us[2]) && void 0 !== Ks ? Ks : Us[3]) && void 0 !== Ds ? Ds : null,
+         as = null !== Hs && void 0 !== Hs ? Hs : ss.numberExpression,
+         Bs = null === as ? null : wz.exec(as),
```

#### 2535. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25973-L25974` → after: `L25973-L25974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25973-L25974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25973-L25974) · [Before (L25973-L25974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25973-L25974)

```diff
-           oC = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,OP.j)(CC)}(?![\\w$])`).test(vC);
-         bH(vC).includes(CC) && lC >= 0 && (null !== cC || !oC) && (LC = `${CC} === ${lC}`)
+           Ts = new RegExp(`\\[(?:[^\\]]*[^\\]\\w$.])?${(0,YD.i)(ss)}(?![\\w$])`).test(vs);
+         az(vs).includes(ss) && fs >= 0 && (null !== Hs || !Ts) && (Fs = `${ss} === ${fs}`)
```

#### 2536. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25977` → after: `L25977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25977) · [Before (L25977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25977)

```diff
-       return null !== LC && bH(LC).every((CC => rC.has(CC))) ? LC : null
+       return null !== Fs && az(Fs).every((ss => As.has(ss))) ? Fs : null
```

#### 2537. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25992` → after: `L25992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25992) · [Before (L25992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25992)

```diff
-   const wC = (null !== (PC = oC.messages) && void 0 !== PC ? PC : []).filter((CC => {
+   const Cs = (null !== (Ds = Ts.messages) && void 0 !== Ds ? Ds : []).filter((ss => {
```

#### 2538. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L25996` → after: `L25996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R25996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L25996) · [Before (L25996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L25996)

```diff
-     uC = 1 !== wC.length || fV.test(`${lC}\n${DC}`) ? KC : wC[0].at;
+     ks = 1 !== Cs.length || XE.test(`${fs}\n${Qs}`) ? ls : Cs[0].at;
```

#### 2539. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26010` → after: `L26010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26010) · [Before (L26010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26010)

```diff
-   return new RegExp(`\\b(?:function\\s*\\*?\\s*|class\\s+|(?:const|let|var)\\s+)${lC}(?![\\w$])`).test(CC) || (0, VP.e)(CC, new RegExp(`${lC}\\s*=(?![=>])`), VP.o).length > 0 || fk(CC, DC) || new RegExp(`(?:^|[{,])\\s*(?:async\\s+)?${lC}\\s*\\([^()]*\\)\\s*\\{`, "m").test(CC)
+   return new RegExp(`\\b(?:function\\s*\\*?\\s*|class\\s+|(?:const|let|var)\\s+)${fs}(?![\\w$])`).test(ss) || (0, gD.f)(ss, new RegExp(`${fs}\\s*=(?![=>])`), gD.n).length > 0 || XB(ss, Qs) || new RegExp(`(?:^|[{,])\\s*(?:async\\s+)?${fs}\\s*\\([^()]*\\)\\s*\\{`, "m").test(ss)
```

#### 2540. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26014` → after: `L26014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26014) · [Before (L26014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26014)

```diff
-   if (null === CC || null === DC || void 0 === DC || void 0 === DC.declaredNames || CC.length > OP.x) return [];
+   if (null === ss || null === Qs || void 0 === Qs || void 0 === Qs.declaredNames || ss.length > YD.v) return [];
```

#### 2541. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26019` → after: `L26019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26019) · [Before (L26019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26019)

```diff
-   for (const [, PC] of(0, VP.e)(oC, iH, VP.o)) {
+   for (const [, Ds] of(0, gD.f)(Ts, nz, gD.n)) {
```

#### 2542. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26030` → after: `L26030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26030) · [Before (L26030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26030)

```diff
-   if (null === CC || null === DC || void 0 === DC || CC.length > OP.x || !CC.includes("/") || ! function(CC) {
+   if (null === ss || null === Qs || void 0 === Qs || ss.length > YD.v || !ss.includes("/") || ! function(ss) {
```

#### 2543. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26040` → after: `L26040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26040) · [Before (L26040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26040)

```diff
-   const oC = [...DC.playerText, ...(null !== (lC = DC.messages) && void 0 !== lC ? lC : []).map((CC => {
+   const Ts = [...Qs.playerText, ...(null !== (fs = Qs.messages) && void 0 !== fs ? fs : []).map((ss => {
```

#### 2544. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26049-L26050` → after: `L26049-L26050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26049-L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26049-L26050) · [Before (L26049-L26050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26049-L26050)

```diff
-     const CC = null !== (PC = null !== (AC = null !== (KC = LC[1]) && void 0 !== KC ? KC : LC[2]) && void 0 !== AC ? AC : LC[3]) && void 0 !== PC ? PC : LC[4];
-     for (const [DC] of(0, VP.e)(CC, xH, (0, VP.l)("\\w/:."))) {
+     const ss = null !== (Ds = null !== (Ks = null !== (ls = Fs[1]) && void 0 !== ls ? ls : Fs[2]) && void 0 !== Ks ? Ks : Fs[3]) && void 0 !== Ds ? Ds : Fs[4];
+     for (const [Qs] of(0, gD.f)(ss, jz, (0, gD.l)("\\w/:."))) {
```

#### 2545. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26081` → after: `L26081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26081) · [Before (L26081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26081)

```diff
-     for (const KC of (0, VP.e)(CC, Cx, VP.o)) Ax(KC[0], DC, lC, oC) || (KC.index > AC && PC.push({
+     for (const ls of (0, gD.f)(ss, Tc, gD.n)) vc(ls[0], Qs, fs, Ts) || (ls.index > Ks && Ds.push({
```

#### 2546. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26091` → after: `L26091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26091) · [Before (L26091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26091)

```diff
-     title: !0 === CC.isApiCall ? KC : AC("Not found in your code"),
+     title: !0 === ss.isApiCall ? ls : Ks("Not found in your code"),
```

#### 2547. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26093` → after: `L26093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26093) · [Before (L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26093)

```diff
-   }, `${DC}-name-${lC}`) : CC.text))
+   }, `${Qs}-name-${fs}`) : ss.text))
```

#### 2548. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26120` → after: `L26120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26120) · [Before (L26120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26120)

```diff
-   }, `${lC}-number-${DC}`)] : SH(CC.text, `${lC}-${DC}`, oC)))
+   }, `${fs}-number-${Qs}`)] : Lz(ss.text, `${fs}-${Qs}`, Ts)))
```

#### 2549. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26124` → after: `L26124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26124) · [Before (L26124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26124)

```diff
-   return null === CC.suggestion ? DC("Not a Bloxd item") : `${DC("Not a Bloxd item")}: ${DC("Bloxd writes it")} "${CC.suggestion}"`
+   return null === ss.suggestion ? Qs("Not a Bloxd item") : `${Qs("Not a Bloxd item")}: ${Qs("Bloxd writes it")} "${ss.suggestion}"`
```

#### 2550. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26135` → after: `L26135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26135) · [Before (L26135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26135)

```diff
-   for (const vC of AC) KC.push(...SH(CC.slice(LC, vC.start), `${DC}-${LC}`, lC, oC)), KC.push((0, ZC.jsx)("span", {
+   for (const vs of Ks) ls.push(...Lz(ss.slice(Fs, vs.start), `${Qs}-${Fs}`, fs, Ts)), ls.push((0, ts.jsx)("span", {
```

#### 2551. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26139-L26140` → after: `L26139-L26140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26139-L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26139-L26140) · [Before (L26139-L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26139-L26140)

```diff
-   }, `${DC}-item-${vC.start}`)), LC = vC.end;
-   return KC.push(...SH(CC.slice(LC), `${DC}-${LC}`, lC, oC)), KC
+   }, `${Qs}-item-${vs.start}`)), Fs = vs.end;
+   return ls.push(...Lz(ss.slice(Fs), `${Qs}-${Fs}`, fs, Ts)), ls
```

#### 2552. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26154-L26155` → after: `L26154-L26155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26154-L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26154-L26155) · [Before (L26154-L26155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26154-L26155)

```diff
-       hC = Math.min(vC - lC, CC.length);
-     hC <= PC || (PC > KC && AC.push(...BH(CC.slice(KC, PC), DC + CC.slice(0, KC), `${oC}-${KC}`, aC)), AC.push((0, ZC.jsx)("span", {
+       as = Math.min(vs - fs, ss.length);
+     as <= Ds || (Ds > ls && Ks.push(...dz(ss.slice(ls, Ds), Qs + ss.slice(0, ls), `${Ts}-${ls}`, ws)), Ks.push((0, ts.jsx)("span", {
```

#### 2553. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26158-L26159` → after: `L26158-L26159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26158-L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26158-L26159) · [Before (L26158-L26159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26158-L26159)

```diff
-       children: CC.slice(PC, hC)
-     }, `${oC}-marked-${PC}`)), KC = hC)
+       children: ss.slice(Ds, as)
+     }, `${Ts}-marked-${Ds}`)), ls = as)
```

#### 2554. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26161` → after: `L26161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26161) · [Before (L26161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26161)

```diff
-   return 0 === KC ? BH(CC, DC, oC, aC) : (KC < CC.length && AC.push(...BH(CC.slice(KC), DC + CC.slice(0, KC), `${oC}-${KC}`, aC)), AC)
+   return 0 === ls ? dz(ss, Qs, Ts, ws) : (ls < ss.length && Ks.push(...dz(ss.slice(ls), Qs + ss.slice(0, ls), `${Ts}-${ls}`, ws)), Ks)
```

#### 2555. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26172` → after: `L26172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26172) · [Before (L26172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26172)

```diff
-     title: `${lC("What your code says")}: ${DC.hint}`,
+     title: `${fs("What your code says")}: ${Qs.hint}`,
```

#### 2556. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26186` → after: `L26186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26186) · [Before (L26186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26186)

```diff
-     title: `${lC("Worked out by Studio from your code")}:\n${DC.hint}`,
+     title: `${fs("Worked out by Studio from your code")}:\n${Qs.hint}`,
```

#### 2557. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26226` → after: `L26226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26226) · [Before (L26226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26226)

```diff
-       }, `${DC}-note-${AC}`))
+       }, `${Qs}-note-${Ks}`))
```

#### 2558. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26231-L26233` → after: `L26231-L26233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26231-L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26231-L26233) · [Before (L26231-L26233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26231-L26233)

```diff
-         var cC, hC;
-         const LC = Math.min(vC, Math.max(bC, null !== (cC = null === (hC = PC[AC]) || void 0 === hC ? void 0 : hC.end) && void 0 !== cC ? cC : vC));
-         LC > bC && oC.push(...UH(CC.slice(bC, LC), CC.slice(0, bC), bC, `${DC}-${bC}`, lC, aC)), bC = LC, KC(bC)
+         var Hs, as;
+         const Fs = Math.min(vs, Math.max(Us, null !== (Hs = null === (as = Ds[Ks]) || void 0 === as ? void 0 : as.end) && void 0 !== Hs ? Hs : vs));
+         Fs > Us && Ts.push(...rz(ss.slice(Us, Fs), ss.slice(0, Us), Us, `${Qs}-${Us}`, fs, ws)), Us = Fs, ls(Us)
```

#### 2559. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26237` → after: `L26237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26237) · [Before (L26237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26237)

```diff
-   for (const kC of CC.matchAll(GT.i)) {
+   for (const Bs of ss.matchAll(XJ.d)) {
```

#### 2560. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26239-L26240` → after: `L26239-L26240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26239-L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26239-L26240) · [Before (L26239-L26240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26239-L26240)

```diff
-     const [, PC, AC, QC, rC, yC, iC] = kC, XC = `${DC}-${kC.index}`, RC = CC.slice(0, kC.index);
-     if (void 0 !== PC) oC.push((0, GT.l)(PC, AC));
+     const [, Ds, Ks, Os, As, Ms, ys] = Bs, es = `${Qs}-${Bs.index}`, ns = ss.slice(0, Bs.index);
+     if (void 0 !== Ds) Ts.push((0, XJ.e)(Ds, Ks));
```

#### 2561. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26244` → after: `L26244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26244) · [Before (L26244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26244)

```diff
-         children: UH(null !== (bC = null !== QC && void 0 !== QC ? QC : rC) && void 0 !== bC ? bC : "", RC, kC.index + 2, XC, lC, aC)
+         children: rz(null !== (Us = null !== Os && void 0 !== Os ? Os : As) && void 0 !== Us ? Us : "", ns, Bs.index + 2, es, fs, ws)
```

#### 2562. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26258` → after: `L26258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26258) · [Before (L26258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26258)

```diff
-           children: ZH(null !== iC && void 0 !== iC ? iC : "", XC, lC, "code")
+           children: Jz(null !== ys && void 0 !== ys ? ys : "", es, fs, "code")
```

#### 2563. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26260` → after: `L26260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26260) · [Before (L26260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26260)

```diff
-         PC = void 0 === CC ? ek(null !== iC && void 0 !== iC ? iC : "") : null;
+         Ds = void 0 === ss ? qB(null !== ys && void 0 !== ys ? ys : "") : null;
```

#### 2564. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26263` → after: `L26263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26263) · [Before (L26263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26263)

```diff
-         title: (cC = PC, hC = lC.t, `${hC("World Code has no")} ${cC}, ${hC("so this code won't run")}`),
+         title: (Hs = Ds, as = fs.t, `${as("World Code has no")} ${Hs}, ${as("so this code won't run")}`),
```

#### 2565. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26265` → after: `L26265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26265) · [Before (L26265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26265)

```diff
-       }, XC) : void 0 === CC ? DC : (0, ZC.jsx)("span", {
+       }, es) : void 0 === ss ? Qs : (0, ts.jsx)("span", {
```

#### 2566. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26273` → after: `L26273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26273) · [Before (L26273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26273)

```diff
-   var cC, hC;
+   var Hs, as;
```

#### 2567. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26290` → after: `L26290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26290) · [Before (L26290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26290)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2568. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26293` → after: `L26293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26293) · [Before (L26293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26293)

```diff
-     }), void 0 === LC ? KC : (0, ZC.jsxs)(ZC.Fragment, {
+     }), void 0 === Fs ? ls : (0, ts.jsxs)(ts.Fragment, {
```

#### 2569. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26316` → after: `L26316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26316) · [Before (L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26316)

```diff
-   JH = new RegExp(`${tH}([${String.fromCharCode(FH)}-${String.fromCharCode(63743)}])`, "g");
+   Ez = new RegExp(`${iz}([${String.fromCharCode(Vz)}-${String.fromCharCode(63743)}])`, "g");
```

#### 2570. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26320` → after: `L26320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26320) · [Before (L26320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26320)

```diff
-     oC = CC.replace(eH, ((CC, DC) => qH.test(DC) ? CC : DC.startsWith("[[") && DC.endsWith("]]") && null !== Zl(DC.slice(2, -2)) ? DC : (lC.push(CC), tH + String.fromCharCode(FH + lC.length - 1)))),
+     Ts = ss.replace(qz, ((ss, Qs) => mz.test(Qs) ? ss : Qs.startsWith("[[") && Qs.endsWith("]]") && null !== rf(Qs.slice(2, -2)) ? Qs : (fs.push(ss), iz + String.fromCharCode(Vz + fs.length - 1)))),
```

#### 2571. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26327` → after: `L26327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26327) · [Before (L26327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26327)

```diff
-         "" !== CC && ("text" === (null === lC || void 0 === lC ? void 0 : lC.kind) ? lC.text += CC : DC.push({
+         "" !== ss && ("text" === (null === fs || void 0 === fs ? void 0 : fs.kind) ? fs.text += ss : Qs.push({
```

#### 2572. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26345-L26346` → after: `L26345-L26346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26345-L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26345-L26346) · [Before (L26345-L26346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26345-L26346)

```diff
-         const hC = null !== (PC = null === (AC = Tl.exec(CC.slice(oC))) || void 0 === AC ? void 0 : AC[0]) && void 0 !== PC ? PC : "";
-         if (oC += hC.length, cC) {
+         const as = null !== (Ds = null === (Ks = If.exec(ss.slice(Ts))) || void 0 === Ks ? void 0 : Ks[0]) && void 0 !== Ds ? Ds : "";
+         if (Ts += as.length, Hs) {
```

#### 2573. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26350` → after: `L26350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26350) · [Before (L26350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26350)

```diff
-           }), aC(hC);
+           }), ws(as);
```

#### 2574. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26356-L26357` → after: `L26356-L26357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26356-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26356-L26357) · [Before (L26356-L26357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26356-L26357)

```diff
-           rC = "" !== hC && "text" === (null === QC || void 0 === QC ? void 0 : QC.kind);
-         rC && !/[.,;:!?]$/.test(QC.text) && (QC.text += hC), aC(rC && "" === kC ? " " : kC), DC.push({
+           As = "" !== as && "text" === (null === Os || void 0 === Os ? void 0 : Os.kind);
+         As && !/[.,;:!?]$/.test(Os.text) && (Os.text += as), ws(As && "" === Bs ? " " : Bs), Qs.push({
```

#### 2575. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26367` → after: `L26367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26367) · [Before (L26367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26367)

```diff
-       var hC;
+       var as;
```

#### 2576. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26369` → after: `L26369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26369) · [Before (L26369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26369)

```diff
-       const kC = tc(Number((null !== (hC = null !== aC && void 0 !== aC ? aC : AC) && void 0 !== hC ? hC : "").replace(/,/g, "")), null !== PC && void 0 !== PC ? PC : KC, Number(LC.replace(/,/g, "")), vC);
+       const Bs = VH(Number((null !== (as = null !== ws && void 0 !== ws ? ws : Ks) && void 0 !== as ? as : "").replace(/,/g, "")), null !== Ds && void 0 !== Ds ? Ds : ls, Number(Fs.replace(/,/g, "")), vs);
```

#### 2577. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26374` → after: `L26374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26374) · [Before (L26374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26374)

```diff
-       return void 0 === iC ? CC : `${Jc(iC,DC)}${CC.slice(DC.length)}`
+       return void 0 === ys ? ss : `${zH(ys,Qs)}${ss.slice(Qs.length)}`
```

#### 2578. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26393` → after: `L26393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26393) · [Before (L26393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26393)

```diff
-   return void 0 === CC[3] || !(0, VP.b)(CC, "*\\w")
+   return void 0 === ss[3] || !(0, gD.e)(ss, "*\\w")
```

#### 2579. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26403` → after: `L26403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26403) · [Before (L26403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26403)

```diff
-     return (0, VP.y)(CC, HH, WH, (CC => {
+     return (0, gD.t)(ss, gz, bz, (ss => {
```

#### 2580. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26409-L26410` → after: `L26409-L26410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26409-L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26409-L26410) · [Before (L26409-L26410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26409-L26410)

```diff
-       const AC = null !== oC && void 0 !== oC ? oC : "*";
-       return (null !== aC && void 0 !== aC ? aC : PC).split(/(\[\[[^\]\n]+\]\])/).map(((CC, DC) => {
+       const Ks = null !== Ts && void 0 !== Ts ? Ts : "*";
+       return (null !== ws && void 0 !== ws ? ws : Ds).split(/(\[\[[^\]\n]+\]\])/).map(((ss, Qs) => {
```

#### 2581. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26414` → after: `L26414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26414) · [Before (L26414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26414)

```diff
-         return `${lC}${AC}${CC.trim()}${AC}${oC}`
+         return `${fs}${Ks}${ss.trim()}${Ks}${Ts}`
```

#### 2582. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26426-L26428` → after: `L26426-L26428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26426-L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26426-L26428) · [Before (L26426-L26428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26426-L26428)

```diff
-         hC = CA.has(CC.link.key) ? KA(KC(oC), AC(oC + 1, PC.length) + aC, lC.worldCode, cC) : null,
-         kC = null === hC || "heatmap" !== CC.link.key ? hC : pP(lA(hC, null === (vC = lC.checkData) || void 0 === vC ? void 0 : vC.heatmapEvents), cC),
-         QC = null !== kC || "heatmap" !== CC.link.key ? kC : hT(aA(KC(oC), AC(oC + 1, PC.length) + aC), {
+         as = TK.has(ss.link.key) ? UK(ls(Ts), Ks(Ts + 1, Ds.length) + ws, fs.worldCode, Hs) : null,
+         Bs = null === as || "heatmap" !== ss.link.key ? as : fK(DK(as, null === (vs = fs.checkData) || void 0 === vs ? void 0 : vs.heatmapEvents), Hs),
+         Os = null !== Bs || "heatmap" !== ss.link.key ? Bs : BJ(lK(ls(Ts), Ks(Ts + 1, Ds.length) + ws), {
```

#### 2583. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26436` → after: `L26436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26436) · [Before (L26436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26436)

```diff
-       }, `${DC}stat-${oC}`)]
+       }, `${Qs}stat-${Ts}`)]
```

#### 2584. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26438` → after: `L26438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26438) · [Before (L26438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26438)

```diff
-     return MH(CC.text, `${DC}${oC}`, lC)
+     return pz(ss.text, `${Qs}${Ts}`, fs)
```

#### 2585. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26450` → after: `L26450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26450) · [Before (L26450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26450)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2586. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26453` → after: `L26453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26453) · [Before (L26453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26453)

```diff
-     }), null === DC ? lC("Studio has no data on this: a guess") : `${lC("Only")} ${DC} ${lC("players so far: a guess")}`]
+     }), null === Qs ? fs("Studio has no data on this: a guess") : `${fs("Only")} ${Qs} ${fs("players so far: a guess")}`]
```

#### 2587. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26466-L26467` → after: `L26466-L26467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26466-L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26466-L26467) · [Before (L26466-L26467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26466-L26467)

```diff
-     title: `${lC("What your code says")}: ${DC.hint}`,
-     children: [(0, ZC.jsx)(EC.b, {
+     title: `${fs("What your code says")}: ${Qs.hint}`,
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2588. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26495` → after: `L26495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26495) · [Before (L26495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26495)

```diff
-         }), " ", lC("events"), "" === CC.category ? "" : ` ${lC("in")} ${CC.category}`, " ", lC("are at"), " ", CC.text]
+         }), " ", fs("events"), "" === ss.category ? "" : ` ${fs("in")} ${ss.category}`, " ", fs("are at"), " ", ss.text]
```

#### 2589. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26502` → after: `L26502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26502) · [Before (L26502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26502)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2590. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26524` → after: `L26524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26524) · [Before (L26524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26524)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2591. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26527` → after: `L26527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26527) · [Before (L26527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26527)

```diff
-     }), lC ? `${DC.from} ${oC("also leads to")} ${DC.other}, ${oC("so players who didn't get to")} ${DC.to} ${oC("may have gone there instead")}.` : `${DC.from} ${oC("also leads on to")} ${DC.other} (${DC.otherShare}% ${oC("of its players")}), ${oC("so the")} ${DC.notTakenShare}% … [truncated]
+     }), fs ? `${Qs.from} ${Ts("also leads to")} ${Qs.other}, ${Ts("so players who didn't get to")} ${Qs.to} ${Ts("may have gone there instead")}.` : `${Qs.from} ${Ts("also leads on to")} ${Qs.other} (${Qs.otherShare}% ${Ts("of its players")}), ${Ts("so the")} ${Qs.notTakenShare}% … [truncated]
```

#### 2592. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26548` → after: `L26548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26548) · [Before (L26548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26548)

```diff
-           cC = (0, OP.R)(CC, PC.end);
+           Hs = (0, YD.U)(ss, Ds.end);
```

#### 2593. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26553-L26554` → after: `L26553-L26554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26553-L26554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26553-L26554) · [Before (L26553-L26554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26553-L26554)

```diff
-           text: "turned" === vC ? `Studio turned this round: in your code ${bC}.` : `${oC?"Careful":"Check the direction"}: in your code ${bC}.`,
-           hint: "" === DC.usedIn ? `its name, ${DC.name}` : DC.usedIn
+           text: "turned" === vs ? `Studio turned this round: in your code ${Us}.` : `${Ts?"Careful":"Check the direction"}: in your code ${Us}.`,
+           hint: "" === Qs.usedIn ? `its name, ${Qs.name}` : Qs.usedIn
```

#### 2594. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26573` → after: `L26573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26573) · [Before (L26573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26573)

```diff
-         }, `bump-${aC}`)
+         }, `bump-${ws}`)
```

#### 2595. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26580` → after: `L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26580) · [Before (L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26580)

```diff
-       }, `guess-${lC}`)
+       }, `guess-${fs}`)
```

#### 2596. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26586` → after: `L26586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26586) · [Before (L26586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26586)

```diff
-       }, `place-${lC}`)
+       }, `place-${fs}`)
```

#### 2597. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26593` → after: `L26593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26593) · [Before (L26593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26593)

```diff
-       }, `branch-${lC}`)
+       }, `branch-${fs}`)
```

#### 2598. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26599` → after: `L26599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26599) · [Before (L26599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26599)

```diff
-       }, `constant-${lC}`)
+       }, `constant-${fs}`)
```

#### 2599. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26605` → after: `L26605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26605) · [Before (L26605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26605)

```diff
-       }, `goal-${lC}`)
+       }, `goal-${fs}`)
```

#### 2600. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26608` → after: `L26608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26608) · [Before (L26608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26608)

```diff
-   for (const oC of CC.matchAll(GT.i)) {
+   for (const Ts of ss.matchAll(XJ.d)) {
```

#### 2601. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26623` → after: `L26623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26623) · [Before (L26623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26623)

```diff
-     const PC = mH(LC(vC, oC), `g${lC}-`, DC, VH(LC(0, vC)), VH(LC(oC)));
+     const Ds = Wz(Fs(vs, Ts), `g${fs}-`, Qs, Yz(Fs(0, vs)), Yz(Fs(Ts)));
```

#### 2602. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26625` → after: `L26625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26625) · [Before (L26625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26625)

```diff
-   })), ...mH(LC(vC), `g${KC.length}-`, DC, VH(LC(0, vC)))]
+   })), ...Wz(Fs(vs), `g${ls.length}-`, Qs, Yz(Fs(0, vs)))]
```

#### 2603. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26668` → after: `L26668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26668) · [Before (L26668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26668)

```diff
-       children: [(0, ZC.jsx)(EC.b, {
+       children: [(0, ts.jsx)(Ns.e, {
```

#### 2604. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26701` → after: `L26701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26701) · [Before (L26701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26701)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2605. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26719-L26720` → after: `L26719-L26720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26719-L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26719-L26720) · [Before (L26719-L26720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26719-L26720)

```diff
-     title: null !== (DC = lC.line) && void 0 !== DC ? DC : `"${lC.text}"`,
-     children: [(0, ZC.jsx)(EC.b, {
+     title: null !== (Qs = fs.line) && void 0 !== Qs ? Qs : `"${fs.text}"`,
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2606. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26739` → after: `L26739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26739) · [Before (L26739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26739)

```diff
-       return `"${DC}"`
+       return `"${Qs}"`
```

#### 2607. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26750` → after: `L26750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26750) · [Before (L26750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26750)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2608. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26753` → after: `L26753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26753) · [Before (L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26753)

```diff
-     }), " ", lC ? `${oC("Studio can't find")} ${aC} ${oC("in your game")}: ${oC(PC?"use your own place's name":"use one your game has")}.` : `${oC("Is")} ${aC} ${oC("in your game? If not, use one that is.")}`]
+     }), " ", fs ? `${Ts("Studio can't find")} ${ws} ${Ts("in your game")}: ${Ts(Ds?"use your own place's name":"use one your game has")}.` : `${Ts("Is")} ${ws} ${Ts("in your game? If not, use one that is.")}`]
```

#### 2609. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26763` → after: `L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26763) · [Before (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26763)

```diff
-   const aC = lC ? "badge" === DC.kind ? `${oC("Your game already has the")} "${DC.name}" ${oC("badge")}` : `${oC("Your game already sends")} "${DC.name}"` : "badge" === DC.kind ? oC("You already have this badge.") : oC("You already have this message.");
+   const ws = fs ? "badge" === Qs.kind ? `${Ts("Your game already has the")} "${Qs.name}" ${Ts("badge")}` : `${Ts("Your game already sends")} "${Qs.name}"` : "badge" === Qs.kind ? Ts("You already have this badge.") : Ts("You already have this message.");
```

#### 2610. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26766` → after: `L26766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26766) · [Before (L26766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26766)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2611. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26874` → after: `L26874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26874) · [Before (L26874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26874)

```diff
-     children: [lC.includes(DC.counts) ? "" : `${DC.counts}. `, oC("Why this number"), ": ", DC.basis]
+     children: [fs.includes(Qs.counts) ? "" : `${Qs.counts}. `, Ts("Why this number"), ": ", Qs.basis]
```

#### 2612. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26879` → after: `L26879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26879) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26879)

```diff
-   return `${DC("Target")}: ${CC.change} ${CC.counts}`
+   return `${Qs("Target")}: ${ss.change} ${ss.counts}`
```

#### 2613. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26911` → after: `L26911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26911) · [Before (L26911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26911)

```diff
-       children: [(0, ZC.jsx)(EC.b, {
+       children: [(0, ts.jsx)(Ns.e, {
```

#### 2614. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26942` → after: `L26942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26942) · [Before (L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26942)

```diff
-       vC = CC => `${CC}%`,
+       vs = ss => `${ss}%`,
```

#### 2615. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26945` → after: `L26945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26945) · [Before (L26945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26945)

```diff
-     let hC, kC;
+     let as, Bs;
```

#### 2616. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26948` → after: `L26948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26948) · [Before (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26948)

```diff
-         hC = [`${vC(PC)} ${lC("of sessions")} ${WE(aC.minutes,lC)}`], kC = vC;
+         as = [`${vs(Ds)} ${fs("of sessions")} ${WN(ws.minutes,fs)}`], Bs = vs;
```

#### 2617. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26951` → after: `L26951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26951) · [Before (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26951)

```diff
-         hC = [`${vC(PC)} ${lC("of players at")} `, {
+         as = [`${vs(Ds)} ${fs("of players at")} `, {
```

#### 2618. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26953` → after: `L26953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26953) · [Before (L26953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26953)

```diff
-         }, ` ${lC("reach")} `, {
+         }, ` ${fs("reach")} `, {
```

#### 2619. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26955` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26955) · [Before (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26955)

```diff
-         }, aC.isOrLater ? ` ${lC("or a later one")}` : ""], kC = vC;
+         }, ws.isOrLater ? ` ${fs("or a later one")}` : ""], Bs = vs;
```

#### 2620. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26958` → after: `L26958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26958) · [Before (L26958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26958)

```diff
-         hC = [`${HE(aC.toPlayers)} ${lC("of the")} ${HE(aC.fromPlayers)} ${lC("players who reached")} ${aC.from} ${lC("also reached")} ${aC.to} (${vC(PC)})`], kC = vC;
+         as = [`${bN(ws.toPlayers)} ${fs("of the")} ${bN(ws.fromPlayers)} ${fs("players who reached")} ${ws.from} ${fs("also reached")} ${ws.to} (${vs(Ds)})`], Bs = vs;
```

#### 2621. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26961` → after: `L26961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26961) · [Before (L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26961)

```diff
-         hC = [`${HE(PC)} ${lC("plays a day")}`], kC = CC => `${HE(CC)} ${lC("plays a day")}`;
+         as = [`${bN(Ds)} ${fs("plays a day")}`], Bs = ss => `${bN(ss)} ${fs("plays a day")}`;
```

#### 2622. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26964` → after: `L26964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26964) · [Before (L26964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26964)

```diff
-         hC = [`${lC("an average session lasts")} ${HE(PC)} ${lC("minutes")}`], kC = CC => `${HE(CC)} ${lC("minutes")}`;
+         as = [`${fs("an average session lasts")} ${bN(Ds)} ${fs("minutes")}`], Bs = ss => `${bN(ss)} ${fs("minutes")}`;
```

#### 2623. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26967` → after: `L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26967) · [Before (L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26967)

```diff
-         hC = [`${lC("each player plays")} ${HE(PC)} ${lC("times in")} ${aC.days} ${lC("days")}`], kC = CC => `${HE(CC)} ${lC("times")}`
+         as = [`${fs("each player plays")} ${bN(Ds)} ${fs("times in")} ${ws.days} ${fs("days")}`], Bs = ss => `${bN(ss)} ${fs("times")}`
```

#### 2624. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26970` → after: `L26970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26970) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26970)

```diff
-       rC = oC ? "" : `${lC("now")} ${kC(PC)}`;
+       As = Ts ? "" : `${fs("now")} ${Bs(Ds)}`;
```

#### 2625. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26973-L26975` → after: `L26973-L26975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26973-L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26973-L26975) · [Before (L26973-L26975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26973-L26975)

```diff
-       const CC = oC ? "" : `, ${rC}`,
-         DC = bC ? `, ${lC("the goal")}` : null === KC ? "" : `; ${lC("the goal is")} ${vC(KC)}`;
-       yC = `${LC.helpedAt} ${lC("above")} ${HE(LC.helpedPlayers)} (${vC(AC)} ${lC("of the new players")}${CC}${DC}) ${cC}.`
+       const ss = Ts ? "" : `, ${As}`,
+         Qs = Us ? `, ${fs("the goal")}` : null === ls ? "" : `; ${fs("the goal is")} ${vs(ls)}`;
+       Ms = `${Fs.helpedAt} ${fs("above")} ${bN(Fs.helpedPlayers)} (${vs(Ks)} ${fs("of the new players")}${ss}${Qs}) ${Hs}.`
```

#### 2626. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26977-L26978` → after: `L26977-L26978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26977-L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26977-L26978) · [Before (L26977-L26978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26977-L26978)

```diff
-       const CC = QC ? ` ${lC("over those")} ${LC.days} ${lC("days")}` : "";
-       yC = `${bC?`${lC(QC?"an average of":"reaching")} ${kC(AC)}${CC} (${lC("the goal")}${oC?"":`; ${rC}`})`:`${lC(QC?"an average above":"above")} ${kC(AC)}${CC}${oC?"":` (${rC})`}`} ${cC}${bC||null===KC?"":` (${lC("the goal is")} ${kC(KC)})`}.`
+       const ss = Os ? ` ${fs("over those")} ${Fs.days} ${fs("days")}` : "";
+       Ms = `${Us?`${fs(Os?"an average of":"reaching")} ${Bs(Ks)}${ss} (${fs("the goal")}${Ts?"":`; ${As}`})`:`${fs(Os?"an average above":"above")} ${Bs(Ks)}${ss}${Ts?"":` (${As})`}`} ${Hs}${Us||null===ls?"":` (${fs("the goal is")} ${Bs(ls)})`}.`
```

#### 2627. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26981` → after: `L26981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26981) · [Before (L26981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26981)

```diff
-       XC = null !== iC && iC.high >= AC ? ` ${lC("In the last")} ${cE} ${lC("days, single days went from")} ${HE(iC.low)} ${lC("to")} ${kC(iC.high)}, ${lC("so go by the average")}.` : "";
+       es = null !== ys && ys.high >= Ks ? ` ${fs("In the last")} ${ON} ${fs("days, single days went from")} ${bN(ys.low)} ${fs("to")} ${Bs(ys.high)}, ${fs("so go by the average")}.` : "";
```

#### 2628. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26986` → after: `L26986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26986) · [Before (L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26986)

```diff
-         RC = [`${lC("In")} ${LC.days} ${lC("days")}, ${lC("check")} `, mE(CC), "days" !== LC.kind || QC ? "" : ` ${lC("over those days")}`, `: ${lC("now")} `, ...hC, `, ${lC("and")} ${yC}`];
+         ns = [`${fs("In")} ${Fs.days} ${fs("days")}, ${fs("check")} `, XN(ss), "days" !== Fs.kind || Os ? "" : ` ${fs("over those days")}`, `: ${fs("now")} `, ...as, `, ${fs("and")} ${Ms}`];
```

#### 2629. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26989` → after: `L26989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26989) · [Before (L26989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26989)

```diff
-         RC = [`${lC("When")} ${LC.at} ${lC("has about")} ${HE(LC.players)} ${lC("players")}, ${lC("check")} `, mE(CC), `: ${yC}`]
+         ns = [`${fs("When")} ${Fs.at} ${fs("has about")} ${bN(Fs.players)} ${fs("players")}, ${fs("check")} `, XN(ss), `: ${Ms}`]
```

#### 2630. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26994` → after: `L26994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26994) · [Before (L26994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26994)

```diff
-           DC = [`${lC("After your change, wait")} ${LC.days} ${lC("days")} (${lC("about")} ${HE(LC.count)} `, "plays" === LC.counts ? lC("new plays") : lC("new players at that step"), `), ${lC("for the chart to count only those, then check")} `, mE(CC), ": "];
+           Qs = [`${fs("After your change, wait")} ${Fs.days} ${fs("days")} (${fs("about")} ${bN(Fs.count)} `, "plays" === Fs.counts ? fs("new plays") : fs("new players at that step"), `), ${fs("for the chart to count only those, then check")} `, XN(ss), ": "];
```

#### 2631. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L26997` → after: `L26997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R26997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L26997) · [Before (L26997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L26997)

```diff
-           DC = [`${lC("After your change, wait")} ${LC.days} ${lC("days, then check")} `, mE(CC), QC ? ": " : ` ${lC("over those days")}: `];
+           Qs = [`${fs("After your change, wait")} ${Fs.days} ${fs("days, then check")} `, XN(ss), Os ? ": " : ` ${fs("over those days")}: `];
```

#### 2632. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27000` → after: `L27000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27000) · [Before (L27000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27000)

```diff
-           DC = [`${lC("After your change, wait until")} ${LC.at} ${lC("has about")} ${HE(LC.players)} ${lC("players")} (${HE(LC.more)} ${lC("more")}), ${lC("then check")} `, mE(CC), ": "]
+           Qs = [`${fs("After your change, wait until")} ${Fs.at} ${fs("has about")} ${bN(Fs.players)} ${fs("players")} (${bN(Fs.more)} ${fs("more")}), ${fs("then check")} `, XN(ss), ": "]
```

#### 2633. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27002` → after: `L27002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27002) · [Before (L27002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27002)

```diff
-       RC = [`${"sessionsLasting"===aC.kind&&void 0!==aC.after?`${lC("Your change starts at")} ${aC.after} ${lC("minutes, so this checks the")} ${aC.minutes}${lC("-minute mark")}. `:""}${lC("Now")}: `, ...hC, ". ", ...DC, yC, XC]
+       ns = [`${"sessionsLasting"===ws.kind&&void 0!==ws.after?`${fs("Your change starts at")} ${ws.after} ${fs("minutes, so this checks the")} ${ws.minutes}${fs("-minute mark")}. `:""}${fs("Now")}: `, ...as, ". ", ...Qs, Ms, es]
```

#### 2634. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27007` → after: `L27007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27007) · [Before (L27007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27007)

```diff
-       undo: null === CC.undo ? null : [`${lC("If it got worse, put back")} `, {
+       undo: null === ss.undo ? null : [`${fs("If it got worse, put back")} `, {
```

#### 2635. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27009` → after: `L27009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27009) · [Before (L27009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27009)

```diff
-       }, ...null === CC.undo.inside ? [] : [` ${lC("inside")} `, {
+       }, ...null === ss.undo.inside ? [] : [` ${fs("inside")} `, {
```

#### 2636. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27023` → after: `L27023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27023) · [Before (L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27023)

```diff
-       children: [(0, ZC.jsx)(EC.b, {
+       children: [(0, ts.jsx)(Ns.e, {
```

#### 2637. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27057-L27058` → after: `L27057-L27058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27057-L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27057-L27058) · [Before (L27057-L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27057-L27058)

```diff
-     t: hC
-   } = (0, kC.E)(), QC = null === KC ? null : JE(lC, KC, PC, cC.constantLines), rC = function(CC, DC) {
+     t: as
+   } = (0, Bs.D)(), Os = null === ls ? null : zN(fs, ls, Ds, Hs.constantLines), As = function(ss, Qs) {
```

#### 2638. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27064` → after: `L27064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27064) · [Before (L27064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27064)

```diff
-   }(QC, KC).join("\n"), yC = (0, oC.useMemo)((() => "" === rC ? yW : rC.split("\n")), [rC]), iC = null !== QC && null !== KC && cC.isOlder ? rZ(QC, KC, LC) : null, {
+   }(Os, ls).join("\n"), Ms = (0, Ts.useMemo)((() => "" === As ? eY : As.split("\n")), [As]), ys = null !== Os && null !== ls && Hs.isOlder ? Od(Os, ls, Fs) : null, {
```

#### 2639. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27129` → after: `L27129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27129) · [Before (L27129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27129)

```diff
-   }(null !== (DC = null === nC || void 0 === nC ? void 0 : nC.nextChange) && void 0 !== DC ? DC : xC) : {
+   }(null !== (Qs = null === Gs || void 0 === Gs ? void 0 : Gs.nextChange) && void 0 !== Qs ? Qs : cs) : {
```

#### 2640. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27134-L27135` → after: `L27134-L27135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27134-L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27134-L27135) · [Before (L27134-L27135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27134-L27135)

```diff
-     return lC.steps.indexOf(null !== (DC = uC.get(CC)) && void 0 !== DC ? DC : CC)
-   }, sC = wC.steps.length, UC = wC.steps.filter((CC => jC.includes(BC(CC)))).length, TC = null !== PC && null !== wC.target && hX(wC.target, PC.change), dC = null !== PC && (null === QC ? xC : lC).blocks.some((CC => "list" === CC.kind ? CC.items.some((CC => hX(CC.text, PC.change) … [truncated]
+     return fs.steps.indexOf(null !== (Qs = ks.get(ss)) && void 0 !== Qs ? Qs : ss)
+   }, ds = Cs.steps.length, rs = Cs.steps.filter((ss => hs.includes(Ls(ss)))).length, us = null !== Ds && null !== Cs.target && ae(Cs.target, Ds.change), Is = null !== Ds && (null === Os ? cs : fs).blocks.some((ss => "list" === ss.kind ? ss.items.some((ss => ae(ss.text, Ds.change) … [truncated]
```

#### 2641. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27138-L27139` → after: `L27138-L27139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27138-L27139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27138-L27139) · [Before (L27138-L27139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27138-L27139)

```diff
-     t: hC
-   }), IC = XC && null !== QC ? null : null === PC || TC || dC ? wC.target : cW(PC, hC), eC = null === PC || TC || dC ? null : sl(PC.statKey), qC = wC.blocks.map(((CC, DC) => {
+     t: as
+   }), xs = es && null !== Os ? null : null === Ds || us || Is ? Cs.target : BY(Ds, as), qs = null === Ds || us || Is ? null : Jf(Ds.statKey), ms = Cs.blocks.map(((ss, Qs) => {
```

#### 2642. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27179` → after: `L27179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27179) · [Before (L27179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27179)

```diff
-       children: [(0, ZC.jsx)(EC.b, {
+       children: [(0, ts.jsx)(Ns.e, {
```

#### 2643. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27184` → after: `L27184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27184) · [Before (L27184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27184)

```diff
-         children: [null === wC.title ? hC(ub) : `${hC(ub)}:`, null !== wC.title && (0, ZC.jsxs)("span", {
+         children: [null === Cs.title ? as(ZU) : `${as(ZU)}:`, null !== Cs.title && (0, ts.jsxs)("span", {
```

#### 2644. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27192` → after: `L27192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27192) · [Before (L27192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27192)

```diff
-         children: `${UC}/${sC}`
+         children: `${rs}/${ds}`
```

#### 2645. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27197` → after: `L27197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27197) · [Before (L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27197)

```diff
-       t: hC
+       t: as
```

#### 2646. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27207` → after: `L27207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27207) · [Before (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27207)

```diff
-       children: [(0, ZC.jsx)(EC.b, {
+       children: [(0, ts.jsx)(Ns.e, {
```

#### 2647. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27220` → after: `L27220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27220) · [Before (L27220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27220)

```diff
-             t: hC
+             t: as
```

#### 2648. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27226` → after: `L27226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27226) · [Before (L27226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27226)

```diff
-       children: [(0, ZC.jsx)(EC.b, {
+       children: [(0, ts.jsx)(Ns.e, {
```

#### 2649. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27231` → after: `L27231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27231) · [Before (L27231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27231)

```diff
-           parts: jJ(EZ(iC, hC, vC), uJ(cC.worldCode, hC)),
+           parts: ki(nd(ys, as, vs), Ci(Hs.worldCode, as)),
```

#### 2650. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27242` → after: `L27242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27242) · [Before (L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27242)

```diff
-       children: [(0, ZC.jsx)(EC.b, {
+       children: [(0, ts.jsx)(Ns.e, {
```

#### 2651. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27247` → after: `L27247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27247) · [Before (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27247)

```diff
-           children: [hC("Then"), ":"]
+           children: [as("Then"), ":"]
```

#### 2652. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27261` → after: `L27261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27261) · [Before (L27261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27261)

```diff
-     PC = 1 === aC ? oC("in the first minute") : aC < 1 ? oC("this early") : `${oC("in the first")} ${aC} ${oC("minutes")}`,
+     Ds = 1 === ws ? Ts("in the first minute") : ws < 1 ? Ts("this early") : `${Ts("in the first")} ${ws} ${Ts("minutes")}`,
```

#### 2653. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27266` → after: `L27266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27266) · [Before (L27266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27266)

```diff
-     children: lC ? `${oC("Nobody dies")} ${PC} ${oC("in your game, so this may not help")}.` : `${oC("Studio sees no deaths")} ${PC} (${oC("the earliest")}, ${DC.earliest.name}, ${oC("comes at")} ${AC} ${oC("min on average")}), ${oC("so this may not be why players leave")}.`
+     children: fs ? `${Ts("Nobody dies")} ${Ds} ${Ts("in your game, so this may not help")}.` : `${Ts("Studio sees no deaths")} ${Ds} (${Ts("the earliest")}, ${Qs.earliest.name}, ${Ts("comes at")} ${Ks} ${Ts("min on average")}), ${Ts("so this may not be why players leave")}.`
```

#### 2654. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27279` → after: `L27279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27279) · [Before (L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27279)

```diff
-   } = (0, kC.E)(), vC = PC.blocks.flatMap((CC => {
+   } = (0, Bs.D)(), vs = Ds.blocks.flatMap((ss => {
```

#### 2655. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27281-L27282` → after: `L27281-L27282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27281-L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27281-L27282) · [Before (L27281-L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27281-L27282)

```diff
-     return "list" === CC.kind ? [null !== (DC = null === (lC = CC.items[0]) || void 0 === lC ? void 0 : lC.text) && void 0 !== DC ? DC : ""] : "paragraph" === CC.kind ? [CC.text] : []
-   }))[0], bC = null !== (DC = null !== (lC = null !== (oC = null !== (aC = PC.title) && void 0 !== aC ? aC : null === AC ? null : cW(AC, LC)) && void 0 !== oC ? oC : PC.target) && void 0 !== lC ? lC : vC) && void 0 !== DC ? DC : null;
+     return "list" === ss.kind ? [null !== (Qs = null === (fs = ss.items[0]) || void 0 === fs ? void 0 : fs.text) && void 0 !== Qs ? Qs : ""] : "paragraph" === ss.kind ? [ss.text] : []
+   }))[0], Us = null !== (Qs = null !== (fs = null !== (Ts = null !== (ws = Ds.title) && void 0 !== ws ? ws : null === Ks ? null : BY(Ks, Fs)) && void 0 !== Ts ? Ts : Ds.target) && void 0 !== fs ? fs : vs) && void 0 !== Qs ? Qs : null;
```

#### 2656. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27285` → after: `L27285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27285) · [Before (L27285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27285)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2657. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27322` → after: `L27322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27322) · [Before (L27322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27322)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2658. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27361` → after: `L27361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27361) · [Before (L27361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27361)

```diff
-   var DC, lC, aC, PC, AC, KC, LC, vC, bC, cC, hC, kC, QC;
+   var Qs, fs, ws, Ds, Ks, ls, Fs, vs, Us, Hs, as, Bs, Os;
```

#### 2659. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27380` → after: `L27380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27380) · [Before (L27380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27380)

```diff
-     return null !== (CC = du(rC, yC, SC)) && void 0 !== CC ? CC : function(CC, DC, lC, oC) {
+     return null !== (ss = JC(As, Ms, Zs)) && void 0 !== ss ? ss : function(ss, Qs, fs, Ts) {
```

#### 2660. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27384` → after: `L27384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27384) · [Before (L27384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27384)

```diff
-       const KC = null !== (aC = aH[AC[1].toLowerCase()]) && void 0 !== aC ? aC : Number(AC[1]),
+       const ls = null !== (ws = Kz[Ks[1].toLowerCase()]) && void 0 !== ws ? ws : Number(Ks[1]),
```

#### 2661. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27386` → after: `L27386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27386) · [Before (L27386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27386)

```diff
-       if (KC < 1 || CC.length > OP.x || GV.test(DC) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(LC)) return null;
+       if (ls < 1 || ss.length > YD.v || RE.test(Qs) || /\b(?:if|for|while|now|function|setTimeout|setInterval)\b|=>/.test(Fs)) return null;
```

#### 2662. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27390` → after: `L27390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27390) · [Before (L27390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27390)

```diff
-           return null !== (DC = null === (lC = PH.exec(CC)) || void 0 === lC ? void 0 : lC[1]) && void 0 !== DC ? DC : null
+           return null !== (Qs = null === (fs = lz.exec(ss)) || void 0 === fs ? void 0 : fs[1]) && void 0 !== Qs ? Qs : null
```

#### 2663. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27393-L27395` → after: `L27393-L27395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27393-L27395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27393-L27395) · [Before (L27393-L27395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27393-L27395)

```diff
-         hC = hH(DC, oC),
-         kC = null !== (PC = DC.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== PC ? PC : [],
-         QC = [...hC, ...kC].every((CC => KH.has(CC))) && new Set([...hC, ...kC]).size <= 1,
+         as = Oz(Qs, Ts),
+         Bs = null !== (Ds = Qs.match(/\b(?:on[A-Z]\w*|tick)\b/g)) && void 0 !== Ds ? Ds : [],
+         Os = [...as, ...Bs].every((ss => vz.has(ss))) && new Set([...as, ...Bs]).size <= 1,
```

#### 2664. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27397` → after: `L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27397) · [Before (L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27397)

```diff
-       return null !== cC && 0 !== vC.length && QC && void 0 !== rC ? du([`if (Date.now() - ${rC}[${cC}] >= ${6e4*KC}) {`, ...vC.map((CC => `  ${CC}`)), "}"].join("\n"), "onPlayerJoin", oC) : null
+       return null !== Hs && 0 !== vs.length && Os && void 0 !== As ? JC([`if (Date.now() - ${As}[${Hs}] >= ${6e4*ls}) {`, ...vs.map((ss => `  ${ss}`)), "}"].join("\n"), "onPlayerJoin", Ts) : null
```

#### 2665. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27405` → after: `L27405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27405) · [Before (L27405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27405)

```diff
-       var cC, hC;
+       var Hs, as;
```

#### 2666. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27413` → after: `L27413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27413) · [Before (L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27413)

```diff
-         }))).size ? DC[0] : null !== (cC = null === (hC = kH(oC, CC, lC)[0]) || void 0 === hC ? void 0 : hC.event) && void 0 !== cC ? cC : null,
+         }))).size ? Qs[0] : null !== (Hs = null === (as = Az(Ts, ss, fs)[0]) || void 0 === as ? void 0 : as.event) && void 0 !== Hs ? Hs : null,
```

#### 2667. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27427` → after: `L27427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27427) · [Before (L27427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27427)

```diff
-     if (void 0 === QC || null === DC || DC.length > OP.x) return null;
+     if (void 0 === Os || null === Qs || Qs.length > YD.v) return null;
```

#### 2668. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27429` → after: `L27429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27429) · [Before (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27429)

```diff
-       yC = new Set([...null !== (PC = QC.params) && void 0 !== PC ? PC : [], ...null !== (AC = QC.idNames) && void 0 !== AC ? AC : [], ...null !== (KC = null === (LC = QC.body) || void 0 === LC ? void 0 : LC.locals) && void 0 !== KC ? KC : []]),
+       Ms = new Set([...null !== (Ds = Os.params) && void 0 !== Ds ? Ds : [], ...null !== (Ks = Os.idNames) && void 0 !== Ks ? Ks : [], ...null !== (ls = null === (Fs = Os.body) || void 0 === Fs ? void 0 : Fs.locals) && void 0 !== ls ? ls : []]),
```

#### 2669. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27433-L27434` → after: `L27433-L27434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27433-L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27433-L27434) · [Before (L27433-L27434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27433-L27434)

```diff
-           AC = null !== (DC = null === (oC = CC.numberExpression) || void 0 === oC ? void 0 : oC.trim()) && void 0 !== DC ? DC : "",
-           KC = null === PC ? void 0 : (null !== (aC = lC.functions) && void 0 !== aC ? aC : []).find((CC => CC.name === PC[PC.length - 1])),
+           Ks = null !== (Qs = null === (Ts = ss.numberExpression) || void 0 === Ts ? void 0 : Ts.trim()) && void 0 !== Qs ? Qs : "",
+           ls = null === Ds ? void 0 : (null !== (ws = fs.functions) && void 0 !== ws ? ws : []).find((ss => ss.name === Ds[Ds.length - 1])),
```

#### 2670. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27447` → after: `L27447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27447) · [Before (L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27447)

```diff
-   }(yC, rC, SC, RC) : null), [UC, yC, rC, SC, RC]), dC = null !== (DC = null === UC || void 0 === UC ? void 0 : UC.code) && void 0 !== DC ? DC : rC, MC = null !== (lC = null !== (aC = null === UC || void 0 === UC ? void 0 : UC.where) && void 0 !== aC ? aC : null === TC || void 0  … [truncated]
+   }(Ms, As, Zs, ns) : null), [rs, Ms, As, Zs, ns]), Is = null !== (Qs = null === rs || void 0 === rs ? void 0 : rs.code) && void 0 !== Qs ? Qs : As, ps = null !== (fs = null !== (ws = null === rs || void 0 === rs ? void 0 : rs.where) && void 0 !== ws ? ws : null === us || void 0  … [truncated]
```

#### 2671. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27452` → after: `L27452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27452) · [Before (L27452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27452)

```diff
-     const DC = null === IC ? dC : IC.code;
+     const Qs = null === xs ? Is : xs.code;
```

#### 2672. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27456` → after: `L27456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27456) · [Before (L27456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27456)

```diff
-       runnable: null === lC || null === oC ? lC : {
+       runnable: null === fs || null === Ts ? fs : {
```

#### 2673. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27462-L27463` → after: `L27462-L27463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27462-L27463) · [Before (L27462-L27463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27462-L27463)

```diff
-   }), [IC, dC, MC, SC, BC, sC]), tC = null !== (PC = null === eC || void 0 === eC ? void 0 : eC.code) && void 0 !== PC ? PC : null, FC = (0, oC.useMemo)((() => null === (null === eC || void 0 === eC ? void 0 : eC.once) || null === eC ? [] : [eC.once.name]), [eC]), JC = (0, oC.use … [truncated]
-     return !(null === CC || CC.length > OP.x) && FZ(CC).split("\n").some((CC => dZ.test(CC) && eZ.test(CC)))
+   }), [xs, Is, ps, Zs, Ls, ds]), is = null !== (Ds = null === qs || void 0 === qs ? void 0 : qs.code) && void 0 !== Ds ? Ds : null, Vs = (0, Ts.useMemo)((() => null === (null === qs || void 0 === qs ? void 0 : qs.once) || null === qs ? [] : [qs.once.name]), [qs]), Es = (0, Ts.use … [truncated]
+     return !(null === ss || ss.length > YD.v) && qd(ss).split("\n").some((ss => Jd.test(ss) && Id.test(ss)))
```

#### 2674. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27467` → after: `L27467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27467) · [Before (L27467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27467)

```diff
-     const CC = [...Gj(null !== dC && void 0 !== dC ? dC : "", zC, !0), ...Gj(XC, zC)];
+     const ss = [...bk(null !== Is && void 0 !== Is ? Is : "", os, !0), ...bk(es, os)];
```

#### 2675. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27489` → after: `L27489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27489) · [Before (L27489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27489)

```diff
-       const [, cC, hC, kC] = bC, QC = yv(hC), rC = null !== (aC = null === QC || void 0 === QC ? void 0 : QC.key) && void 0 !== aC ? aC : hC, yC = `${rC}: ${kC.trim()},`, iC = null === DC || null === (PC = Bv.exec(DC)) || void 0 === PC ? void 0 : PC[1];
+       const [, Hs, as, Bs] = Us, Os = nv(as), As = null !== (ws = null === Os || void 0 === Os ? void 0 : Os.key) && void 0 !== ws ? ws : as, Ms = `${As}: ${Bs.trim()},`, ys = null === Qs || null === (Ds = tv.exec(Qs)) || void 0 === Ds ? void 0 : Ds[1];
```

#### 2676. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27499-L27500` → after: `L27499-L27500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27499-L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27499-L27500) · [Before (L27499-L27500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27499-L27500)

```diff
-       if (null === QC && void 0 === cC && (null === XC || void 0 === XC ? void 0 : XC[2]) === hC) return {
-         code: `${XC[1]} ${hC} = ${kC.trim()}`,
+       if (null === Os && void 0 === Hs && (null === es || void 0 === es ? void 0 : es[2]) === as) return {
+         code: `${es[1]} ${as} = ${Bs.trim()}`,
```

#### 2677. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27503` → after: `L27503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27503) · [Before (L27503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27503)

```diff
-       if (null === QC || !0 !== (null === lC || void 0 === lC ? void 0 : lC.has(hC))) return {
+       if (null === Os || !0 !== (null === fs || void 0 === fs ? void 0 : fs.has(as))) return {
```

#### 2678. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27514` → after: `L27514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27514) · [Before (L27514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27514)

```diff
-       const RC = null === KC || void 0 === KC ? void 0 : KC.get(hC),
+       const ns = null === ls || void 0 === ls ? void 0 : ls.get(as),
```

#### 2679. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27516` → after: `L27516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27516) · [Before (L27516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27516)

```diff
-         xC = void 0 !== RC && RC.startsWith(`${rC}:`) ? RC : null !== EC && EC[1] === hC ? `${rC}: ${EC[2].trim()},` : null;
+         cs = void 0 !== ns && ns.startsWith(`${As}:`) ? ns : null !== Ns && Ns[1] === as ? `${As}: ${Ns[2].trim()},` : null;
```

#### 2680. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27519` → after: `L27519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27519) · [Before (L27519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27519)

```diff
-         where: `${oC("Replace the line")} \`${xC}\` ${oC("inside")} \`${QC.object}\``
+         where: `${Ts("Replace the line")} \`${cs}\` ${Ts("inside")} \`${Os.object}\``
```

#### 2681. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27522` → after: `L27522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27522) · [Before (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27522)

```diff
-         where: void 0 === iC ? `${oC("Replace the line starting")} \`${rC}:\` ${oC("inside")} \`${QC.object}\`` : DC
+         where: void 0 === ys ? `${Ts("Replace the line starting")} \`${As}:\` ${Ts("inside")} \`${Os.object}\`` : Qs
```

#### 2682. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27533` → after: `L27533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27533) · [Before (L27533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27533)

```diff
-         AC = null === PC ? void 0 : null !== (lC = DC.get(PC[1])) && void 0 !== lC ? lC : DC.get(null !== (oC = null === (aC = yv(PC[1])) || void 0 === aC ? void 0 : aC.key) && void 0 !== oC ? oC : ""),
+         Ks = null === Ds ? void 0 : null !== (fs = Qs.get(Ds[1])) && void 0 !== fs ? fs : Qs.get(null !== (Ts = null === (ws = nv(Ds[1])) || void 0 === ws ? void 0 : ws.key) && void 0 !== Ts ? Ts : ""),
```

#### 2683. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27543` → after: `L27543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27543) · [Before (L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27543)

```diff
-     if (null !== qC) return null !== (CC = qC.added) && void 0 !== CC ? CC : {
+     if (null !== ms) return null !== (ss = ms.added) && void 0 !== ss ? ss : {
```

#### 2684. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27566` → after: `L27566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27566) · [Before (L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27566)

```diff
-   }), [qC, eC, tC, MC, SC, FC]), aD = null === DD ? pC : 0 === oD.top.length ? nC("Paste at the bottom of your World Code") : oD.join.length > 0 ? nC("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === oD.top.length ? nC("Paste the line abov … [truncated]
+   }), [ms, qs, is, ps, Zs, Vs]), KQ = null === TQ ? QQ : 0 === DQ.top.length ? Gs("Paste at the bottom of your World Code") : DQ.join.length > 0 ? Gs("Paste the lines above where they say, and this at the bottom of your World Code") : 1 === DQ.top.length ? Gs("Paste the line abov … [truncated]
```

#### 2685. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27568-L27569` → after: `L27568-L27569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27568-L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27568-L27569) · [Before (L27568-L27569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27568-L27569)

```diff
-     return null === DD ? CC : CC.filter((CC => !DD.params.includes(CC)))
-   }), [qC, tC, MC, SC, FC, DD]), AD = null === WC && null === mC && 0 === GC.length && 0 === fC.length && (null !== qC || 0 === PD.length) && !VC, KD = AD && (null === (null === eC || void 0 === eC ? void 0 : eC.once) || null !== (null === eC || void 0 === eC ? void 0 : eC.loopNa … [truncated]
+     return null === TQ ? ss : ss.filter((ss => !TQ.params.includes(ss)))
+   }), [ms, is, ps, Zs, Vs, TQ]), FQ = null === bs && null === Ws && 0 === Rs.length && 0 === Xs.length && (null !== ms || 0 === lQ.length) && !Ys, vQ = FQ && (null === (null === qs || void 0 === qs ? void 0 : qs.once) || null !== (null === qs || void 0 === qs ? void 0 : qs.loopNa … [truncated]
```

#### 2686. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27576` → after: `L27576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27576) · [Before (L27576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27576)

```diff
-       return `${CC.slice(0,PC)}${DC.test} && ${oC.cond}${CC.slice(PC+oC.cond.length)}`
+       return `${ss.slice(0,Ds)}${Qs.test} && ${Ts.cond}${ss.slice(Ds+Ts.cond.length)}`
```

#### 2687. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27580` → after: `L27580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27580) · [Before (L27580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27580)

```diff
-     return null === PC || /^(?:const|let|var|class|function)\b/.test(PC) || /;\s*\S/.test(fw(PC)) ? [`if (${DC.test}) {`, ...aC.map((CC => `  ${CC}`)), "}"].join("\n") : `if (${DC.test}) ${PC}`
+     return null === Ds || /^(?:const|let|var|class|function)\b/.test(Ds) || /;\s*\S/.test(gj(Ds)) ? [`if (${Qs.test}) {`, ...ws.map((ss => `  ${ss}`)), "}"].join("\n") : `if (${Qs.test}) ${Ds}`
```

#### 2688. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27588` → after: `L27588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27588) · [Before (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27588)

```diff
-   }(LD.after, vD) : bD ? null : KD && null === DD ? NZ(QS(NC, pC, SC, XC), XC, SC) : null), [LD, vD, bD, KD, DD, NC, pC, SC, XC]), hD = null !== (AC = null === qC || void 0 === qC ? void 0 : qC.added) && void 0 !== AC ? AC : null, kD = (0, oC.useMemo)((() => null === hD ? null :  … [truncated]
+   }(UQ.after, HQ) : aQ ? null : vQ && null === TQ ? od(Oh(sQ, QQ, Zs, es), es, Zs) : null), [UQ, HQ, aQ, vQ, TQ, sQ, QQ, Zs, es]), OQ = null !== (Ks = null === ms || void 0 === ms ? void 0 : ms.added) && void 0 !== Ks ? Ks : null, AQ = (0, Ts.useMemo)((() => null === OQ ? null :  … [truncated]
```

#### 2689. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27599` → after: `L27599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27599) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27599)

```diff
-     ["leftOut", (null !== (KC = null === IC || void 0 === IC ? void 0 : IC.leftOut.length) && void 0 !== KC ? KC : 0) > 0],
+     ["leftOut", (null !== (ls = null === xs || void 0 === xs ? void 0 : xs.leftOut.length) && void 0 !== ls ? ls : 0) > 0],
```

#### 2690. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27605` → after: `L27605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27605) · [Before (L27605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27605)

```diff
-   }))) || void 0 === vC ? void 0 : vC[0]) && void 0 !== LC ? LC : null, rD = CC => !BC || QD === CC, yD = rD("leftOut") ? jW(null !== (bC = null === IC || void 0 === IC ? void 0 : IC.leftOut) && void 0 !== bC ? bC : [], BC) : [], iD = (0, oC.useMemo)((() => null !== LD ? {
+   }))) || void 0 === vs ? void 0 : vs[0]) && void 0 !== Fs ? Fs : null, yQ = ss => !Ls || MQ === ss, eQ = yQ("leftOut") ? ZY(null !== (Us = null === xs || void 0 === xs ? void 0 : xs.leftOut) && void 0 !== Us ? Us : [], Ls) : [], nQ = (0, Ts.useMemo)((() => null !== UQ ? {
```

#### 2691. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27612` → after: `L27612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27612) · [Before (L27612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27612)

```diff
-     if ((null !== (oC = DC.match(/\([^()]*\)/g)) && void 0 !== oC ? oC : []).some((CC => !wT.test(CC))) || nT.test(DC) || kS(CC)) return null;
+     if ((null !== (Ts = Qs.match(/\([^()]*\)/g)) && void 0 !== Ts ? Ts : []).some((ss => !CJ.test(ss))) || jJ.test(Qs) || Bh(ss)) return null;
```

#### 2692. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27617` → after: `L27617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27617) · [Before (L27617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27617)

```diff
-     return (0, VP.e)(AC, /return(?![\w$])/, VP.o).length > 0 || aC.body.locals.some((CC => Gk(AC, CC) && !fk(AC, CC))) ? null : {
+     return (0, gD.f)(Ks, /return(?![\w$])/, gD.n).length > 0 || ws.body.locals.some((ss => RB(Ks, ss) && !XB(Ks, ss))) ? null : {
```

#### 2693. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27623-L27624` → after: `L27623-L27624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27623-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27623-L27624) · [Before (L27623-L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27623-L27624)

```diff
-     const DC = CC === pC ? iD : null,
-       lC = CC === pC && null !== TC && pC === TC.name ? TC : null;
+     const Qs = ss === QQ ? nQ : null,
+       fs = ss === QQ && null !== us && QQ === us.name ? us : null;
```

#### 2694. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27639` → after: `L27639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27639) · [Before (L27639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27639)

```diff
-           title: `${DC.after.source}, ${nC("line")} ${DC.after.line}: ${DC.after.text}`,
+           title: `${Qs.after.source}, ${Gs("line")} ${Qs.after.line}: ${Qs.after.text}`,
```

#### 2695. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27665` → after: `L27665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27665) · [Before (L27665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27665)

```diff
-           children: [(0, ZC.jsx)(EC.b, {
+           children: [(0, ts.jsx)(Ns.e, {
```

#### 2696. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27670` → after: `L27670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27670) · [Before (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27670)

```diff
-           code: null !== (cC = null !== (hC = null === DD || void 0 === DD ? void 0 : DD.code) && void 0 !== hC ? hC : vD) && void 0 !== cC ? cC : NC,
+           code: null !== (Hs = null !== (as = null === TQ || void 0 === TQ ? void 0 : TQ.code) && void 0 !== as ? as : HQ) && void 0 !== Hs ? Hs : sQ,
```

#### 2697. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27675` → after: `L27675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27675) · [Before (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27675)

```diff
-           children: ZH(null !== (kC = null !== (QC = null === DD || void 0 === DD ? void 0 : DD.code) && void 0 !== QC ? QC : vD) && void 0 !== kC ? kC : NC, "next-change-code", xC, "pasteCode")
+           children: Jz(null !== (Bs = null !== (Os = null === TQ || void 0 === TQ ? void 0 : TQ.code) && void 0 !== Os ? Os : HQ) && void 0 !== Bs ? Bs : sQ, "next-change-code", cs, "pasteCode")
```

#### 2698. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27714` → after: `L27714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27714) · [Before (L27714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27714)

```diff
-         }), "):", " ", null === JC.line ? `"${JC.text}"` : (0, ZC.jsx)("code", {
+         }), "):", " ", null === Es.line ? `"${Es.text}"` : (0, ts.jsx)("code", {
```

#### 2699. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27797` → after: `L27797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27797) · [Before (L27797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27797)

```diff
-     children: [(0, ZC.jsx)(EC.b, {
+     children: [(0, ts.jsx)(Ns.e, {
```

#### 2700. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27815` → after: `L27815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27815) · [Before (L27815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27815)

```diff
-       children: [aC > 0 && (aC === DC.length - 1 ? ` ${lC("and")} ` : ", "), (0, ZC.jsx)("code", {
+       children: [ws > 0 && (ws === Qs.length - 1 ? ` ${fs("and")} ` : ", "), (0, ts.jsx)("code", {
```

#### 2701. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L27824` → after: `L27824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R27824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/120.js#L27824) · [Before (L27824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/120.js#L27824)

```diff
-   return CC.length <= 1 ? null !== (lC = CC[0]) && void 0 !== lC ? lC : "" : `${CC.slice(0,-1).join(", ")} ${DC("and")} ${CC[CC.length-1]}`
+   return ss.length <= 1 ? null !== (fs = ss[0]) && void 0 !== fs ? fs : "" : `${ss.slice(0,-1).join(", ")} ${Qs("and")} ${ss[ss.length-1]}`
```
