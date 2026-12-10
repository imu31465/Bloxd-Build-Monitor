# Changed — Bundle Modifications Report (Part 008 / 148)

- **Updated at**: `2026-12-11T03:19 JST`
- **Part**: `8 / 148` (**353** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/115.js` (u5xdw.1043d2f9 → b4ruis.e87503e6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/115.js` (2927 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387)

#### 710. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9515-L9518` → after: `L9513-L9516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9513-L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9513-L9516) · [Before (L9515-L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9515-L9518)

```diff
-                         Vr = rr.map(((rr, Wr) => {
-                           if (void 0 === rr.usedIn || or.has(Wr)) return `- ${mr[Wr]}`;
-                           const Vr = xr[Wr];
-                           return null === Vr ? `- ${mr[Wr]}, used in: ${rr.usedIn}` : `- ${mr[Wr]}, used in: ${rr.usedIn.replace(/;$/,"")}. So ${Vr}`
+                         Lf = ff.map(((ff, tf) => {
+                           if (void 0 === ff.usedIn || If.has(tf)) return `- ${bf[tf]}`;
+                           const Lf = ef[tf];
+                           return null === Lf ? `- ${bf[tf]}, used in: ${ff.usedIn}` : `- ${bf[tf]}, used in: ${ff.usedIn.replace(/;$/,"")}. So ${Lf}`
```

#### 711. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9520` → after: `L9518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9518) · [Before (L9520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9520)

```diff
-                       if ([dr, ...Vr].join("\n").length <= Wr) return [dr, ...Vr]
+                       if ([Ef, ...Lf].join("\n").length <= tf) return [Ef, ...Lf]
```

#### 712. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9522-L9546` → after: `L9520-L9544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9520-L9544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9520-L9544) · [Before (L9522-L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9522-L9546)

```diff
-                     const Rr = eX(mr, Math.min(Wr, or) - 40, (rr => `and ${rr} more`));
-                     return 0 === Rr.length ? [] : [`Constants my code is tuned by: ${Wn(Rr).join("; ")}.`]
-                   }(rr.constants, Math.max(Vr("constants"), Math.min(Qr, Math.floor(or * bX))), Vr("constants"))), null !== lr && Zr.push(lr), Zr
-                 }
-                 const rn = /^(.+?) \{ (.*) \}$/;
- 
-                 function Wn(rr) {
-                   const Wr = [];
-                   let or = null;
-                   for (const xr of rr) {
-                     var mr;
-                     const rr = rn.exec(xr);
-                     null === rr || (null === (mr = or) || void 0 === mr ? void 0 : mr.object) !== rr[1] ? (or = null === rr ? null : {
-                       object: rr[1],
-                       properties: [rr[2]]
-                     }, Wr.push(xr)) : (or.properties.push(rr[2]), Wr[Wr.length - 1] = `${or.object} { ${or.properties.join(", ")} }`)
- ... (9 more removed lines; see GitHub link above)
+                     const af = Nc(bf, Math.min(tf, If) - 40, (ff => `and ${ff} more`));
+                     return 0 === af.length ? [] : [`Constants my code is tuned by: ${es(af).join("; ")}.`]
+                   }(ff.constants, Math.max(Lf("constants"), Math.min(kf, Math.floor(If * mc))), Lf("constants"))), null !== Of && nf.push(Of), nf
+                 }
+                 const bs = /^(.+?) \{ (.*) \}$/;
+ 
+                 function es(ff) {
+                   const tf = [];
+                   let If = null;
+                   for (const ef of ff) {
+                     var bf;
+                     const ff = bs.exec(ef);
+                     null === ff || (null === (bf = If) || void 0 === bf ? void 0 : bf.object) !== ff[1] ? (If = null === ff ? null : {
+                       object: ff[1],
+                       properties: [ff[2]]
+                     }, tf.push(ef)) : (If.properties.push(ff[2]), tf[tf.length - 1] = `${If.object} { ${If.properties.join(", ")} }`)
+ ... (9 more added lines; see GitHub link above)
```

#### 713. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9548-L9553` → after: `L9546-L9551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9546-L9551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9546-L9551) · [Before (L9548-L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9548-L9553)

```diff
-                         eventType: Wr,
-                         values: or
-                       } = rr;
-                       const mr = (null !== or && void 0 !== or ? or : []).filter((rr => "" !== rr)),
-                         xr = mr.slice(0, xn).join(", ");
-                       return 0 === mr.length ? Wr : `${Wr} (${xr}${mr.length>xn?", \u2026":""})`
+                         eventType: tf,
+                         values: If
+                       } = ff;
+                       const bf = (null !== If && void 0 !== If ? If : []).filter((ff => "" !== ff)),
+                         ef = bf.slice(0, ns).join(", ");
+                       return 0 === bf.length ? tf : `${tf} (${ef}${bf.length>ns?", \u2026":""})`
```

#### 714. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9555` → after: `L9553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9553) · [Before (L9555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9555)

```diff
-                     dr = new Set(Wr.map((rr => {
+                     Ef = new Set(tf.map((ff => {
```

#### 715. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9557-L9559` → after: `L9555-L9557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9555-L9557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9555-L9557) · [Before (L9557-L9559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9557-L9559)

```diff
-                         eventType: Wr
-                       } = rr;
-                       return Wr.toLowerCase()
+                         eventType: tf
+                       } = ff;
+                       return tf.toLowerCase()
```

#### 716. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9561-L9567` → after: `L9559-L9565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9559-L9565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9559-L9565) · [Before (L9561-L9567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9561-L9567)

```diff
-                     Rr = (null !== (or = null === rr || void 0 === rr ? void 0 : rr.events) && void 0 !== or ? or : []).filter((rr => rr.isLiteralType && !dr.has(rr.eventType.toLowerCase()))).map((rr => rr.eventType)),
-                     gr = [...Zr, ...new Set(Rr)].slice(0, mn + 2);
-                   gr.length > 0 && Vr.push(`- Logs these custom events: ${gr.join(", ")}.`);
-                   const Xr = function(rr) {
-                     var Wr, or;
-                     if (null === rr || void 0 === rr) return null;
-                     const mr = (null !== (Wr = rr.calls) && void 0 !== Wr ? Wr : []).flatMap((rr => {
+                     af = (null !== (If = null === ff || void 0 === ff ? void 0 : ff.events) && void 0 !== If ? If : []).filter((ff => ff.isLiteralType && !Ef.has(ff.eventType.toLowerCase()))).map((ff => ff.eventType)),
+                     df = [...nf, ...new Set(af)].slice(0, Ls + 2);
+                   df.length > 0 && Lf.push(`- Logs these custom events: ${df.join(", ")}.`);
+                   const sf = function(ff) {
+                     var tf, If;
+                     if (null === ff || void 0 === ff) return null;
+                     const bf = (null !== (tf = ff.calls) && void 0 !== tf ? tf : []).flatMap((ff => {
```

#### 717. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9569-L9573` → after: `L9567-L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9567-L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9567-L9571) · [Before (L9569-L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9569-L9573)

```diff
-                           name: Wr,
-                           strings: or,
-                           where: mr
-                         } = rr;
-                         return "onPlayerJoin" !== Bg(mr) || void 0 === or[0] ? [] : "giveItem" === Wr ? [or[0]] : "applyEffect" === Wr ? [`the ${or[0]} effect`] : []
+                           name: tf,
+                           strings: If,
+                           where: bf
+                         } = ff;
+                         return "onPlayerJoin" !== od(bf) || void 0 === If[0] ? [] : "giveItem" === tf ? [If[0]] : "applyEffect" === tf ? [`the ${If[0]} effect`] : []
```

#### 718. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9575` → after: `L9573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9573) · [Before (L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9575)

```diff
-                       xr = (null !== (or = rr.messages) && void 0 !== or ? or : []).filter((rr => {
+                       ef = (null !== (If = ff.messages) && void 0 !== If ? If : []).filter((ff => {
```

#### 719. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9577-L9580` → after: `L9575-L9578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9575-L9578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9575-L9578) · [Before (L9577-L9580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9577-L9580)

```diff
-                           where: Wr
-                         } = rr;
-                         return "onPlayerJoin" === Bg(Wr)
-                       })).slice(0, Ig).map((rr => {
+                           where: tf
+                         } = ff;
+                         return "onPlayerJoin" === od(tf)
+                       })).slice(0, Nd).map((ff => {
```

#### 720. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9582-L9584` → after: `L9580-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9580-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9580-L9582) · [Before (L9582-L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9582-L9584)

```diff
-                           text: Wr
-                         } = rr;
-                         return JSON.stringify(Wr.length > vg ? `${Wr.slice(0,vg-1).trimEnd()}\u2026` : Wr)
+                           text: tf
+                         } = ff;
+                         return JSON.stringify(tf.length > Gd ? `${tf.slice(0,Gd-1).trimEnd()}\u2026` : tf)
```

#### 721. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9586-L9592` → after: `L9584-L9590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9584-L9590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9584-L9590) · [Before (L9586-L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9586-L9592)

```diff
-                       Vr = [...new Set(mr)].slice(0, eg),
-                       Zr = [...0 === Vr.length ? [] : [`gives ${Mg(Vr)}`], ...0 === xr.length ? [] : [`says ${Mg(xr)}`]];
-                     return 0 === Zr.length ? null : Zr.join(", and ")
-                   }(rr);
-                   if (null !== Xr && Vr.push(`- When a player joins (onPlayerJoin), my code already ${Xr}.`), null !== rr && 0 === (null !== (mr = null === (xr = rr.messages) || void 0 === xr ? void 0 : xr.length) && void 0 !== mr ? mr : 0)) {
-                     const Wr = rr.playerText.slice(0, Vn).map((rr => JSON.stringify(pX(rr, Zn))));
-                     Wr.length > 0 && Vr.push(`- Already shows players messages like ${Wr.join(", ")}: an idea can change one, rather than add it again.`)
+                       Lf = [...new Set(bf)].slice(0, vd),
+                       nf = [...0 === Lf.length ? [] : [`gives ${Zd(Lf)}`], ...0 === ef.length ? [] : [`says ${Zd(ef)}`]];
+                     return 0 === nf.length ? null : nf.join(", and ")
+                   }(ff);
+                   if (null !== sf && Lf.push(`- When a player joins (onPlayerJoin), my code already ${sf}.`), null !== ff && 0 === (null !== (bf = null === (ef = ff.messages) || void 0 === ef ? void 0 : ef.length) && void 0 !== bf ? bf : 0)) {
+                     const tf = ff.playerText.slice(0, Es).map((ff => JSON.stringify(Tc(ff, as))));
+                     tf.length > 0 && Lf.push(`- Already shows players messages like ${tf.join(", ")}: an idea can change one, rather than add it again.`)
```

#### 722. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9594` → after: `L9592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9592) · [Before (L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9594)

```diff
-                   return Vr
+                   return Lf
```

#### 723. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9597-L9598` → after: `L9595-L9596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9595-L9596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9595-L9596) · [Before (L9597-L9598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9597-L9598)

```diff
-                 function Rn(rr) {
-                   return rr.split(" / ").pop()
+                 function cs(ff) {
+                   return ff.split(" / ").pop()
```

#### 724. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9601-L9602` → after: `L9599-L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9599-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9599-L9600) · [Before (L9601-L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9601-L9602)

```diff
-                 function gn(rr, Wr) {
-                   return /^-?\d+$/.test(Wr) ? `${rr} ${Wr}` : Wr
+                 function ss(ff, tf) {
+                   return /^-?\d+$/.test(tf) ? `${ff} ${tf}` : tf
```

#### 725. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9605-L9608` → after: `L9603-L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9603-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9603-L9606) · [Before (L9605-L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9605-L9608)

```diff
-                 function Xn(rr, Wr) {
-                   for (const [or, mr] of Object.entries(rr))
-                     if (or !== Sm)
-                       for (const [rr, xr] of Object.entries(mr)) Wr(or, rr, xr)
+                 function Ds(ff, tf) {
+                   for (const [If, bf] of Object.entries(ff))
+                     if (If !== zb)
+                       for (const [ff, ef] of Object.entries(bf)) tf(If, ff, ef)
```

#### 726. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9611-L9613` → after: `L9609-L9611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9609-L9611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9609-L9611) · [Before (L9611-L9613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9611-L9613)

```diff
-                 function nn(rr, Wr) {
-                   Xn(rr, ((rr, or, mr) => {
-                     for (const [xr, Vr] of Object.entries(mr)) Wr(rr, or, xr, Vr)
+                 function zs(ff, tf) {
+                   Ds(ff, ((ff, If, bf) => {
+                     for (const [ef, Lf] of Object.entries(bf)) tf(ff, If, ef, Lf)
```

#### 727. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9616` → after: `L9614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9614) · [Before (L9616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9616)

```diff
-                 const Sn = mV, En = 864e5, Bn = 7, Nn = 6e4, Un = "-", zn = .05, Dn = 1.95;
+                 const us = bL, Xs = 864e5, os = 7, Cs = 6e4, ws = "-", Us = .05, rs = 1.95;
```

#### 728. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9618-L9620` → after: `L9616-L9618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9616-L9618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9616-L9618) · [Before (L9618-L9620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9618-L9620)

```diff
-                 function pn(rr) {
-                   let Wr = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-                   return Math.abs(rr - 1) < zn ? "same" : (Wr ? rr > 1 : rr < 1) ? "better" : "worse"
+                 function Ts(ff) {
+                   let tf = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+                   return Math.abs(ff - 1) < Us ? "same" : (tf ? ff > 1 : ff < 1) ? "better" : "worse"
```

#### 729. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9623-L9627` → after: `L9621-L9625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9621-L9625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9621-L9625) · [Before (L9623-L9627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9623-L9627)

```diff
-                 function Kn(rr) {
-                   let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-                   return null !== rr && void 0 !== rr && Number.isFinite(rr) ? Number(rr.toFixed(Wr)).toLocaleString("en-US", {
-                     maximumFractionDigits: Wr
-                   }) : Un
+                 function Os(ff) {
+                   let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== ff && void 0 !== ff && Number.isFinite(ff) ? Number(ff.toFixed(tf)).toLocaleString("en-US", {
+                     maximumFractionDigits: tf
+                   }) : ws
```

#### 730. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9630-L9631` → after: `L9628-L9629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9628-L9629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9628-L9629) · [Before (L9630-L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9630-L9631)

```diff
-                 function Ln(rr) {
-                   return null === rr || void 0 === rr ? Un : Kn(rr / Nn, 1)
+                 function ks(ff) {
+                   return null === ff || void 0 === ff ? ws : Os(ff / Cs, 1)
```

#### 731. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9634-L9636` → after: `L9632-L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9632-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9632-L9634) · [Before (L9634-L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9634-L9636)

```diff
-                 function Qn(rr) {
-                   let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-                   return null !== rr && void 0 !== rr && Number.isFinite(rr) ? `${Kn(rr,Wr)}%` : Un
+                 function Ks(ff) {
+                   let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+                   return null !== ff && void 0 !== ff && Number.isFinite(ff) ? `${Os(ff,tf)}%` : ws
```

#### 732. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9639-L9642` → after: `L9637-L9640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9637-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9637-L9640) · [Before (L9639-L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9639-L9642)

```diff
-                 function Fn(rr, Wr) {
-                   if (null === rr || null === Wr || 0 === Wr) return Un;
-                   const or = Math.round((rr - Wr) / Wr * 100);
-                   return `${or>0?"+":""}${or}%`
+                 function ls(ff, tf) {
+                   if (null === ff || null === tf || 0 === tf) return ws;
+                   const If = Math.round((ff - tf) / tf * 100);
+                   return `${If>0?"+":""}${If}%`
```

#### 733. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9644` → after: `L9642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9642) · [Before (L9644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9644)

```diff
-                 const an = {
+                 const Bs = {
```

#### 734. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9669-L9677` → after: `L9667-L9675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9667-L9675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9667-L9675) · [Before (L9669-L9677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9669-L9677)

```diff
-                 function Cn(rr, Wr) {
-                   let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : an.plain;
-                   if (null === rr || void 0 === rr || null === Wr || void 0 === Wr || 0 === Wr) return Un;
-                   const mr = rr / Wr;
-                   if ("same" === pn(mr)) return "about the same";
-                   const xr = void 0 === or.note ? "" : ` (${or.note})`;
-                   if (mr >= Dn) return `better, ${Kn(mr,mr<10?1:0)} times the median${xr}`;
-                   const Vr = Math.round(100 * Math.abs(mr - 1));
-                   return mr > 1 ? `better, ${Vr}% ${or.more}${xr}` : `worse, ${Vr}% ${or.less}${xr}`
+                 function Qs(ff, tf) {
+                   let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Bs.plain;
+                   if (null === ff || void 0 === ff || null === tf || void 0 === tf || 0 === tf) return ws;
+                   const bf = ff / tf;
+                   if ("same" === Ts(bf)) return "about the same";
+                   const ef = void 0 === If.note ? "" : ` (${If.note})`;
+                   if (bf >= rs) return `better, ${Os(bf,bf<10?1:0)} times the median${ef}`;
+                   const Lf = Math.round(100 * Math.abs(bf - 1));
+                   return bf > 1 ? `better, ${Lf}% ${If.more}${ef}` : `worse, ${Lf}% ${If.less}${ef}`
```

#### 735. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9680-L9682` → after: `L9678-L9680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9678-L9680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9678-L9680) · [Before (L9680-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9680-L9682)

```diff
-                 function An(rr) {
-                   const Wr = Math.round(rr);
-                   return 50 === Wr ? ", half" : Wr >= 33 && Wr < 50 ? ", under half" : ""
+                 function Ys(ff) {
+                   const tf = Math.round(ff);
+                   return 50 === tf ? ", half" : tf >= 33 && tf < 50 ? ", under half" : ""
```

#### 736. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9685-L9688` → after: `L9683-L9686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9683-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9683-L9686) · [Before (L9685-L9688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9685-L9688)

```diff
-                 function fn(rr, Wr) {
-                   if (null === rr || void 0 === rr || null === Wr || void 0 === Wr || 100 === Wr) return Un;
-                   const or = pn((100 - rr) / (100 - Wr), !1);
-                   return "same" === or ? "about the same" : or
+                 function As(ff, tf) {
+                   if (null === ff || void 0 === ff || null === tf || void 0 === tf || 100 === tf) return ws;
+                   const If = Ts((100 - ff) / (100 - tf), !1);
+                   return "same" === If ? "about the same" : If
```

#### 737. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9691-L9692` → after: `L9689-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9689-L9690) · [Before (L9691-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9691-L9692)

```diff
-                 function wn(rr, Wr) {
-                   return Wr === Un ? `median custom game: ${rr}` : `median custom game: ${rr}; this game is ${Wr}`
+                 function Ss(ff, tf) {
+                   return tf === ws ? `median custom game: ${ff}` : `median custom game: ${ff}; this game is ${tf}`
```

#### 738. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9695-L9698` → after: `L9693-L9696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9693-L9696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9693-L9696) · [Before (L9695-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9695-L9698)

```diff
-                 function On(rr) {
-                   var Wr;
-                   let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "or";
-                   return rr.length <= 1 ? null !== (Wr = rr[0]) && void 0 !== Wr ? Wr : "" : `${rr.slice(0,-1).join(", ")} ${or} ${rr[rr.length-1]}`
+                 function Vs(ff) {
+                   var tf;
+                   let If = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "or";
+                   return ff.length <= 1 ? null !== (tf = ff[0]) && void 0 !== tf ? tf : "" : `${ff.slice(0,-1).join(", ")} ${If} ${ff[ff.length-1]}`
```

#### 739. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9701-L9702` → after: `L9699-L9700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9699-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9699-L9700) · [Before (L9701-L9702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9701-L9702)

```diff
-                 function kn(rr, Wr) {
-                   return Wr ? `(${rr})` : `[[${rr}]]`
+                 function Rs(ff, tf) {
+                   return tf ? `(${ff})` : `[[${ff}]]`
```

#### 740. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9705-L9706` → after: `L9703-L9704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9703-L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9703-L9704) · [Before (L9705-L9706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9705-L9706)

```diff
-                 function hn(rr) {
-                   return 1 === rr ? "day" : `${rr} days`
+                 function Ps(ff) {
+                   return 1 === ff ? "day" : `${ff} days`
```

#### 741. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9709-L9710` → after: `L9707-L9708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9707-L9708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9707-L9708) · [Before (L9709-L9710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9709-L9710)

```diff
-                 function cn(rr) {
-                   return new Date(rr).toISOString().slice(0, 10)
+                 function ys(ff) {
+                   return new Date(ff).toISOString().slice(0, 10)
```

#### 742. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9713-L9714` → after: `L9711-L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9711-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9711-L9712) · [Before (L9713-L9714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9713-L9714)

```diff
-                 function bn(rr) {
-                   return "" === rr ? "(none)" : rr
+                 function ms(ff) {
+                   return "" === ff ? "(none)" : ff
```

#### 743. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9717-L9718` → after: `L9715-L9716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9715-L9716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9715-L9716) · [Before (L9717-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9717-L9718)

```diff
-                 function Gn(rr, Wr) {
-                   return "" === Wr ? rr : `${rr}: ${Wr}`
+                 function hs(ff, tf) {
+                   return "" === tf ? ff : `${ff}: ${tf}`
```

#### 744. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9721-L9723` → after: `L9719-L9721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9719-L9721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9719-L9721) · [Before (L9721-L9723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9721-L9723)

```diff
-                 function tn(rr, Wr) {
-                   const or = rr => `| ${rr.map((rr=>rr.replace(/\|/g,"\\|").replace(/[\r\n]+/g," "))).join(" | ")} |`;
-                   return [or(rr), or(rr.map((() => "---"))), ...Wr.map(or)].join("\n")
+                 function vs(ff, tf) {
+                   const If = ff => `| ${ff.map((ff=>ff.replace(/\|/g,"\\|").replace(/[\r\n]+/g," "))).join(" | ")} |`;
+                   return [If(ff), If(ff.map((() => "---"))), ...tf.map(If)].join("\n")
```

#### 745. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9725` → after: `L9723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9723) · [Before (L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9725)

```diff
-                 const en = [{
+                 const Ns = [{
```

#### 746. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9734` → after: `L9732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9732) · [Before (L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9734)

```diff
-                 }], In = {
+                 }], Gs = {
```

#### 747. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9738` → after: `L9736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9736) · [Before (L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9738)

```diff
-                 }, vn = {
+                 }, Zs = {
```

#### 748. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9744-L9745` → after: `L9742-L9743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9742-L9743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9742-L9743) · [Before (L9744-L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9744-L9745)

```diff
-                 function Mn(rr, Wr) {
-                   return (Wr ? vn : In)[rr]
+                 function xs(ff, tf) {
+                   return (tf ? Zs : Gs)[ff]
```

#### 749. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9747` → after: `L9745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9745) · [Before (L9747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9747)

```diff
-                 const Jn = Sn, qn = 2, Hn = {
+                 const is = us, Ms = 2, Ws = {
```

#### 750. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9753-L9754` → after: `L9751-L9752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9751-L9752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9751-L9752) · [Before (L9753-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9753-L9754)

```diff
-                 function un(rr, Wr) {
-                   return 100 === Wr ? null : Hn[pn((100 - rr) / (100 - Wr), !1)]
+                 function qs(ff, tf) {
+                   return 100 === tf ? null : Ws[Ts((100 - ff) / (100 - tf), !1)]
```

#### 751. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9757-L9761` → after: `L9755-L9759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9755-L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9755-L9759) · [Before (L9757-L9761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9757-L9761)

```diff
-                 function Tn(rr) {
-                   if (rr >= 100) return "all";
-                   if (rr >= 99.5) return "almost all";
-                   const Wr = Math.round(rr / 10);
-                   return 0 === Wr ? "under 1 in 10" : `${Math.min(Wr,9)} in 10`
+                 function gs(ff) {
+                   if (ff >= 100) return "all";
+                   if (ff >= 99.5) return "almost all";
+                   const tf = Math.round(ff / 10);
+                   return 0 === tf ? "under 1 in 10" : `${Math.min(tf,9)} in 10`
```

#### 752. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9764-L9767` → after: `L9762-L9765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9762-L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9762-L9765) · [Before (L9764-L9767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9764-L9767)

```diff
-                 function Yn(rr, Wr, or) {
-                   const mr = {
-                     value: Tn(rr),
-                     median: Tn(Wr)
+                 function ps(ff, tf, If) {
+                   const bf = {
+                     value: gs(ff),
+                     median: gs(tf)
```

#### 753. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9769-L9793` → after: `L9767-L9791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9767-L9791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9767-L9791) · [Before (L9769-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9769-L9793)

```diff
-                   return mr.value === mr.median === ("okay" === or) ? mr : {
-                     value: `${Math.round(rr)}%`,
-                     median: `${Math.round(Wr)}%`
-                   }
-                 }
-                 const sn = "Typical Bloxd game";
- 
-                 function yn(rr) {
-                   var Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er;
-                   const Br = null !== (Wr = null === (or = rr.stats) || void 0 === or ? void 0 : or.sessionDurationHistogram) && void 0 !== Wr ? Wr : null,
-                     Nr = null === Br ? null : (0, xW.W)(Br.sessionCounts, Br.maxBucketMinute),
-                     Ur = null === Nr ? null : (0, xW.h)(Nr),
-                     zr = null !== (mr = null === (xr = rr.baseline) || void 0 === xr ? void 0 : xr.dropoffCurve) && void 0 !== mr ? mr : null,
-                     Dr = null === zr ? null : po(zr),
-                     pr = null !== (Vr = null === Ur || void 0 === Ur ? void 0 : Ur.percentStayedSessions) && void 0 !== Vr ? Vr : null,
-                     Kr = null !== (Zr = null === Dr || void 0 === Dr ? void 0 : Dr.percentStayedSessions.p50) && void 0 !== Zr ? Zr : null,
- ... (9 more removed lines; see GitHub link above)
+                   return bf.value === bf.median === ("okay" === If) ? bf : {
+                     value: `${Math.round(ff)}%`,
+                     median: `${Math.round(tf)}%`
+                   }
+                 }
+                 const Fs = "Typical Bloxd game";
+ 
+                 function Hs(ff) {
+                   var tf, If, bf, ef, Lf, nf, Ef, af, df, sf, Df, zf, uf;
+                   const Xf = null !== (tf = null === (If = ff.stats) || void 0 === If ? void 0 : If.sessionDurationHistogram) && void 0 !== tf ? tf : null,
+                     of = null === Xf ? null : (0, nt.S)(Xf.sessionCounts, Xf.maxBucketMinute),
+                     Cf = null === of ? null : (0, nt.h)(of),
+                     wf = null !== (bf = null === (ef = ff.baseline) || void 0 === ef ? void 0 : ef.dropoffCurve) && void 0 !== bf ? bf : null,
+                     Uf = null === wf ? null : rI(wf),
+                     Jf = null !== (Lf = null === Cf || void 0 === Cf ? void 0 : Cf.percentStayedSessions) && void 0 !== Lf ? Lf : null,
+                     rf = null !== (nf = null === Uf || void 0 === Uf ? void 0 : Uf.percentStayedSessions.p50) && void 0 !== nf ? nf : null,
+ ... (9 more added lines; see GitHub link above)
```

#### 754. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9795-L9797` → after: `L9793-L9795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9793-L9795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9793-L9795) · [Before (L9795-L9797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9795-L9797)

```diff
-                         verdict: rr,
-                         reason: `${dZ(Wr.value)} still playing after ${xW.l} min`,
-                         typical: Wr.median,
+                         verdict: ff,
+                         reason: `${En(tf.value)} still playing after ${nt.i} min`,
+                         typical: tf.median,
```

#### 755. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9802-L9809` → after: `L9800-L9807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9800-L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9800-L9807) · [Before (L9802-L9809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9802-L9809)

```diff
-                   if (null !== pr && null !== Lr && null !== Kr && null !== lr && pr > 0 && Kr > 0) {
-                     const Wr = Lr / pr * 100,
-                       or = lr / Kr * 100,
-                       mr = (null === pr ? 0 : Qr * pr / 100) >= Jn ? un(Wr, or) : null;
-                     if (null !== mr) {
-                       var ar, Cr;
-                       const xr = Yn(Wr, or, mr);
-                       Fr.push({
+                   if (null !== Jf && null !== Tf && null !== rf && null !== Of && Jf > 0 && rf > 0) {
+                     const tf = Tf / Jf * 100,
+                       If = Of / rf * 100,
+                       bf = (null === Jf ? 0 : kf * Jf / 100) >= is ? qs(tf, If) : null;
+                     if (null !== bf) {
+                       var lf, Bf;
+                       const ef = ps(tf, If, bf);
+                       Kf.push({
```

#### 756. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9811-L9814` → after: `L9809-L9812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9809-L9812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9809-L9812) · [Before (L9811-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9811-L9814)

```diff
-                         verdict: mr,
-                         reason: `${dZ(xr.value)} who passed ${xW.l} min reached ${xW.g} min`,
-                         typical: xr.median,
-                         statKeys: (null !== (ar = null === (Cr = rr.flow) || void 0 === Cr ? void 0 : Cr.edges.length) && void 0 !== ar ? ar : 0) > 0 ? ["playersStillPlaying", "eventFlow"] : ["playersStillPlaying"]
+                         verdict: bf,
+                         reason: `${En(ef.value)} who passed ${nt.i} min reached ${nt.f} min`,
+                         typical: ef.median,
+                         statKeys: (null !== (lf = null === (Bf = ff.flow) || void 0 === Bf ? void 0 : Bf.edges.length) && void 0 !== lf ? lf : 0) > 0 ? ["playersStillPlaying", "eventFlow"] : ["playersStillPlaying"]
```

#### 757. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9818-L9826` → after: `L9816-L9824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9816-L9824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9816-L9824) · [Before (L9818-L9826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9818-L9826)

```diff
-                   const Ar = null === rr.stats ? null : (0, xW.O)(rr.stats.rankingWindow).sessionsPerPlayer,
-                     fr = null !== (Xr = null === (nr = rr.baseline) || void 0 === nr ? void 0 : nr.rankingWindow.sessionsPerPlayer.p50) && void 0 !== Xr ? Xr : null;
-                   if (null !== Ar && null !== fr && (null !== (Sr = null === (Er = rr.stats) || void 0 === Er ? void 0 : Er.rankingWindow.uniquePlayers) && void 0 !== Sr ? Sr : 0) >= Jn) {
-                     const rr = function(rr, Wr) {
-                       return 0 === Wr ? null : Hn[pn(rr / Wr)]
-                     }(Ar, fr);
-                     if (null !== rr) {
-                       const Wr = function(rr, Wr, or) {
-                         const mr = rr.toFixed(1) === Wr.toFixed(1) === ("okay" === or) ? 1 : 2;
+                   const Qf = null === ff.stats ? null : (0, nt.H)(ff.stats.rankingWindow).sessionsPerPlayer,
+                     Yf = null !== (sf = null === (Df = ff.baseline) || void 0 === Df ? void 0 : Df.rankingWindow.sessionsPerPlayer.p50) && void 0 !== sf ? sf : null;
+                   if (null !== Qf && null !== Yf && (null !== (zf = null === (uf = ff.stats) || void 0 === uf ? void 0 : uf.rankingWindow.uniquePlayers) && void 0 !== zf ? zf : 0) >= is) {
+                     const ff = function(ff, tf) {
+                       return 0 === tf ? null : Ws[Ts(ff / tf)]
+                     }(Qf, Yf);
+                     if (null !== ff) {
+                       const tf = function(ff, tf, If) {
+                         const bf = ff.toFixed(1) === tf.toFixed(1) === ("okay" === If) ? 1 : 2;
```

#### 758. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9828-L9829` → after: `L9826-L9827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9826-L9827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9826-L9827) · [Before (L9828-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9828-L9829)

```diff
-                           value: String(Number(rr.toFixed(mr))),
-                           median: String(Number(Wr.toFixed(mr)))
+                           value: String(Number(ff.toFixed(bf))),
+                           median: String(Number(tf.toFixed(bf)))
```

#### 759. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9831-L9832` → after: `L9829-L9830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9829-L9830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9829-L9830) · [Before (L9831-L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9831-L9832)

```diff
-                       }(Ar, fr, rr);
-                       Fr.push({
+                       }(Qf, Yf, ff);
+                       Kf.push({
```

#### 760. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9834-L9836` → after: `L9832-L9834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9832-L9834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9832-L9834) · [Before (L9834-L9836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9834-L9836)

```diff
-                         verdict: rr,
-                         reason: `Each player played ${Wr.value} ${"1"===Wr.value?"time":"times"}`,
-                         typical: Wr.median,
+                         verdict: ff,
+                         reason: `Each player played ${tf.value} ${"1"===tf.value?"time":"times"}`,
+                         typical: tf.median,
```

#### 761. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9841` → after: `L9839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9839) · [Before (L9841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9841)

```diff
-                   return Fr.length < qn ? [] : Fr
+                   return Kf.length < Ms ? [] : Kf
```

#### 762. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9844-L9845` → after: `L9842-L9843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9842-L9843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9842-L9843) · [Before (L9844-L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9844-L9845)

```diff
-                 function Pn(rr) {
-                   return en.find((Wr => Wr.key === rr)).name
+                 function fD(ff) {
+                   return Ns.find((tf => tf.key === ff)).name
```

#### 763. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9847` → after: `L9845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9845) · [Before (L9847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9847)

```diff
-                 const jn = {
+                 const tD = {
```

#### 764. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9864` → after: `L9862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9862) · [Before (L9864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9864)

```diff
-                 }, rS = {
+                 }, ID = {
```

#### 765. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9877` → after: `L9875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9875) · [Before (L9877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9877)

```diff
-                 }, WS = [...Object.keys(jn), ...Object.keys(rS)].join("|"), oS = "`?(-?\\d[\\d,]*(?:\\.\\d+)?)`?", mS = "(\\s?%|\\s*[a-z]+)?", xS = `(?:(?!\\b(?:${WS})\\b|\\.\\s|[!?;\\n]).)`, VS = new RegExp(`\\b(${WS})\\b(${xS}{0,79}?(?![\\w.-]\`?-?\\d[\\d,]*(?:\\.\\d+)?\`?(?:\\ … [truncated]
+                 }, bD = [...Object.keys(tD), ...Object.keys(ID)].join("|"), eD = "`?(-?\\d[\\d,]*(?:\\.\\d+)?)`?", LD = "(\\s?%|\\s*[a-z]+)?", nD = `(?:(?!\\b(?:${bD})\\b|\\.\\s|[!?;\\n]).)`, ED = new RegExp(`\\b(${bD})\\b(${nD}{0,79}?(?![\\w.-]\`?-?\\d[\\d,]*(?:\\.\\d+)?\`?(?:\\ … [truncated]
```

#### 766. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9966-L9968` → after: `L9964-L9966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9964-L9966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9964-L9966) · [Before (L9966-L9968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9966-L9968)

```diff
-                 function XS(rr) {
-                   const Wr = (null !== rr && void 0 !== rr ? rr : "").trim().toLowerCase();
-                   return gS.get(Wr)
+                 function DD(ff) {
+                   const tf = (null !== ff && void 0 !== ff ? ff : "").trim().toLowerCase();
+                   return sD.get(tf)
```

#### 767. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9971-L9977` → after: `L9969-L9975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9969-L9975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9969-L9975) · [Before (L9971-L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9971-L9977)

```diff
-                 function nS(rr, Wr, or, mr) {
-                   const xr = XS(Wr),
-                     Vr = XS(mr),
-                     Zr = rr => void 0 !== rr && !/^\s/.test(rr) && void 0 === XS(rr);
-                   if (Zr(Wr) || Zr(mr) || void 0 !== xr && void 0 === Vr) return null;
-                   if (void 0 === xr || void 0 === Vr) {
-                     return "%" === (null === Vr || void 0 === Vr ? void 0 : Vr.unit) && 0 !== rr && Math.abs(rr) < 1 ? null : [rr, or]
+                 function zD(ff, tf, If, bf) {
+                   const ef = DD(tf),
+                     Lf = DD(bf),
+                     nf = ff => void 0 !== ff && !/^\s/.test(ff) && void 0 === DD(ff);
+                   if (nf(tf) || nf(bf) || void 0 !== ef && void 0 === Lf) return null;
+                   if (void 0 === ef || void 0 === Lf) {
+                     return "%" === (null === Lf || void 0 === Lf ? void 0 : Lf.unit) && 0 !== ff && Math.abs(ff) < 1 ? null : [ff, If]
```

#### 768. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9979` → after: `L9977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9977) · [Before (L9979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9979)

```diff
-                   return xr.unit !== Vr.unit ? null : void 0 === xr.seconds || void 0 === Vr.seconds || xr.seconds === Vr.seconds ? [rr, or] : [rr * xr.seconds, or * Vr.seconds]
+                   return ef.unit !== Lf.unit ? null : void 0 === ef.seconds || void 0 === Lf.seconds || ef.seconds === Lf.seconds ? [ff, If] : [ff * ef.seconds, If * Lf.seconds]
```

#### 769. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9982-L9983` → after: `L9980-L9981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9980-L9981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9980-L9981) · [Before (L9982-L9983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9982-L9983)

```diff
-                 function SS(rr) {
-                   return void 0 !== XS(rr)
+                 function uD(ff) {
+                   return void 0 !== DD(ff)
```

#### 770. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9986-L9988` → after: `L9984-L9986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9984-L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9984-L9986) · [Before (L9986-L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9986-L9988)

```diff
-                 function ES(rr, Wr) {
-                   const or = Wr[0];
-                   return or === or.toUpperCase() ? rr[0].toUpperCase() + rr.slice(1) : rr
+                 function XD(ff, tf) {
+                   const If = tf[0];
+                   return If === If.toUpperCase() ? ff[0].toUpperCase() + ff.slice(1) : ff
```

#### 771. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9991-L9993` → after: `L9989-L9991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9989-L9991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9989-L9991) · [Before (L9991-L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9991-L9993)

```diff
-                 function BS(rr, Wr) {
-                   const or = rr.toLowerCase();
-                   return Object.hasOwn(jn, or) ? Wr ? ES(jn[or], rr) : rr : Object.hasOwn(rS, or) ? Wr ? rr : ES(rS[or], rr) : null
+                 function oD(ff, tf) {
+                   const If = ff.toLowerCase();
+                   return Object.hasOwn(tD, If) ? tf ? XD(tD[If], ff) : ff : Object.hasOwn(ID, If) ? tf ? ff : XD(ID[If], ff) : null
```

#### 772. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9995` → after: `L9993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9993) · [Before (L9995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9995)

```diff
-                 const NS = "[*_`]*([-\u2212]?\\d(?:[\\d_]|,(?=\\d))*(?:\\.\\d+)?)[*_`]*", US = "(\\s?%|\\s*[a-z]+)?", zS = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,60}?)(?:\\bfrom\\s+${NS}${US}\\s+to\\s+|${NS}${US}\\s*(?:\u2192|->)\\s*)${NS}${US}`, "i"), DS = new  … [truncated]
+                 const CD = "[*_`]*([-\u2212]?\\d(?:[\\d_]|,(?=\\d))*(?:\\.\\d+)?)[*_`]*", wD = "(\\s?%|\\s*[a-z]+)?", UD = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,60}?)(?:\\bfrom\\s+${CD}${wD}\\s+to\\s+|${CD}${wD}\\s*(?:\u2192|->)\\s*)${CD}${wD}`, "i"), JD = new  … [truncated]
```

#### 773. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L9997-L9998` → after: `L9995-L9996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9995-L9996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9995-L9996) · [Before (L9997-L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L9997-L9998)

```diff
-                 function LS(rr) {
-                   return (0, yV.g)(rr, /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/, (0, yV.j)("\\w$")).length > 0
+                 function OD(ff) {
+                   return (0, gL.g)(ff, /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/, (0, gL.l)("\\w$")).length > 0
```

#### 774. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10000` → after: `L9998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R9998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L9998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L9998) · [Before (L10000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10000)

```diff
-                 const lS = /\b(?:players?|sessions?|people|plays?|times|percent)\b/i, QS = /percent|pct|chance|rate|prob/i, FS = 2e3;
+                 const kD = /\b(?:players?|sessions?|people|plays?|times|percent)\b/i, KD = /percent|pct|chance|rate|prob/i, lD = 2e3;
```

#### 775. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10002-L10004` → after: `L10000-L10002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10000-L10002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10000-L10002) · [Before (L10002-L10004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10002-L10004)

```diff
-                 function aS(rr) {
-                   const Wr = Number(rr.replace(/\u2212/g, "-").replace(/[,_]/g, ""));
-                   return Number.isFinite(Wr) ? Wr : null
+                 function BD(ff) {
+                   const tf = Number(ff.replace(/\u2212/g, "-").replace(/[,_]/g, ""));
+                   return Number.isFinite(tf) ? tf : null
```

#### 776. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10007-L10018` → after: `L10005-L10016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10005-L10016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10005-L10016) · [Before (L10007-L10018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10007-L10018)

```diff
-                 function CS(rr) {
-                   if (null === rr || void 0 === rr) return null;
-                   const Wr = new Map,
-                     or = WX(rr.constants);
-                   for (const mr of rr.constants) {
-                     const rr = void 0 === mr.usedIn ? null : Xg(mr.name, mr.usedIn, mr.value);
-                     if (null === rr || null === rr.bigger) continue;
-                     const xr = mX(mr.value),
-                       Vr = {
-                         name: mr.name,
-                         effect: rr,
-                         value: xr
+                 function QD(ff) {
+                   if (null === ff || void 0 === ff) return null;
+                   const tf = new Map,
+                     If = ec(ff.constants);
+                   for (const bf of ff.constants) {
+                     const ff = void 0 === bf.usedIn ? null : Dd(bf.name, bf.usedIn, bf.value);
+                     if (null === ff || null === ff.bigger) continue;
+                     const ef = nc(bf.value),
+                       Lf = {
+                         name: bf.name,
+                         effect: ff,
+                         value: ef
```

#### 777. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10020-L10076` → after: `L10018-L10074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10018-L10074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10018-L10074) · [Before (L10020-L10076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10020-L10076)

```diff
-                     Wr.set(mr.name, Vr);
-                     const Zr = oX(mr.name, or);
-                     null === Zr || Wr.has(Zr) || Wr.set(Zr, Vr)
-                   }
-                   return Wr
-                 }
- 
-                 function AS(rr, Wr, or, mr) {
-                   return null === Wr || null === or || Wr === or ? null : {
-                     end: mr,
-                     note: or > Wr ? rr.effect.bigger : rr.effect.smaller,
-                     hint: rr.effect.hint
-                   }
-                 }
- 
-                 function fS(rr, Wr, or) {
- ... (41 more removed lines; see GitHub link above)
+                     tf.set(bf.name, Lf);
+                     const nf = Lc(bf.name, If);
+                     null === nf || tf.has(nf) || tf.set(nf, Lf)
+                   }
+                   return tf
+                 }
+ 
+                 function YD(ff, tf, If, bf) {
+                   return null === tf || null === If || tf === If ? null : {
+                     end: bf,
+                     note: If > tf ? ff.effect.bigger : ff.effect.smaller,
+                     hint: ff.effect.hint
+                   }
+                 }
+ 
+                 function AD(ff, tf, If) {
+ ... (41 more added lines; see GitHub link above)
```

#### 778. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10078-L10085` → after: `L10076-L10083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10076-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10076-L10083) · [Before (L10078-L10085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10078-L10085)

```diff
-                         end: Wr
-                       } = rr;
-                       return Wr === dr.end
-                     })) || or.push({
-                       constant: xr,
-                       key: Vr[0],
-                       start: Vr.index,
-                       ...dr
+                         end: tf
+                       } = ff;
+                       return tf === Ef.end
+                     })) || If.push({
+                       constant: ef,
+                       key: Lf[0],
+                       start: Lf.index,
+                       ...Ef
```

#### 779. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10088` → after: `L10086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10086) · [Before (L10088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10088)

```diff
-                   return or.sort(((rr, Wr) => rr.end - Wr.end))
+                   return If.sort(((ff, tf) => ff.end - tf.end))
```

#### 780. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10090-L10091` → after: `L10088-L10089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10088-L10089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10088-L10089) · [Before (L10090-L10091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10090-L10091)

```diff
-                 const hS = /^\s*(?:(?:const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-\u2212]?\d[\d_]*(?:\.\d+)?)\s*[;,]?\s*(?:\/\/.*)?$/;
-                 const cS = {
+                 const RD = /^\s*(?:(?:const|let|var)\s+)?([A-Za-z_$][\w$]*(?:\.[A-Za-z_$][\w$]*)*)\s*[:=]\s*([-\u2212]?\d[\d_]*(?:\.\d+)?)\s*[;,]?\s*(?:\/\/.*)?$/;
+                 const PD = {
```

#### 781. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10099-L10101` → after: `L10097-L10099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10097-L10099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10097-L10099) · [Before (L10099-L10101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10099-L10101)

```diff
-                 }, bS = /\bmore (?:\w+ )?(?:time|room|chances?)\b|\b(?:larger|bigger|wider|more|extra) margin\b|\bsplit second\b|\bfall (?:further|farther)\b/i, GS = /\b(?:sooner|quicker|earlier)\b|\bless (?:\w+ )?(?:time|room)\b/i, tS = {
-                   test: rr => /\b(?:alive|around) longer\b|\bslower\b|\blonger (?:break|window|wait|countdown|round)s?\b/i.test(rr) || (0, yV.g)(rr, /\blasts? longer\b/i, (0, yV.h)(/\b(?:sessions?|players?|games?|play|they|you)\s$/i)).length > 0
-                 }, eS = /\b(?:faster|sooner|quicker|shorter|snappier)\b|\bspeed (?:\w+ )?up\b|\b(?:less|reduce|reduces|reducing|cut|cuts|cutting) (?:the )?(?:down ?time|wait(?:ing)?(?: time)?)\b/i, IS = {
+                 }, yD = /\bmore (?:\w+ )?(?:time|room|chances?)\b|\b(?:larger|bigger|wider|more|extra) margin\b|\bsplit second\b|\bfall (?:further|farther)\b/i, mD = /\b(?:sooner|quicker|earlier)\b|\bless (?:\w+ )?(?:time|room)\b/i, hD = {
+                   test: ff => /\b(?:alive|around) longer\b|\bslower\b|\blonger (?:break|window|wait|countdown|round)s?\b/i.test(ff) || (0, gL.g)(ff, /\blasts? longer\b/i, (0, gL.j)(/\b(?:sessions?|players?|games?|play|they|you)\s$/i)).length > 0
+                 }, vD = /\b(?:faster|sooner|quicker|shorter|snappier)\b|\bspeed (?:\w+ )?up\b|\b(?:less|reduce|reduces|reducing|cut|cuts|cutting) (?:the )?(?:down ?time|wait(?:ing)?(?: time)?)\b/i, ND = {
```

#### 782. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10103-L10104` → after: `L10101-L10102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10101-L10102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10101-L10102) · [Before (L10103-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10103-L10104)

```diff
-                     bigger: tS,
-                     smaller: eS
+                     bigger: hD,
+                     smaller: vD
```

#### 783. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10107-L10108` → after: `L10105-L10106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10105-L10106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10105-L10106) · [Before (L10107-L10108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10107-L10108)

```diff
-                     bigger: tS,
-                     smaller: eS
+                     bigger: hD,
+                     smaller: vD
```

#### 784. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10117` → after: `L10115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10115) · [Before (L10117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10117)

```diff
-                       test: rr => /\bcheaper\b|\bmore affordable\b|\b(?:easier|quicker|faster) to (?:afford|buy)\b|\bcosts? less\b/i.test(rr) || (0, yV.g)(rr, /\bafford\b/i, (0, yV.h)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)).length > 0
+                       test: ff => /\bcheaper\b|\bmore affordable\b|\b(?:easier|quicker|faster) to (?:afford|buy)\b|\bcosts? less\b/i.test(ff) || (0, gL.g)(ff, /\bafford\b/i, (0, gL.j)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)).length > 0
```

#### 785. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10124-L10136` → after: `L10122-L10134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10122-L10134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10122-L10134) · [Before (L10124-L10136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10124-L10136)

```diff
-                 }, vS = /^[^.!?\n]{0,30}?\b(?:to|so|so that|which|for|making|giving|letting)\b/i, MS = /[,;:(]|\[\[|\s(?:and|then|checking|while|but)\s|[.!?](?=\s|\*|_|$)|\n/i, JS = /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/;
- 
-                 function qS(rr, Wr) {
-                   const or = vS.exec(Wr);
-                   if (null === or) return null;
-                   const mr = Wr.slice(or[0].length),
-                     xr = mr.search(MS),
-                     Vr = -1 === xr ? mr : mr.slice(0, xr);
-                   if ((0, yV.g)(Vr, JS, (0, yV.j)("\\w$")).length > 0 || /\b(?:not|never|cannot|no longer|cant|dont|wont|doesnt|isnt|arent)\b|n['\u2019]t\b/i.test(Vr)) return null;
-                   let Zr;
-                   Zr = "caughtSooner" === rr || "caughtLater" === rr ? "caughtSooner" === rr ? {
-                     bigger: GS,
-                     smaller: bS
+                 }, GD = /^[^.!?\n]{0,30}?\b(?:to|so|so that|which|for|making|giving|letting)\b/i, ZD = /[,;:(]|\[\[|\s(?:and|then|checking|while|but)\s|[.!?](?=\s|\*|_|$)|\n/i, xD = /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/;
+ 
+                 function iD(ff, tf) {
+                   const If = GD.exec(tf);
+                   if (null === If) return null;
+                   const bf = tf.slice(If[0].length),
+                     ef = bf.search(ZD),
+                     Lf = -1 === ef ? bf : bf.slice(0, ef);
+                   if ((0, gL.g)(Lf, xD, (0, gL.l)("\\w$")).length > 0 || /\b(?:not|never|cannot|no longer|cant|dont|wont|doesnt|isnt|arent)\b|n['\u2019]t\b/i.test(Lf)) return null;
+                   let nf;
+                   nf = "caughtSooner" === ff || "caughtLater" === ff ? "caughtSooner" === ff ? {
+                     bigger: mD,
+                     smaller: yD
```

#### 786. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10138-L10142` → after: `L10136-L10140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10136-L10140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10136-L10140) · [Before (L10138-L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10138-L10142)

```diff
-                     bigger: bS,
-                     smaller: GS
-                   } : IS[rr];
-                   const dr = Zr.bigger.test(Vr);
-                   return dr === Zr.smaller.test(Vr) ? null : dr ? "bigger" : "smaller"
+                     bigger: yD,
+                     smaller: mD
+                   } : ND[ff];
+                   const Ef = nf.bigger.test(Lf);
+                   return Ef === nf.smaller.test(Lf) ? null : Ef ? "bigger" : "smaller"
```

#### 787. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10145-L10146` → after: `L10143-L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10143-L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10143-L10144) · [Before (L10145-L10146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10145-L10146)

```diff
-                 function HS(rr) {
-                   return cS[rr.effect.bigger]
+                 function MD(ff) {
+                   return PD[ff.effect.bigger]
```

#### 788. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10149-L10156` → after: `L10147-L10154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10147-L10154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10147-L10154) · [Before (L10149-L10156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10149-L10156)

```diff
-                 function uS(rr, Wr, or, mr) {
-                   const xr = "bigger" === or,
-                     Vr = xr ? "bigger" : "smaller",
-                     Zr = function(rr) {
-                       const Wr = /^\s*if\s*\(.*\)\s*\{?\s*((?:api\.)?[A-Za-z_$][\w$]*)\s*\(/.exec(rr);
-                       return null === Wr || Wr[1].length > 30 ? null : Wr[1]
-                     }(mr),
-                     dr = `\`${Wr}\``;
+                 function WD(ff, tf, If, bf) {
+                   const ef = "bigger" === If,
+                     Lf = ef ? "bigger" : "smaller",
+                     nf = function(ff) {
+                       const tf = /^\s*if\s*\(.*\)\s*\{?\s*((?:api\.)?[A-Za-z_$][\w$]*)\s*\(/.exec(ff);
+                       return null === tf || tf[1].length > 30 ? null : tf[1]
+                     }(bf),
+                     Ef = `\`${tf}\``;
```

#### 789. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10160` → after: `L10158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10158) · [Before (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10160)

```diff
-                       return `a ${xr?"higher":"lower"} ${dr} catches players ${xr===("caughtSooner"===rr)?"sooner":"later"}`;
+                       return `a ${ef?"higher":"lower"} ${Ef} catches players ${ef===("caughtSooner"===ff)?"sooner":"later"}`;
```

#### 790. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10162` → after: `L10160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10160) · [Before (L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10162)

```diff
-                       return null !== Zr ? `a ${Vr} ${dr} runs \`${Zr}\` ${xr?"later":"sooner"}` : `a ${Vr} ${dr} makes it ${xr?"last longer":"end sooner"}`;
+                       return null !== nf ? `a ${Lf} ${Ef} runs \`${nf}\` ${ef?"later":"sooner"}` : `a ${Lf} ${Ef} makes it ${ef?"last longer":"end sooner"}`;
```

#### 791. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10164` → after: `L10162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10162) · [Before (L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10164)

```diff
-                       return `a ${Vr} ${dr} makes the wait ${xr?"longer":"shorter"}`;
+                       return `a ${Lf} ${Ef} makes the wait ${ef?"longer":"shorter"}`;
```

#### 792. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10166` → after: `L10164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10164) · [Before (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10166)

```diff
-                       return `a ${Vr} ${dr} makes it happen ${xr?"more":"less"} often`;
+                       return `a ${Lf} ${Ef} makes it happen ${ef?"more":"less"} often`;
```

#### 793. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10168` → after: `L10166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10166) · [Before (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10168)

```diff
-                       return `a ${Vr} ${dr} costs ${xr?"more":"less"}`;
+                       return `a ${Lf} ${Ef} costs ${ef?"more":"less"}`;
```

#### 794. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10170` → after: `L10168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10168) · [Before (L10170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10170)

```diff
-                       return `a ${Vr} ${dr} means players need ${xr?"more":"less"}`
+                       return `a ${Lf} ${Ef} means players need ${ef?"more":"less"}`
```

#### 795. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10204` → after: `L10202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10202) · [Before (L10204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10204)

```diff
-                           dr = void 0 === xr ? null : qS(xr, rr.slice(Wr.end, null !== (mr = null === Zr || void 0 === Zr ? void 0 : Zr.start) && void 0 !== mr ? mr : rr.length));
+                           Ef = void 0 === ef ? null : iD(ef, ff.slice(tf.end, null !== (bf = null === nf || void 0 === nf ? void 0 : nf.start) && void 0 !== bf ? bf : ff.length));
```

#### 796. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10213` → after: `L10211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10211) · [Before (L10213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10213)

```diff
-                     const rr = null !== (Zr = null === or || void 0 === or || null === (dr = or.get(Rr.constant.name)) || void 0 === dr ? void 0 : dr.usedIn) && void 0 !== Zr ? Zr : "",
+                     const ff = null !== (nf = null === If || void 0 === If || null === (Ef = If.get(af.constant.name)) || void 0 === Ef ? void 0 : Ef.usedIn) && void 0 !== nf ? nf : "",
```

#### 797. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10215` → after: `L10213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10213) · [Before (L10215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10215)

```diff
-                     Vr(Rr.end, "direction", Rr.constant.name, `${mr?"Careful":"Check the direction"}: in your code ${Wr}.`, rr)
+                     Lf(af.end, "direction", af.constant.name, `${bf?"Careful":"Check the direction"}: in your code ${tf}.`, ff)
```

#### 798. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10225-L10226` → after: `L10223-L10224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10223-L10224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10223-L10224) · [Before (L10225-L10226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10225-L10226)

```diff
-                       if (YS.test(Zr.replace(new RegExp(`\`?${or.replace(/[.$]/g,"\\$&")}\`?`, "g"), " "))) {
-                         const rr = mr ? `\`${or}\` only ${Wr.unrelated}, so Studio can't tell if it helps players stay.` : `\`${or}\` only ${Wr.unrelated}; Studio can't link it to players leaving.`;
+                       if (gD.test(nf.replace(new RegExp(`\`?${If.replace(/[.$]/g,"\\$&")}\`?`, "g"), " "))) {
+                         const ff = bf ? `\`${If}\` only ${tf.unrelated}, so Studio can't tell if it helps players stay.` : `\`${If}\` only ${tf.unrelated}; Studio can't link it to players leaving.`;
```

#### 799. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10230` → after: `L10228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10228) · [Before (L10230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10230)

```diff
-                     null !== Wr.sideEffect && Vr(xr, "sideEffect", Wr.name, `Also changes your leaderboard: ${Wr.sideEffect}.`, Wr.usedIn)
+                     null !== tf.sideEffect && Lf(ef, "sideEffect", tf.name, `Also changes your leaderboard: ${tf.sideEffect}.`, tf.usedIn)
```

#### 800. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10250-L10252` → after: `L10248-L10250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10248-L10250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10248-L10250) · [Before (L10250-L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10250-L10252)

```diff
-                     mr = `${jV(rr)}(?![\\w$])`,
-                     xr = new RegExp(`([\\w$.]+|JSON\\.stringify\\([^()]*\\))\\.length\\s*<=?\\s*${mr}`).exec(Wr);
-                   if (null !== xr && jS.test(or) && new RegExp(`${jV(xr[1])}\\.push\\(`).test(Wr)) return "caps how long a queue in your code gets";
+                     bf = `${HL(ff)}(?![\\w$])`,
+                     ef = new RegExp(`([\\w$.]+|JSON\\.stringify\\([^()]*\\))\\.length\\s*<=?\\s*${bf}`).exec(tf);
+                   if (null !== ef && tz.test(If) && new RegExp(`${HL(ef[1])}\\.push\\(`).test(tf)) return "caps how long a queue in your code gets";
```

#### 801. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10254` → after: `L10252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10252) · [Before (L10254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10254)

```diff
-                   const Vr = new RegExp(`^\\s*(?:(?:while|for)\\s*\\((?:[^;()]*;)?\\s*)?${yS}\\s*<=?\\s*${mr}`).test(Wr);
+                   const Lf = new RegExp(`^\\s*(?:(?:while|for)\\s*\\((?:[^;()]*;)?\\s*)?${FD}\\s*<=?\\s*${bf}`).test(tf);
```

#### 802. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10258` → after: `L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10256) · [Before (L10258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10258)

```diff
-                     return `sets how many ${0===Wr.length?"slots":Wr.join(" ")} your code checks`
+                     return `sets how many ${0===tf.length?"slots":tf.join(" ")} your code checks`
```

#### 803. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10264-L10265` → after: `L10262-L10263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10262-L10263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10262-L10263) · [Before (L10264-L10265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10264-L10265)

```diff
-                   const mr = `${jV(rr)}(?![\\w$])`,
-                     xr = new RegExp(`(?:parseInt|parseFloat|Number)\\([^()]*\\)\\s*:\\s*${mr}|(?:\\?\\?|\\|\\|)\\s*${mr}`).test(Wr),
+                   const bf = `${HL(ff)}(?![\\w$])`,
+                     ef = new RegExp(`(?:parseInt|parseFloat|Number)\\([^()]*\\)\\s*:\\s*${bf}|(?:\\?\\?|\\|\\|)\\s*${bf}`).test(tf),
```

#### 804. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10268-L10269` → after: `L10266-L10267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10266-L10267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10266-L10267) · [Before (L10268-L10269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10268-L10269)

```diff
-                   if (!xr || void 0 === Zr || !/leaderboard/i.test(or) || !new RegExp(`\\b${Zr}\\b`, "i").test(or)) return null;
-                   return `it is the ${Vr.filter((rr=>!oE.has(rr))).map((rr=>Object.hasOwn(WE,rr)?WE[rr]:rr)).join(" ")} every new player starts with`
+                   if (!ef || void 0 === nf || !/leaderboard/i.test(If) || !new RegExp(`\\b${nf}\\b`, "i").test(If)) return null;
+                   return `it is the ${Lf.filter((ff=>!ez.has(ff))).map((ff=>Object.hasOwn(bz,ff)?bz[ff]:ff)).join(" ")} every new player starts with`
```

#### 805. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10276` → after: `L10274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10274) · [Before (L10276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10276)

```diff
-                       return [...rr.playerText, ...(null !== (Wr = rr.messages) && void 0 !== Wr ? Wr : []).map((rr => rr.text)), ...(null !== (or = rr.calls) && void 0 !== or ? or : []).flatMap((rr => rr.strings)), ...(null !== (mr = rr.functions) && void 0 !== mr ? mr : []).map … [truncated]
+                       return [...ff.playerText, ...(null !== (tf = ff.messages) && void 0 !== tf ? tf : []).map((ff => ff.text)), ...(null !== (If = ff.calls) && void 0 !== If ? If : []).flatMap((ff => ff.strings)), ...(null !== (bf = ff.functions) && void 0 !== bf ? bf : []).map … [truncated]
```

#### 806. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10310` → after: `L10308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10308) · [Before (L10310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10310)

```diff
-                   return null !== (Wr = null === (or = rr.split(".")[1]) || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : 0
+                   return null !== (tf = null === (If = ff.split(".")[1]) || void 0 === If ? void 0 : If.length) && void 0 !== tf ? tf : 0
```

#### 807. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10313` → after: `L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10311) · [Before (L10313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10313)

```diff
-                   const Wr = [rr, `${rr}s`];
+                   const tf = [ff, `${ff}s`];
```

#### 808. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10316` → after: `L10314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10314) · [Before (L10316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10316)

```diff
-                     [`${rr}s`, Wr]
+                     [`${ff}s`, tf]
```

#### 809. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10333` → after: `L10331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10331) · [Before (L10333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10333)

```diff
-                     unit: `${Vr[0].slice(0,Vr[0].length-Vr[1].length)}${1===Math.abs(xr)?Zr[0]:Zr[1]}`,
+                     unit: `${Lf[0].slice(0,Lf[0].length-Lf[1].length)}${1===Math.abs(ef)?nf[0]:nf[1]}`,
```

#### 810. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10341` → after: `L10339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10339) · [Before (L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10341)

```diff
-                   return void 0 === mr ? rr : `${rr.slice(0,rr.length-or.length)}${1===Math.abs(Wr)?mr[0]:mr[1]}`
+                   return void 0 === bf ? ff : `${ff.slice(0,ff.length-If.length)}${1===Math.abs(tf)?bf[0]:bf[1]}`
```

#### 811. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10343` → after: `L10341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10341) · [Before (L10343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10343)

```diff
-                 const nE = /[-\u2212]?\d(?:[\d_]|,(?=\d))*(?:\.\d+)?/g, SE = /\b(?:extend|boost|bump|cut|drop|double|halve|speed|slow)\w*\b/i, EE = /\b(?:set(?:s|ting)?|chang(?:e|es|ing)|mak(?:e|es|ing)|put(?:s|ting)?|adjust(?:s|ing)?|tweak(?:s|ing)?|edit(?:s|ing)?|updat(?:e|es|i … [truncated]
+                 const zz = /[-\u2212]?\d(?:[\d_]|,(?=\d))*(?:\.\d+)?/g, uz = /\b(?:extend|boost|bump|cut|drop|double|halve|speed|slow)\w*\b/i, Xz = /\b(?:set(?:s|ting)?|chang(?:e|es|ing)|mak(?:e|es|ing)|put(?:s|ting)?|adjust(?:s|ing)?|tweak(?:s|ing)?|edit(?:s|ing)?|updat(?:e|es|i … [truncated]
```

#### 812. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10401-L10402` → after: `L10399-L10400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10399-L10400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10399-L10400) · [Before (L10401-L10402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10401-L10402)

```diff
-                         Nr = NE(gr.slice(nr.index + nr[0].length)),
-                         Ur = null !== Br && null !== Nr && Br !== Nr,
+                         of = Cz(df.slice(Df.index + Df[0].length)),
+                         Cf = null !== Xf && null !== of && Xf !== of,
```

#### 813. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10411` → after: `L10409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10409) · [Before (L10411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10411)

```diff
-                         text: `${Kr}${XE(Sr.unit,Dr(Kr))}`
+                         text: `${rf}${Dz(zf.unit,Uf(rf))}`
```

#### 814. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10441` → after: `L10439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10439) · [Before (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10441)

```diff
-                       void 0 !== or && rr.at + rr.length > or.at && (Zr = !1), Rr = `${Rr.slice(0,rr.at)}${rr.text}${Rr.slice(rr.at+rr.length)}`
+                       void 0 !== If && ff.at + ff.length > If.at && (nf = !1), af = `${af.slice(0,ff.at)}${ff.text}${af.slice(ff.at+ff.length)}`
```

#### 815. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10454-L10460` → after: `L10452-L10458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10452-L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10452-L10458) · [Before (L10454-L10460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10454-L10460)

```diff
-                   const xr = (null !== (or = null === (mr = rX(rr)) || void 0 === mr ? void 0 : mr.key) && void 0 !== or ? or : rr).replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase(),
-                     Vr = `${jV(rr)}(?![\\w$])`;
-                   if (/BUDGET/.test(xr) && new RegExp(`Date\\.now\\(\\)\\s*-\\s*[\\w$.]+\\s*>=?\\s*${Vr}`).test(Wr)) return !0;
-                   if (/(?:^|_)ERRORS?(?:_|$)|(?:^|_)ERR(?:_|$)/.test(xr) && new RegExp(`\\berr\\w*\\s*>=?\\s*${Vr}`, "i").test(Wr)) return !0;
-                   if (/(?:^|_)(?:EXECS?|EXECUTIONS?|LOADS?|OPS|CALLS)(?:_|$)|(?:^|_)PER_TICK$/.test(xr) && new RegExp(`(?:^|[(;\\s])(?:i|j|k|n|count|ops|done|calls|runs)\\s*<=?\\s*${Vr}`).test(Wr)) return !0;
-                   if (/INTERVAL|EVERY|TICKS/.test(xr) && new RegExp(`>=?\\s*${Vr}\\s*\\)\\s*\\{?\\s*(?:optimi[sz]e|cleanup|cleanUp|gc|compact|flush|prune|purge)\\w*\\(`).test(Wr)) return !0;
-                   const Zr = new RegExp(`([\\w$.]+)\\.size\\s*>=?\\s*${Vr}\\s*\\)\\s*\\{?\\s*([\\w$.]+)\\.delete\\(`).exec(Wr);
+                   const ef = (null !== (If = null === (bf = bc(ff)) || void 0 === bf ? void 0 : bf.key) && void 0 !== If ? If : ff).replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase(),
+                     Lf = `${HL(ff)}(?![\\w$])`;
+                   if (/BUDGET/.test(ef) && new RegExp(`Date\\.now\\(\\)\\s*-\\s*[\\w$.]+\\s*>=?\\s*${Lf}`).test(tf)) return !0;
+                   if (/(?:^|_)ERRORS?(?:_|$)|(?:^|_)ERR(?:_|$)/.test(ef) && new RegExp(`\\berr\\w*\\s*>=?\\s*${Lf}`, "i").test(tf)) return !0;
+                   if (/(?:^|_)(?:EXECS?|EXECUTIONS?|LOADS?|OPS|CALLS)(?:_|$)|(?:^|_)PER_TICK$/.test(ef) && new RegExp(`(?:^|[(;\\s])(?:i|j|k|n|count|ops|done|calls|runs)\\s*<=?\\s*${Lf}`).test(tf)) return !0;
+                   if (/INTERVAL|EVERY|TICKS/.test(ef) && new RegExp(`>=?\\s*${Lf}\\s*\\)\\s*\\{?\\s*(?:optimi[sz]e|cleanup|cleanUp|gc|compact|flush|prune|purge)\\w*\\(`).test(tf)) return !0;
+                   const nf = new RegExp(`([\\w$.]+)\\.size\\s*>=?\\s*${Lf}\\s*\\)\\s*\\{?\\s*([\\w$.]+)\\.delete\\(`).exec(tf);
```

#### 816. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10474` → after: `L10472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10472) · [Before (L10474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10474)

```diff
-                     void 0 === Xr || null === (null !== (xr = null === mr || void 0 === mr || null === (Vr = mr.get(gr)) || void 0 === Vr ? void 0 : Vr.unrelated) && void 0 !== xr ? xr : null) && !pE(gr, Xr) || or.add(gr)
+                     void 0 === sf || null === (null !== (ef = null === bf || void 0 === bf || null === (Lf = bf.get(df)) || void 0 === Lf ? void 0 : Lf.unrelated) && void 0 !== ef ? ef : null) && !rz(df, sf) || If.add(df)
```

#### 817. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10487-L10488` → after: `L10485-L10486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10485-L10486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10485-L10486) · [Before (L10487-L10488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10487-L10488)

```diff
-                       const Wr = `${nr}\n${rr}`;
-                       Zr.set(Wr, [...null !== (Rr = Zr.get(Wr)) && void 0 !== Rr ? Rr : [], gr])
+                       const tf = `${Df}\n${ff}`;
+                       nf.set(tf, [...null !== (af = nf.get(tf)) && void 0 !== af ? af : [], df])
```

#### 818. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10505` → after: `L10503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10503) · [Before (L10505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10505)

```diff
-                   return or.length === rr.size ? rr : new Map(or)
+                   return If.length === ff.size ? ff : new Map(If)
```

#### 819. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10521` → after: `L10519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10519) · [Before (L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10521)

```diff
-                         or = null !== Wr && void 0 !== Wr ? Wr : aE(rr.type);
+                         If = null !== tf && void 0 !== tf ? tf : Bz(ff.type);
```

#### 820. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10525` → after: `L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10523) · [Before (L10525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10525)

```diff
-                       return (null !== (or = Wr.players) && void 0 !== or ? or : -1) - (null !== (mr = rr.players) && void 0 !== mr ? mr : -1) || rr.timeMs - Wr.timeMs || rr.name.localeCompare(Wr.name)
+                       return (null !== (If = tf.players) && void 0 !== If ? If : -1) - (null !== (bf = ff.players) && void 0 !== bf ? bf : -1) || ff.timeMs - tf.timeMs || ff.name.localeCompare(tf.name)
```

#### 821. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10534` → after: `L10532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10532) · [Before (L10534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10534)

```diff
-                       return (null !== (Wr = rr.categories) && void 0 !== Wr ? Wr : [{
+                       return (null !== (tf = ff.categories) && void 0 !== tf ? tf : [{
```

#### 822. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10575` → after: `L10573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10573) · [Before (L10575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10575)

```diff
-                   return void 0 === mr ? null : void 0 === xr || (null !== (Wr = mr.players) && void 0 !== Wr ? Wr : -1) >= (null !== (or = xr.players) && void 0 !== or ? or : -1) ? mr : null
+                   return void 0 === bf ? null : void 0 === ef || (null !== (tf = bf.players) && void 0 !== tf ? tf : -1) >= (null !== (If = ef.players) && void 0 !== If ? If : -1) ? bf : null
```

#### 823. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10581` → after: `L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10579) · [Before (L10581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10581)

```diff
-                       return (Wr.length > 0 ? Wr : gZ(rr.type)).filter((rr => !QE.test(rr) && !FE.test(rr) && !/^\d+$/.test(rr))).map(wE)
+                       return (tf.length > 0 ? tf : dn(ff.type)).filter((ff => !Kz.test(ff) && !lz.test(ff) && !/^\d+$/.test(ff))).map(Sz)
```

#### 824. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10606-L10607` → after: `L10604-L10605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10604-L10605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10604-L10605) · [Before (L10606-L10607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10606-L10607)

```diff
-                   const mr = null !== (or = null === Wr || void 0 === Wr ? void 0 : Wr.logged) && void 0 !== or ? or : null,
-                     xr = null === mr ? "" : `, in ${mr} where it is logged`,
+                   const bf = null !== (If = null === tf || void 0 === tf ? void 0 : tf.logged) && void 0 !== If ? If : null,
+                     ef = null === bf ? "" : `, in ${bf} where it is logged`,
```

#### 825. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10612-L10613` → after: `L10610-L10611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10610-L10611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10610-L10611) · [Before (L10612-L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10612-L10613)

```diff
-                       const rr = null !== (Zr = null === Wr || void 0 === Wr ? void 0 : Wr.from) && void 0 !== Zr ? Zr : "the hardest wave",
-                         or = null !== (dr = null === Wr || void 0 === Wr ? void 0 : Wr.to) && void 0 !== dr ? dr : "the hardest wave";
+                       const ff = null !== (nf = null === tf || void 0 === tf ? void 0 : tf.from) && void 0 !== nf ? nf : "the hardest wave",
+                         If = null !== (Ef = null === tf || void 0 === tf ? void 0 : tf.to) && void 0 !== Ef ? Ef : "the hardest wave";
```

#### 826. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10615` → after: `L10613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10613) · [Before (L10615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10615)

```diff
-                         text: `Weaker enemies once players reach ${rr}`,
+                         text: `Weaker enemies once players reach ${ff}`,
```

#### 827. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10619` → after: `L10617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10617) · [Before (L10619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10619)

```diff
-                         text: `A longer break before ${or}`,
+                         text: `A longer break before ${If}`,
```

#### 828. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10631` → after: `L10629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10629) · [Before (L10631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10631)

```diff
-                         text: `A message at ${rr} saying what comes next and how to get ready${xr}`,
+                         text: `A message at ${ff} saying what comes next and how to get ready${ef}`,
```

#### 829. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10634` → after: `L10632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10632) · [Before (L10634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10634)

```diff
-                         text: `A new tower, weapon or upgrade to unlock just before ${or}`,
+                         text: `A new tower, weapon or upgrade to unlock just before ${If}`,
```

#### 830. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10639` → after: `L10637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10637) · [Before (L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10639)

```diff
-                       const rr = null === Wr ? "the hardest jump" : `the hardest jump after ${Wr.from}`;
+                       const ff = null === tf ? "the hardest jump" : `the hardest jump after ${tf.from}`;
```

#### 831. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10641` → after: `L10639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10639) · [Before (L10641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10641)

```diff
-                         text: `More time or room at ${rr}`,
+                         text: `More time or room at ${ff}`,
```

#### 832. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10645` → after: `L10643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10643) · [Before (L10645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10645)

```diff
-                         text: `A sign or message with a tip just before ${rr}${xr}`,
+                         text: `A sign or message with a tip just before ${ff}${ef}`,
```

#### 833. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10648` → after: `L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10646) · [Before (L10648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10648)

```diff
-                         text: `A checkpoint block just before ${rr}`,
+                         text: `A checkpoint block just before ${ff}`,
```

#### 834. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10651` → after: `L10649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10649) · [Before (L10651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10651)

```diff
-                         text: `A shorter gap or a lower block to jump at ${rr}`,
+                         text: `A shorter gap or a lower block to jump at ${ff}`,
```

#### 835. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10654` → after: `L10652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10652) · [Before (L10654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10654)

```diff
-                         text: `An easier side route round ${rr}`,
+                         text: `An easier side route round ${ff}`,
```

#### 836. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10664` → after: `L10662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10662) · [Before (L10664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10664)

```diff
-                         text: `Less needed to reach ${or}`,
+                         text: `Less needed to reach ${If}`,
```

#### 837. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10668` → after: `L10666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10666) · [Before (L10668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10668)

```diff
-                         text: `A message at ${rr} saying exactly what to do to reach ${or}${xr}`,
+                         text: `A message at ${ff} saying exactly what to do to reach ${If}${ef}`,
```

#### 838. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10671` → after: `L10669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10669) · [Before (L10671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10671)

```diff
-                         text: `A small reward at ${rr}, so players want the next one`,
+                         text: `A small reward at ${ff}, so players want the next one`,
```

#### 839. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10674` → after: `L10672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10672) · [Before (L10674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10674)

```diff
-                         text: `Signs, arrows or a lit path from ${rr} to ${or}`,
+                         text: `Signs, arrows or a lit path from ${ff} to ${If}`,
```

#### 840. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10677` → after: `L10675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10675) · [Before (L10677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10677)

```diff
-                         text: `A shortcut or helper item for the part before ${or}`,
+                         text: `A shortcut or helper item for the part before ${If}`,
```

#### 841. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10704` → after: `L10702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10702) · [Before (L10704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10704)

```diff
-                       const rr = (null !== (Zr = null === mr || void 0 === mr ? void 0 : mr.callbacks) && void 0 !== Zr ? Zr : []).some((rr => {
+                       const ff = (null !== (nf = null === bf || void 0 === bf ? void 0 : bf.callbacks) && void 0 !== nf ? nf : []).some((ff => {
```

#### 842. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10720` → after: `L10718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10718) · [Before (L10720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10720)

```diff
-                           text: `A welcome message${Wr?" in onPlayerJoin":""} saying the goal in one line`,
+                           text: `A welcome message${tf?" in onPlayerJoin":""} saying the goal in one line`,
```

#### 843. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10732` → after: `L10730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10730) · [Before (L10732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10732)

```diff
-                         const mr = `about ${rr-1} ${2===rr?"minute":"minutes"} in`;
+                         const bf = `about ${ff-1} ${2===ff?"minute":"minutes"} in`;
```

#### 844. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10738` → after: `L10736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10736) · [Before (L10738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10738)

```diff
-                           text: `A cheaper reward or unlock, reached by ${mr}`,
+                           text: `A cheaper reward or unlock, reached by ${bf}`,
```

#### 845. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10742` → after: `L10740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10740) · [Before (L10742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10742)

```diff
-                           text: `A message giving the next goal on an event players reach by ${mr}`,
+                           text: `A message giving the next goal on an event players reach by ${bf}`,
```

#### 846. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10748` → after: `L10746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10746) · [Before (L10748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10748)

```diff
-                           text: `A second goal opening on an event players reach by ${mr}`,
+                           text: `A second goal opening on an event players reach by ${bf}`,
```

#### 847. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10765` → after: `L10763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10763) · [Before (L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10765)

```diff
-                   const xr = "step" === rr.focus.kind && null !== (Wr = rr.focus.causesElsewhere) && void 0 !== Wr ? Wr : new Set,
+                   const ef = "step" === ff.focus.kind && null !== (tf = ff.focus.causesElsewhere) && void 0 !== tf ? tf : new Set,
```

#### 848. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10767` → after: `L10765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10765) · [Before (L10767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10767)

```diff
-                     Zr = (null !== (or = null === (mr = rr.digest) || void 0 === mr ? void 0 : mr.constants) && void 0 !== or ? or : []).filter((rr => {
+                     nf = (null !== (If = null === (bf = ff.digest) || void 0 === bf ? void 0 : bf.constants) && void 0 !== If ? If : []).filter((ff => {
```

#### 849. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10794` → after: `L10792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10792) · [Before (L10794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10794)

```diff
-                           mr.push(`${rr} ${xr.name} (${null!==Zr&&void 0!==Zr?Zr:`${xr.value} now`})`)
+                           bf.push(`${ff} ${ef.name} (${null!==nf&&void 0!==nf?nf:`${ef.value} now`})`)
```

#### 850. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10813` → after: `L10811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10811) · [Before (L10813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10813)

```diff
-                     return `(${[...rr.matchAll(xB)].map((rr=>{let[,Wr]=rr;return Wr})).join(", ")})`
+                     return `(${[...ff.matchAll(nu)].map((ff=>{let[,tf]=ff;return tf})).join(", ")})`
```

#### 851. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10823` → after: `L10821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10821) · [Before (L10823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10823)

```diff
-                     if (!(void 0 === or && new RegExp(`(?:function\\s+|(?:const|let|var)\\s+)${mr}\\b`).test(Wr))) return "api" === or ? `api.${mr}` : mr
+                     if (!(void 0 === If && new RegExp(`(?:function\\s+|(?:const|let|var)\\s+)${bf}\\b`).test(tf))) return "api" === If ? `api.${bf}` : bf
```

#### 852. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10827` → after: `L10825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10825) · [Before (L10827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10827)

```diff
-                 const gB = ["playerId", "playerID", "pid", "p", "id", "player", "plr"], XB = /\bloop|getPlayerIds|\bfor each\b|\bevery player\b|\beach player\b/i, nB = rr => new RegExp(`\\b${rr}\\s*\\(([^)]*)\\)`), SB = /[A-Za-z_$][\w$]*/g, EB = /^\s*(?:[A-Za-z_$][\w$]*(?:\s*=\s* … [truncated]
+                 const su = ["playerId", "playerID", "pid", "p", "id", "player", "plr"], Du = /\bloop|getPlayerIds|\bfor each\b|\bevery player\b|\beach player\b/i, zu = ff => new RegExp(`\\b${ff}\\s*\\(([^)]*)\\)`), uu = /[A-Za-z_$][\w$]*/g, Xu = /^\s*(?:[A-Za-z_$][\w$]*(?:\s*=\s* … [truncated]
```

#### 853. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10843` → after: `L10841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10841) · [Before (L10843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10843)

```diff
-                   return [new RegExp(`\\b(?:const|let|var${mr?"|function|class":""})\\s+${xr}(?![\\w$])`), new RegExp(`\\b(?:const|let|var)\\s*[[{](?:[^=;]*[^=;\\w$.])?${xr}(?![\\w$])`), new RegExp(`(?:^|[^\\w$.])${xr}\\s*=>`), new RegExp(`\\(((?:[^()]*[^()\\w$.])?${xr}(?![\\w$]) … [truncated]
+                   return [new RegExp(`\\b(?:const|let|var${bf?"|function|class":""})\\s+${ef}(?![\\w$])`), new RegExp(`\\b(?:const|let|var)\\s*[[{](?:[^=;]*[^=;\\w$.])?${ef}(?![\\w$])`), new RegExp(`(?:^|[^\\w$.])${ef}\\s*=>`), new RegExp(`\\(((?:[^()]*[^()\\w$.])?${ef}(?![\\w$]) … [truncated]
```

#### 854. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10848` → after: `L10846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10846) · [Before (L10848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10848)

```diff
-                   return new RegExp(`(?:^|[^\\w$.])${or}(?![\\w$])(?!\\s*:)|(?:^\\s*|[^{,\\s]\\s+|[^{,\\s\\w$.])${or}(?![\\w$])(?=\\s*:)`).test(rr)
+                   return new RegExp(`(?:^|[^\\w$.])${If}(?![\\w$])(?!\\s*:)|(?:^\\s*|[^{,\\s]\\s+|[^{,\\s\\w$.])${If}(?![\\w$])(?=\\s*:)`).test(ff)
```

#### 855. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10855` → after: `L10853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10853) · [Before (L10855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10855)

```diff
-                     Rr = new Map((null !== (mr = or.functions) && void 0 !== mr ? mr : []).map((rr => [rr.name, rr]))),
+                     af = new Map((null !== (bf = If.functions) && void 0 !== bf ? bf : []).map((ff => [ff.name, ff]))),
```

#### 856. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10867-L10868` → after: `L10865-L10866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10865-L10866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10865-L10866) · [Before (L10867-L10868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10867-L10868)

```diff
-                     Nr = Xr[0];
-                   if (void 0 !== Nr) {
+                     of = sf[0];
+                   if (void 0 !== of) {
```

#### 857. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10870` → after: `L10868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10868) · [Before (L10870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10870)

```diff
-                     Br.push(...(Dr = null !== (Ur = null === (zr = nB(Nr).exec(Wr)) || void 0 === zr ? void 0 : zr[1]) && void 0 !== Ur ? Ur : "", UB(Dr) ? [...Dr.matchAll(SB)].map((rr => {
+                     Xf.push(...(Uf = null !== (Cf = null === (wf = zu(of).exec(tf)) || void 0 === wf ? void 0 : wf[1]) && void 0 !== Cf ? Cf : "", wu(Uf) ? [...Uf.matchAll(uu)].map((ff => {
```

#### 858. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10874` → after: `L10872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10872) · [Before (L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10874)

```diff
-                     const rr = dr.get(Nr);
+                     const ff = Ef.get(of);
```

#### 859. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10876` → after: `L10874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10874) · [Before (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10876)

```diff
-                       const rr = Object.hasOwn(MX, Nr) ? MX[Nr] : void 0;
+                       const ff = Object.hasOwn(xc, of) ? xc[of] : void 0;
```

#### 860. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10878` → after: `L10876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10876) · [Before (L10878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10878)

```diff
-                       Br.push(...null !== rr && void 0 !== rr ? rr : [])
+                       Xf.push(...null !== ff && void 0 !== ff ? ff : [])
```

#### 861. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10893` → after: `L10891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10891) · [Before (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10893)

```diff
-                   const Lr = [...new Set(void 0 !== Sr || void 0 === Nr ? Kr : null === pr ? Br : [])].filter((rr => gB.includes(rr))),
+                   const Tf = [...new Set(void 0 !== zf || void 0 === of ? rf : null === Jf ? Xf : [])].filter((ff => su.includes(ff))),
```

#### 862. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10895` → after: `L10893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10893) · [Before (L10895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10895)

```diff
-                     Qr = zB(null !== (Vr = null === (Zr = dr.get("onPlayerJoin")) || void 0 === Zr ? void 0 : Zr.params) && void 0 !== Vr ? Vr : []),
+                     kf = Uu(null !== (Lf = null === (nf = Ef.get("onPlayerJoin")) || void 0 === nf ? void 0 : nf.params) && void 0 !== Lf ? Lf : []),
```

#### 863. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10909` → after: `L10907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10907) · [Before (L10909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10909)

```diff
-                       place: null !== (Cr = null !== Sr && void 0 !== Sr ? Sr : Nr) && void 0 !== Cr ? Cr : pr.name,
+                       place: null !== (Bf = null !== zf && void 0 !== zf ? zf : of) && void 0 !== Bf ? Bf : Jf.name,
```

#### 864. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10934` → after: `L10932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10932) · [Before (L10934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10934)

```diff
-                   for (const Sr of (0, yV.g)(rr, new RegExp(`${mr}(?![\\w$])`, "g"), yV.n)) {
+                   for (const zf of (0, gL.g)(ff, new RegExp(`${bf}(?![\\w$])`, "g"), gL.n)) {
```

#### 865. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10965` → after: `L10963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10963) · [Before (L10965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10965)

```diff
-                   return null !== (mr = null === (xr = wB(rr, Wr, or, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [])) || void 0 === xr ? void 0 : xr.unmade) && void 0 !== mr ? mr : []
+                   return null !== (bf = null === (ef = Su(ff, tf, If, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [])) || void 0 === ef ? void 0 : ef.unmade) && void 0 !== bf ? bf : []
```

#### 866. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10973-L10974` → after: `L10971-L10972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10971-L10972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10971-L10972) · [Before (L10973-L10974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10973-L10974)

```diff
-                   for (const Nr of or.callbacks)
-                     for (const rr of null !== (Rr = Nr.params) && void 0 !== Rr ? Rr : []) {
+                   for (const of of If.callbacks)
+                     for (const ff of null !== (af = of.params) && void 0 !== af ? af : []) {
```

#### 867. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10978` → after: `L10976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10976) · [Before (L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10978)

```diff
-                   for (const [, Nr, Ur] of(null !== Wr && void 0 !== Wr ? Wr : "").matchAll(/\b([A-Za-z_$][\w$]*)\s*\(([^()]*)\)/g)) {
+                   for (const [, of, Cf] of(null !== tf && void 0 !== tf ? tf : "").matchAll(/\b([A-Za-z_$][\w$]*)\s*\(([^()]*)\)/g)) {
```

#### 868. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10980` → after: `L10978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10978) · [Before (L10980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10980)

```diff
-                     for (const rr of Object.hasOwn(MX, Nr) ? MX[Nr] : []) dr.add(rr)
+                     for (const ff of Object.hasOwn(xc, of) ? xc[of] : []) Ef.add(ff)
```

#### 869. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L10993-L10995` → after: `L10991-L10993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R10991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L10991-L10993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L10991-L10993) · [Before (L10993-L10995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L10993-L10995)

```diff
-                   for (const Nr of (0, yV.g)(Xr, QB, yV.n)) {
-                     const rr = Nr[0];
-                     if (Br.has(rr) || dr.has(rr) || nr.has(rr) || CB(Xr, Nr.index, rr)) continue;
+                   for (const of of(0, gL.g)(sf, Ku, gL.n)) {
+                     const ff = of [0];
+                     if (Xf.has(ff) || Ef.has(ff) || Df.has(ff) || Qu(sf, of.index, ff)) continue;
```

#### 870. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11004` → after: `L11002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11002) · [Before (L11004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11004)

```diff
-                       line: "flag" === Wr ? `let ${rr} = false` : `const ${rr} = {}`,
+                       line: "flag" === tf ? `let ${ff} = false` : `const ${ff} = {}`,
```

#### 871. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11006` → after: `L11004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11004) · [Before (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11006)

```diff
-                         joinLine: `${rr}[${gr}] = api.now()`
+                         joinLine: `${ff}[${df}] = api.now()`
```

#### 872. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11008` → after: `L11006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11006) · [Before (L11008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11008)

```diff
-                     }) : 0 === (0, yV.g)(Xr, new RegExp(`${rr.replace(/\$/g,"\\$")}\\s*\\(`), yV.n).length && Er.push(rr)
+                     }) : 0 === (0, gL.g)(sf, new RegExp(`${ff.replace(/\$/g,"\\$")}\\s*\\(`), gL.n).length && uf.push(ff)
```

#### 873. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11033` → after: `L11031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11031) · [Before (L11033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11033)

```diff
-                   alreadyLogged: new RegExp(`${kB.source}|mob`, "i"),
+                   alreadyLogged: new RegExp(`${ju.source}|mob`, "i"),
```

#### 874. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11050` → after: `L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11048) · [Before (L11050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11050)

```diff
-                   toValue: rr => `String(${rr[2]})`,
+                   toValue: ff => `String(${ff[2]})`,
```

#### 875. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11059` → after: `L11057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11057) · [Before (L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11059)

```diff
-                   toValue: rr => `String(${rr[1]})`,
+                   toValue: ff => `String(${ff[1]})`,
```

#### 876. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11068` → after: `L11066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11066) · [Before (L11068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11068)

```diff
-                   toValue: rr => `String(${rr[1]})`,
+                   toValue: ff => `String(${ff[1]})`,
```

#### 877. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11077` → after: `L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11075) · [Before (L11077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11077)

```diff
-                   toValue: rr => `${rr[2]} ? "passed" : "failed"`,
+                   toValue: ff => `${ff[2]} ? "passed" : "failed"`,
```

#### 878. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11086` → after: `L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11084) · [Before (L11086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11086)

```diff
-                   toValue: rr => `String(${rr[5]})`,
+                   toValue: ff => `String(${ff[5]})`,
```

#### 879. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11109` → after: `L11107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11107) · [Before (L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11109)

```diff
-                     gr = [...rr.callbacks, ...null !== (mr = rr.functions) && void 0 !== mr ? mr : []].find((rr => {
+                     df = [...ff.callbacks, ...null !== (bf = ff.functions) && void 0 !== bf ? bf : []].find((ff => {
```

#### 880. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11116-L11117` → after: `L11114-L11115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11114-L11115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11114-L11115) · [Before (L11116-L11117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11116-L11117)

```diff
-                   const Xr = Rr.parts.map(((rr, Wr) => 0 === Wr ? rr : rr.replace(/^\]\./, "]?.").replace(/^\]\[/, "]?.["))).join(or),
-                     nr = new Set([...null !== (xr = gr.params) && void 0 !== xr ? xr : [], ...null !== (Vr = null === (Zr = gr.body) || void 0 === Zr ? void 0 : Zr.locals) && void 0 !== Vr ? Vr : []]),
+                   const sf = af.parts.map(((ff, tf) => 0 === tf ? ff : ff.replace(/^\]\./, "]?.").replace(/^\]\[/, "]?.["))).join(If),
+                     Df = new Set([...null !== (ef = df.params) && void 0 !== ef ? ef : [], ...null !== (Lf = null === (nf = df.body) || void 0 === nf ? void 0 : nf.locals) && void 0 !== Lf ? Lf : []]),
```

#### 881. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11122-L11123` → after: `L11120-L11121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11120-L11121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11120-L11121) · [Before (L11122-L11123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11122-L11123)

```diff
-                     Er = `${/^[\w$.?[\]()]+$/.test(Xr)?Xr:`(${Xr})`} || Date.now()`;
-                   return Sr.some((rr => rr === or || nr.has(rr))) || fB(Er, Wr, rr).length > 0 ? dr : {
+                     uf = `${/^[\w$.?[\]()]+$/.test(sf)?sf:`(${sf})`} || Date.now()`;
+                   return zf.some((ff => ff === If || Df.has(ff))) || Au(uf, tf, ff).length > 0 ? Ef : {
```

#### 882. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11144` → after: `L11142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11142) · [Before (L11144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11144)

```diff
-                   const Zr = [arguments.length > 5 && void 0 !== arguments[5] && arguments[5] ? `api.getPosition(${or})` : null === Vr ? null : "null", Vr].filter((rr => null !== rr)),
+                   const nf = [arguments.length > 5 && void 0 !== arguments[5] && arguments[5] ? `api.getPosition(${If})` : null === Lf ? null : "null", Lf].filter((ff => null !== ff)),
```

#### 883. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11148` → after: `L11146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11146) · [Before (L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11148)

```diff
-                     code: `api.registerAnalyticsEvent(${[or,`"${mr}"`,xr,"null",dr.code,...Zr].join(", ")})`,
+                     code: `api.registerAnalyticsEvent(${[If,`"${bf}"`,ef,"null",Ef.code,...nf].join(", ")})`,
```

#### 884. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11157` → after: `L11155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11155) · [Before (L11157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11157)

```diff
-                   for (const xr of null !== (mr = rr.functions) && void 0 !== mr ? mr : []) {
+                   for (const ef of null !== (bf = ff.functions) && void 0 !== bf ? bf : []) {
```

#### 885. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11172` → after: `L11170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11170) · [Before (L11172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11172)

```diff
-                       code: `api.registerAnalyticsEvent(${dr[0]}, "${Vr}", String(${Rr[0]}), null, ${gr.code})`,
+                       code: `api.registerAnalyticsEvent(${Ef[0]}, "${Lf}", String(${af[0]}), null, ${df.code})`,
```

#### 886. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11183` → after: `L11181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11181) · [Before (L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11183)

```diff
-                     return (null !== (Wr = null !== (or = rr[1]) && void 0 !== or ? or : rr[2]) && void 0 !== Wr ? Wr : rr[3]).toUpperCase()
+                     return (null !== (tf = null !== (If = ff[1]) && void 0 !== If ? If : ff[2]) && void 0 !== tf ? tf : ff[3]).toUpperCase()
```

#### 887. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11188` → after: `L11186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11186) · [Before (L11188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11188)

```diff
-                   return rr.replace(new RegExp(`(?:${HB.source})(?:[ \\t]*[:\\-\u2013\u2014](?=[ \\t]))?`, "gi"), "").replace(/[ \t]+([.,;:!?)])/g, "$1").replace(/(\S)[ \t]{2,}/g, "$1 ").trim()
+                   return ff.replace(new RegExp(`(?:${Mu.source})(?:[ \\t]*[:\\-\u2013\u2014](?=[ \\t]))?`, "gi"), "").replace(/[ \t]+([.,;:!?)])/g, "$1").replace(/(\S)[ \t]{2,}/g, "$1 ").trim()
```

#### 888. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11202` → after: `L11200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11200) · [Before (L11202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11202)

```diff
-                   for (const Zr of mr.split(/\r?\n/)) /^\s*(?:[-*+]|\d+[.)])\s+/.test(Zr) || 0 === xr.length || "" === Zr.trim() ? xr.push(Zr) : xr[xr.length - 1] += `\n${Zr}`;
+                   for (const nf of bf.split(/\r?\n/)) /^\s*(?:[-*+]|\d+[.)])\s+/.test(nf) || 0 === ef.length || "" === nf.trim() ? ef.push(nf) : ef[ef.length - 1] += `\n${nf}`;
```

#### 889. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11214` → after: `L11212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11212) · [Before (L11214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11214)

```diff
-                     text: `${or("Paste this line, and Studio can show you")} ${Wr[0].sees}.`,
+                     text: `${If("Paste this line, and Studio can show you")} ${tf[0].sees}.`,
```

#### 890. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11221` → after: `L11219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11219) · [Before (L11221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11221)

```diff
-                   return [rr.id, rr.callback, `\`${rr.code}\``, rr.sees]
+                   return [ff.id, ff.callback, `\`${ff.code}\``, ff.sees]
```

#### 891. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11301` → after: `L11299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11299) · [Before (L11301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11301)

```diff
-                     or.set(Ur.to, [...null !== (Vr = or.get(Ur.to)) && void 0 !== Vr ? Vr : [], Ur]), mr.set(Ur.from, (null !== (Zr = mr.get(Ur.from)) && void 0 !== Zr ? Zr : 0) + 1), xr.set(Ur.from, Ur.fromPlayers)
+                     If.set(Cf.to, [...null !== (Lf = If.get(Cf.to)) && void 0 !== Lf ? Lf : [], Cf]), bf.set(Cf.from, (null !== (nf = bf.get(Cf.from)) && void 0 !== nf ? nf : 0) + 1), ef.set(Cf.from, Cf.fromPlayers)
```

#### 892. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11318` → after: `L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11316) · [Before (L11318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11318)

```diff
-                         const rr = null !== (Vr = or.get(mr)) && void 0 !== Vr ? Vr : [];
+                         const ff = null !== (Lf = If.get(bf)) && void 0 !== Lf ? Lf : [];
```

#### 893. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11334` → after: `L11332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11332) · [Before (L11334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11334)

```diff
-                     if (null !== rr) Xr.set(Ur.from, [...null !== (nr = Xr.get(Ur.from)) && void 0 !== nr ? nr : [], {
+                     if (null !== ff) sf.set(Cf.from, [...null !== (Df = sf.get(Cf.from)) && void 0 !== Df ? Df : [], {
```

#### 894. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11342-L11343` → after: `L11340-L11341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11340-L11341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11340-L11341) · [Before (L11342-L11343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11342-L11343)

```diff
-                       const or = null !== (Wr = Xr.get(rr.from)) && void 0 !== Wr ? Wr : [];
-                       return or.some((Wr => Wr.edge === rr)) ? or : null
+                       const If = null !== (tf = sf.get(ff.from)) && void 0 !== tf ? tf : [];
+                       return If.some((tf => tf.edge === ff)) ? If : null
```

#### 895. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11348` → after: `L11346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11346) · [Before (L11348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11348)

```diff
-                       return null === or ? 1 === Wr : or[0].edge === rr
+                       return null === If ? 1 === tf : If[0].edge === ff
```

#### 896. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11352` → after: `L11350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11350) · [Before (L11352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11352)

```diff
-                       const Vr = null !== (Wr = mr.get(rr.from)) && void 0 !== Wr ? Wr : 1,
+                       const Lf = null !== (tf = bf.get(ff.from)) && void 0 !== tf ? tf : 1,
```

#### 897. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11356` → after: `L11354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11354) · [Before (L11356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11356)

```diff
-                         nr = Math.max(rr.players, null !== (or = null === Xr || void 0 === Xr ? void 0 : Xr.edge.players) && void 0 !== or ? or : 0);
+                         Df = Math.max(ff.players, null !== (If = null === sf || void 0 === sf ? void 0 : sf.edge.players) && void 0 !== If ? If : 0);
```

#### 898. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11373` → after: `L11371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11371) · [Before (L11373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11373)

```diff
-                         depth: null !== (xr = dr.get(rr.from)) && void 0 !== xr ? xr : Number.MAX_SAFE_INTEGER
+                         depth: null !== (ef = Ef.get(ff.from)) && void 0 !== ef ? ef : Number.MAX_SAFE_INTEGER
```

#### 899. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11376` → after: `L11374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11374) · [Before (L11376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11376)

```diff
-                     Nr = Br.filter((rr => rr.isChain));
+                     of = Xf.filter((ff => ff.isChain));
```

#### 900. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11379-L11380` → after: `L11377-L11378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11377-L11378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11377-L11378) · [Before (L11379-L11380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11379-L11380)

```diff
-                     mostLost: mN(Nr, ((rr, Wr) => Wr.lost - rr.lost || rr.share - Wr.share)),
-                     lowestShare: mN(Nr, ((rr, Wr) => rr.share - Wr.share || Wr.lost - rr.lost))
+                     mostLost: LX(of, ((ff, tf) => tf.lost - ff.lost || ff.share - tf.share)),
+                     lowestShare: LX(of, ((ff, tf) => ff.share - tf.share || tf.lost - ff.lost))
```

#### 901. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11386` → after: `L11384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11384) · [Before (L11386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11386)

```diff
-                   return null !== (or = [...rr].sort(Wr)[0]) && void 0 !== or ? or : null
+                   return null !== (If = [...ff].sort(tf)[0]) && void 0 !== If ? If : null
```

#### 902. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11394` → after: `L11392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11392) · [Before (L11394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11394)

```diff
-                     shape: `${rr.slice(0,or.index)}#${rr.slice(or.index+or[0].length)}`
+                     shape: `${ff.slice(0,If.index)}#${ff.slice(If.index+If[0].length)}`
```

#### 903. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11410` → after: `L11408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11408) · [Before (L11410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11410)

```diff
-                         return new Set(Wr).size === Wr.length ? Wr : null
+                         return new Set(tf).size === tf.length ? tf : null
```

#### 904. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11509` → after: `L11507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11507) · [Before (L11509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11509)

```diff
-                   return Vr.shape === Zr.shape && dr.to > dr.from ? dr : null
+                   return Lf.shape === nf.shape && Ef.to > Ef.from ? Ef : null
```

#### 905. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11520-L11521` → after: `L11518-L11519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11518-L11519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11518-L11519) · [Before (L11520-L11521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11520-L11521)

```diff
-                     dr = (null !== (xr = null === rr || void 0 === rr ? void 0 : rr.steps) && void 0 !== xr ? xr : []).filter((rr => rr.isChain && !nN(rr.from, rr.to))),
-                     Rr = Math.max(0, ...(null !== (Vr = null === rr || void 0 === rr ? void 0 : rr.steps) && void 0 !== Vr ? Vr : []).map((rr => rr.fromPlayers)));
+                     Ef = (null !== (ef = null === ff || void 0 === ff ? void 0 : ff.steps) && void 0 !== ef ? ef : []).filter((ff => ff.isChain && !zX(ff.from, ff.to))),
+                     af = Math.max(0, ...(null !== (Lf = null === ff || void 0 === ff ? void 0 : ff.steps) && void 0 !== Lf ? Lf : []).map((ff => ff.fromPlayers)));
```

#### 906. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11534` → after: `L11532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11532) · [Before (L11534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11534)

```diff
-                       startPlayers: null !== (gr = null === (Xr = Br.start) || void 0 === Xr ? void 0 : Xr.players) && void 0 !== gr ? gr : Rr
+                       startPlayers: null !== (df = null === (sf = Xf.start) || void 0 === sf ? void 0 : sf.players) && void 0 !== df ? df : af
```

#### 907. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11560` → after: `L11558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11558) · [Before (L11560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11560)

```diff
-                   const Zr = null !== (Vr = null === or || void 0 === or ? void 0 : or.mostAboveMedian) && void 0 !== Vr ? Vr : null,
+                   const nf = null !== (Lf = null === If || void 0 === If ? void 0 : If.mostAboveMedian) && void 0 !== Lf ? Lf : null,
```

#### 908. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11600` → after: `L11598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11598) · [Before (L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11600)

```diff
-                   return new Set((null !== (Wr = null === (or = rr.worldCode) || void 0 === or ? void 0 : or.events) && void 0 !== Wr ? Wr : []).filter((rr => rr.isLiteralType && !0 === rr.isUntimed)).map((rr => rr.eventType)))
+                   return new Set((null !== (tf = null === (If = ff.worldCode) || void 0 === If ? void 0 : If.events) && void 0 !== tf ? tf : []).filter((ff => ff.isLiteralType && !0 === ff.isUntimed)).map((ff => ff.eventType)))
```

#### 909. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11606` → after: `L11604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11604) · [Before (L11606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11606)

```diff
-                   const Zr = null !== (Wr = null === (or = rr.playerTotals) || void 0 === or ? void 0 : or.playerTotals) && void 0 !== Wr ? Wr : {},
+                   const nf = null !== (tf = null === (If = ff.playerTotals) || void 0 === If ? void 0 : If.playerTotals) && void 0 !== tf ? tf : {},
```

#### 910. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11609` → after: `L11607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11607) · [Before (L11609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11609)

```diff
-                   return nn(null !== (mr = null === (xr = rr.customEvents) || void 0 === xr ? void 0 : xr.byEvent) && void 0 !== mr ? mr : {}, ((rr, Wr, or, mr) => {
+                   return zs(null !== (bf = null === (ef = ff.customEvents) || void 0 === ef ? void 0 : ef.byEvent) && void 0 !== bf ? bf : {}, ((ff, tf, If, bf) => {
```

#### 911. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11612-L11623` → after: `L11610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11610) · [Before (L11612-L11623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11612-L11623)

```diff
-                     const Nr = Gn(Wr, or),
-                       Ur = Rr.get(Nr),
-                       zr = null !== (xr = null === (gr = Zr[rr]) || void 0 === gr || null === (Xr = gr[Wr]) || void 0 === Xr ? void 0 : Xr[or]) && void 0 !== xr ? xr : null,
-                       Dr = [...null !== (nr = null === Ur || void 0 === Ur ? void 0 : Ur.categories) && void 0 !== nr ? nr : [], {
-                         name: rr,
-                         timeMs: mr.averageTimeMs,
-                         players: zr
-                       }].sort(((rr, Wr) => {
-                         var or, mr;
-                         return (null !== (or = Wr.players) && void 0 !== or ? or : -1) - (null !== (mr = rr.players) && void 0 !== mr ? mr : -1)
-                       }));
-                     Rr.set(Nr, {
+                     const of = hs(tf, If), Cf = af.get(of), wf = null !== (ef = null === (df = nf[ff]) || void 0 === df || null === (sf = df[tf]) || void 0 === sf ? void 0 : sf[If]) && void 0 !== ef ? ef : null, Uf = [...null !== (Df = null === Cf || void 0 === Cf ? void 0 : Cf.c … [truncated]
```

#### 912. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11626-L11627` → after: `L11621-L11622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11621-L11622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11621-L11622) · [Before (L11626-L11627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11626-L11627)

```diff
-                       timeMs: Math.min(null !== (Sr = null === Ur || void 0 === Ur ? void 0 : Ur.timeMs) && void 0 !== Sr ? Sr : 1 / 0, mr.averageTimeMs),
-                       players: null === zr ? null !== (Er = null === Ur || void 0 === Ur ? void 0 : Ur.players) && void 0 !== Er ? Er : null : (null !== (Br = null === Ur || void 0 === Ur ? void 0 : Ur.players) && void 0 !== Br ? Br : 0) + zr,
+                       timeMs: Math.min(null !== (zf = null === Cf || void 0 === Cf ? void 0 : Cf.timeMs) && void 0 !== zf ? zf : 1 / 0, bf.averageTimeMs),
+                       players: null === wf ? null !== (uf = null === Cf || void 0 === Cf ? void 0 : Cf.players) && void 0 !== uf ? uf : null : (null !== (Xf = null === Cf || void 0 === Cf ? void 0 : Cf.players) && void 0 !== Xf ? Xf : 0) + wf,
```

#### 913. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11636-L11637` → after: `L11631-L11632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11631-L11632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11631-L11632) · [Before (L11636-L11637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11636-L11637)

```diff
-                   const dr = null !== (mr = null === (xr = rr.customEvents) || void 0 === xr ? void 0 : xr.byEvent) && void 0 !== mr ? mr : {},
-                     Rr = null !== (Vr = null === (Zr = rr.playerTotals) || void 0 === Zr ? void 0 : Zr.playerTotals) && void 0 !== Vr ? Vr : {},
+                   const Ef = null !== (bf = null === (ef = ff.customEvents) || void 0 === ef ? void 0 : ef.byEvent) && void 0 !== bf ? bf : {},
+                     af = null !== (Lf = null === (nf = ff.playerTotals) || void 0 === nf ? void 0 : nf.playerTotals) && void 0 !== Lf ? Lf : {},
```

#### 914. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11645` → after: `L11640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11640) · [Before (L11645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11645)

```diff
-                       players: null !== (mr = null === (xr = Rr[rr]) || void 0 === xr || null === (Vr = xr[Wr]) || void 0 === Vr ? void 0 : Vr[or]) && void 0 !== mr ? mr : null
+                       players: null !== (bf = null === (ef = af[ff]) || void 0 === ef || null === (Lf = ef[tf]) || void 0 === Lf ? void 0 : Lf[If]) && void 0 !== bf ? bf : null
```

#### 915. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11652` → after: `L11647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11647) · [Before (L11652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11652)

```diff
-                       return (null !== (or = Wr.players) && void 0 !== or ? or : -1) - (null !== (mr = rr.players) && void 0 !== mr ? mr : -1) || Gn(rr.eventType, rr.eventValue).localeCompare(Gn(Wr.eventType, Wr.eventValue))
+                       return (null !== (If = tf.players) && void 0 !== If ? If : -1) - (null !== (bf = ff.players) && void 0 !== bf ? bf : -1) || hs(ff.eventType, ff.eventValue).localeCompare(hs(tf.eventType, tf.eventValue))
```

#### 916. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11659` → after: `L11654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11654) · [Before (L11659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11659)

```diff
-                       return [bn(rr.gameCategory), rr.eventType, bn(rr.eventValue), null === rr.players ? Un : `${Kn(rr.players)} player${1===rr.players?"":"s"}`, Kn(null === mr || void 0 === mr ? void 0 : mr.averageQuantity, 1), Xr.has(rr.eventType) ? Un : Ln(null === mr || void … [truncated]
+                       return [ms(ff.gameCategory), ff.eventType, ms(ff.eventValue), null === ff.players ? ws : `${Os(ff.players)} player${1===ff.players?"":"s"}`, Os(null === bf || void 0 === bf ? void 0 : bf.averageQuantity, 1), sf.has(ff.eventType) ? ws : ks(null === bf || void … [truncated]
```

#### 917. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11661-L11663` → after: `L11656-L11658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11656-L11658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11656-L11658) · [Before (L11661-L11663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11661-L11663)

```diff
-                     Nr = null === rr.stats ? null : rr.stats.rankingWindow,
-                     Ur = ["### Custom events", "", `Events my code sends, by game category, type and value. Players: different players who sent it since logging began, all-time, not this week${null===Nr?"":` (last ${hn(Nr.days)}: ${Kn(Nr.uniquePlayers)} unique players)`}; a count … [truncated]
-                   return nr.length > Wr.eventCount && Ur.push("", nr.length - Wr.eventCount + " events with fewer players aren't listed."), or.length > 0 && Ur.push("", `Events whose values count up, as checkpoint 1, 2, 3, with how many players sent each value since logging began … [truncated]
+                     of = null === ff.stats ? null : ff.stats.rankingWindow,
+                     Cf = ["### Custom events", "", `Events my code sends, by game category, type and value. Players: different players who sent it since logging began, all-time, not this week${null===of?"":` (last ${Ps(of.days)}: ${Os(of.uniquePlayers)} unique players)`}; a count … [truncated]
+                   return Df.length > tf.eventCount && Cf.push("", Df.length - tf.eventCount + " events with fewer players aren't listed."), If.length > 0 && Cf.push("", `Events whose values count up, as checkpoint 1, 2, 3, with how many players sent each value since logging began … [truncated]
```

#### 918. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11671-L11672` → after: `L11666-L11667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11666-L11667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11666-L11667) · [Before (L11671-L11672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11671-L11672)

```diff
-                       return 0 === Wr ? `${or} (${Kn(mr)} players)` : `${or} (${Kn(mr)})`
-                     })), xr = mr.length > Wr ? [...mr.slice(0, Wr - 1), "\u2026", mr[mr.length - 1]] : mr, Vr = or[0], Zr = or[or.length - 1], dr = "" === rr.gameCategory ? rr.eventType : `${rr.eventType} in ${rr.gameCategory}`, Rr = [`- ${dr}: ${xr.join(" \u2192 ")}.`, `${Kn(Zr. … [truncated]
+                       return 0 === tf ? `${If} (${Os(bf)} players)` : `${If} (${Os(bf)})`
+                     })), ef = bf.length > tf ? [...bf.slice(0, tf - 1), "\u2026", bf[bf.length - 1]] : bf, Lf = If[0], nf = If[If.length - 1], Ef = "" === ff.gameCategory ? ff.eventType : `${ff.eventType} in ${ff.gameCategory}`, af = [`- ${Ef}: ${ef.join(" \u2192 ")}.`, `${Os(nf. … [truncated]
```

#### 919. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11685` → after: `L11680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11680) · [Before (L11685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11685)

```diff
-                       Rr.push(`More players sent a later value than ${rr}, so the game doesn't always log ${1===Sr.length?"it":"them"}: players who sent a later value went on, so they aren't counted as lost there.`)
+                       af.push(`More players sent a later value than ${ff}, so the game doesn't always log ${1===zf.length?"it":"them"}: players who sent a later value went on, so they aren't counted as lost there.`)
```

#### 920. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11695` → after: `L11690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11690) · [Before (L11695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11695)

```diff
-                   return `of ${Kn(Wr)} players${xr} at ${or}, ${Kn(Vr)} reached ${mr} (${Zr}%) and ${Kn(Wr-Vr)} didn't (${100-Zr}% of those at ${or}${An(100-Zr)})`
+                   return `of ${Os(tf)} players${ef} at ${If}, ${Os(Lf)} reached ${bf} (${nf}%) and ${Os(tf-Lf)} didn't (${100-nf}% of those at ${If}${Ys(100-nf)})`
```

#### 921. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11702` → after: `L11697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11697) · [Before (L11702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11702)

```diff
-                   return `the ${Kn(mr)} who didn't are ${xr>0&&xr<.5?"under 1%":`${kN(xr)}%`} of them`
+                   return `the ${Os(bf)} who didn't are ${ef>0&&ef<.5?"under 1%":`${jX(ef)}%`} of them`
```

#### 922. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11711` → after: `L11706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11706) · [Before (L11711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11711)

```diff
-                   return /^-?\d+$/.test(Wr) ? `${rr} ${Wr}` : `${rr}: ${Wr}`
+                   return /^-?\d+$/.test(tf) ? `${ff} ${tf}` : `${ff}: ${tf}`
```

#### 923. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11717` → after: `L11712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11712) · [Before (L11717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11717)

```diff
-                   return `${or} \u2192 ${rr.to.value}: ${wN(rr.reached,rr.from.players,or,rr.reached>rr.to.players?`${mr} or a later one`:mr)}`
+                   return `${If} \u2192 ${ff.to.value}: ${SX(ff.reached,ff.from.players,If,ff.reached>ff.to.players?`${bf} or a later one`:bf)}`
```

#### 924. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11721` → after: `L11716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11716) · [Before (L11721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11721)

```diff
-                   return `Players who didn't reach a ${rr} may still be playing other parts: say they "didn't reach" it, never that they quit, left or stopped.`
+                   return `Players who didn't reach a ${ff} may still be playing other parts: say they "didn't reach" it, never that they quit, left or stopped.`
```

#### 925. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11725` → after: `L11720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11720) · [Before (L11725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11725)

```diff
-                   return null !== rr && rr === Wr ? [`Most players not reaching the next ${or}, and the lowest share: ${mr(rr)}.`] : [...null === rr ? [] : [`Most players not reaching the next ${or}: ${mr(rr)}.`], ...null === Wr ? [] : [`Lowest share reaching the next ${or}: ${mr … [truncated]
+                   return null !== ff && ff === tf ? [`Most players not reaching the next ${If}, and the lowest share: ${bf(ff)}.`] : [...null === ff ? [] : [`Most players not reaching the next ${If}: ${bf(ff)}.`], ...null === tf ? [] : [`Lowest share reaching the next ${If}: ${bf … [truncated]
```

#### 926. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11754` → after: `L11749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11749) · [Before (L11754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11754)

```diff
-                       return null === rr ? [Un, Un, Un] : [`${RV(rr.median)}${Wr}`, RV(rr.p25), RV(rr.p75)]
+                       return null === ff ? [ws, ws, ws] : [`${aL(ff.median)}${tf}`, aL(ff.p25), aL(ff.p75)]
```

#### 927. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11760` → after: `L11755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11755) · [Before (L11760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11760)

```diff
-                       return Vr(or, ` at ${xr}${or.playerCount<Sn?" (few players)":""}`)
+                       return Lf(If, ` at ${ef}${If.playerCount<us?" (few players)":""}`)
```

#### 928. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11776` → after: `L11771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11771) · [Before (L11776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11776)

```diff
-                           early: Nr,
+                           early: of,
```

#### 929. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11782` → after: `L11777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11777) · [Before (L11782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11782)

```diff
-                             xr = mr.length > 0 ? mr : or;
+                             ef = bf.length > 0 ? bf : If;
```

#### 930. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11784` → after: `L11779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11779) · [Before (L11784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11784)

```diff
-                             early: null !== (Wr = xr[0]) && void 0 !== Wr ? Wr : null,
+                             early: null !== (tf = ef[0]) && void 0 !== tf ? tf : null,
```

#### 931. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11788` → after: `L11783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11783) · [Before (L11788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11788)

```diff
-                       return [bn(xr), Rr, bn(gr), `${Kn(nr.playerCount)}${nr.playerCount<Sn?" (few players)":""}`, Kn(nr.count), RV(nr.sum), ...Vr(nr), RV(nr.max), ...Vr(Er), ...Zr(Br, Nr), ...Zr(Br, Ur)]
+                       return [ms(ef), af, ms(df), `${Os(Df.playerCount)}${Df.playerCount<us?" (few players)":""}`, Os(Df.count), aL(Df.sum), ...Lf(Df), aL(Df.max), ...Lf(uf), ...nf(Xf, of), ...nf(Xf, Cf)]
```

#### 932. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11792` → after: `L11787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11787) · [Before (L11792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11792)

```diff
-                     Rr.push("", 1 === rr ? "1 event fewer players sent a number for isn't listed." : `${rr} events fewer players sent a number for aren't listed.`)
+                     af.push("", 1 === ff ? "1 event fewer players sent a number for isn't listed." : `${ff} events fewer players sent a number for aren't listed.`)
```

#### 933. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11798` → after: `L11793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11793) · [Before (L11798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11798)

```diff
-                   return `${rr.from} \u2192 ${rr.to}`
+                   return `${ff.from} \u2192 ${ff.to}`
```

#### 934. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11802` → after: `L11797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11797) · [Before (L11802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11802)

```diff
-                   return rr.isOrLater ? `${rr.to} or a later one` : rr.to
+                   return ff.isOrLater ? `${ff.to} or a later one` : ff.to
```

#### 935. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11811` → after: `L11806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11806) · [Before (L11811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11811)

```diff
-                   return `Players who got both took a median ${Ln(Wr)} min from ${rr.from} to ${rr.to}.`
+                   return `Players who got both took a median ${ks(tf)} min from ${ff.from} to ${ff.to}.`
```

#### 936. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11823` → after: `L11818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11818) · [Before (L11823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11823)

```diff
-                     gr = ["### Event flow: steps between events", "", `${"saved"===mr.source?"The creator's event flow":"An event flow built for this report from the game's busiest events, joined in the order most players got them"}, over players who first got its starting events … [truncated]
+                     df = ["### Event flow: steps between events", "", `${"saved"===bf.source?"The creator's event flow":"An event flow built for this report from the game's busiest events, joined in the order most players got them"}, over players who first got its starting events … [truncated]
```

#### 937. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11827` → after: `L11822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11822) · [Before (L11827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11827)

```diff
-                           mr = [`- ${eN(rr)}: ${Kn(Math.min(rr.players,rr.fromPlayers))} of ${Kn(rr.fromPlayers)} players${Wr} (${or}%) got ${rr.to} after it.`, rr.nextStepCount > 1 ? `It is one of ${rr.nextStepCount} ways on from ${rr.from}, so the other ${Kn(rr.lost)} aren't lo … [truncated]
+                           bf = [`- ${vX(ff)}: ${Os(Math.min(ff.players,ff.fromPlayers))} of ${Os(ff.fromPlayers)} players${tf} (${If}%) got ${ff.to} after it.`, ff.nextStepCount > 1 ? `It is one of ${ff.nextStepCount} ways on from ${ff.from}, so the other ${Os(ff.lost)} aren't lo … [truncated]
```

#### 938. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11830-L11831` → after: `L11825-L11826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11825-L11826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11825-L11826) · [Before (L11830-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11830-L11831)

```diff
-                       const or = [`- ${eN(rr)}: ${vN(rr,Wr)}.`];
-                       null !== rr.later && or.push(rr.isSkipped ? `More of them reached ${rr.later.to} (${Kn(rr.later.players)}) than ${rr.to} itself (${Kn(rr.toPlayers)}), so ${rr.to} isn't always logged: players who skip it aren't lost there.` : `${Kn(rr.later.players)} of the  … [truncated]
+                       const If = [`- ${vX(ff)}: ${GX(ff,tf)}.`];
+                       null !== ff.later && If.push(ff.isSkipped ? `More of them reached ${ff.later.to} (${Os(ff.later.players)}) than ${ff.to} itself (${Os(ff.toPlayers)}), so ${ff.to} isn't always logged: players who skip it aren't lost there.` : `${Os(ff.later.players)} of the  … [truncated]
```

#### 939. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11833` → after: `L11828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11828) · [Before (L11833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11833)

```diff
-                       return null !== rr.start && rr.start.name !== rr.from && null !== mr && or.push(`Of the ${Kn(rr.start.players)} who started at ${rr.start.name}, ${Qn(100*Math.min(1,rr.players/rr.start.players))} reached ${IN(rr)}; ${mr}.`), null !== rr.medianDeltaMs && or.p … [truncated]
+                       return null !== ff.start && ff.start.name !== ff.from && null !== bf && If.push(`Of the ${Os(ff.start.players)} who started at ${ff.start.name}, ${Ks(100*Math.min(1,ff.players/ff.start.players))} reached ${NX(ff)}; ${bf}.`), null !== ff.medianDeltaMs && If.p … [truncated]
```

#### 940. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11835` → after: `L11830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11830) · [Before (L11835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11835)

```diff
-                   return Zr.length > Rr.length && gr.push(`- ${Zr.length-Rr.length} steps that keep more of their players aren't listed.`), null === xr && null === Vr || gr.push(""), gr.push(...GN(xr, Vr, "step", (rr => `${eN(rr)}; ${vN(rr)}`))), gr
+                   return nf.length > af.length && df.push(`- ${nf.length-af.length} steps that keep more of their players aren't listed.`), null === ef && null === Lf || df.push(""), df.push(...mX(ef, Lf, "step", (ff => `${vX(ff)}; ${GX(ff)}`))), df
```

#### 941. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11842` → after: `L11837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11837) · [Before (L11842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11842)

```diff
-                       const mr = (null !== (or = rr.categories) && void 0 !== or ? or : []).filter((rr => {
+                       const bf = (null !== (If = ff.categories) && void 0 !== If ? If : []).filter((ff => {
```

#### 942. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11848` → after: `L11843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11843) · [Before (L11848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11848)

```diff
-                         xr = 0 === mr.length ? "" : 1 === mr.length ? ` (${mr[0].name} only)` : ` (${mr.map((rr=>{let{name:Wr,players:or}=rr;return null===or?Wr:`
+                         ef = 0 === bf.length ? "" : 1 === bf.length ? ` (${bf[0].name} only)` : ` (${bf.map((ff=>{let{name:tf,players:If}=ff;return null===If?tf:`
```

#### 943. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11856` → after: `L11851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11851) · [Before (L11856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11856)

```diff
-                       return `${rr.name}${null===rr.players?"":` ${Kn(rr.players)}${0===Wr?" players":""}`}${xr}`
+                       return `${ff.name}${null===ff.players?"":` ${Os(ff.players)}${0===tf?" players":""}`}${ef}`
```

#### 944. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11859` → after: `L11854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11854) · [Before (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11859)

```diff
-                   return `${Wr.join(" > ")}${or>0?` > ${or} more`:""}`
+                   return `${tf.join(" > ")}${If>0?` > ${If} more`:""}`
```

#### 945. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11864` → after: `L11859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11859) · [Before (L11864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11864)

```diff
-                   const or = (null !== (Wr = rr.categories) && void 0 !== Wr ? Wr : [rr]).map((rr => {
+                   const If = (null !== (tf = ff.categories) && void 0 !== tf ? tf : [ff]).map((ff => {
```

#### 946. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11872` → after: `L11867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11867) · [Before (L11872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11872)

```diff
-                   return `${rr.name} (${mr===xr?mr:`${mr} to ${xr}`} min)`
+                   return `${ff.name} (${bf===ef?bf:`${bf} to ${ef}`} min)`
```

#### 947. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11878` → after: `L11873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11873) · [Before (L11878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11878)

```diff
-                   const or = `Sessions per player: each player played ${Kn(rr,2)} times on average in the last ${Wr} days, their first time included`,
+                   const If = `Sessions per player: each player played ${Os(ff,2)} times on average in the last ${tf} days, their first time included`,
```

#### 948. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11880-L11881` → after: `L11875-L11876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11875-L11876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11875-L11876) · [Before (L11880-L11881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11880-L11881)

```diff
-                   if (mr < .05) return `${or}, so almost nobody came back.`;
-                   const xr = `${Kn(mr,2)} ${"1"===Kn(mr,2)?"play":"plays"} back per player`,
+                   if (bf < .05) return `${If}, so almost nobody came back.`;
+                   const ef = `${Os(bf,2)} ${"1"===Os(bf,2)?"play":"plays"} back per player`,
```

#### 949. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11883` → after: `L11878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11878) · [Before (L11883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11883)

```diff
-                   return Vr < 10 ? `${or}: ${xr}, so under ${Vr} in 10 players came back, fewer still if some came back more than once.` : `${or}: ${xr} on average, as some came back many times and others never.`
+                   return Lf < 10 ? `${If}: ${ef}, so under ${Lf} in 10 players came back, fewer still if some came back more than once.` : `${If}: ${ef} on average, as some came back many times and others never.`
```

#### 950. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11890-L11892` → after: `L11885-L11887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11885-L11887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11885-L11887) · [Before (L11890-L11892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11890-L11892)

```diff
-                   const Vr = (0, xW.O)(xr.rankingWindow),
-                     Zr = (0, xW.O)(xr.previousRankingWindow),
-                     dr = null !== (Wr = null === (or = rr.baseline) || void 0 === or ? void 0 : or.rankingWindow) && void 0 !== Wr ? Wr : null,
+                   const Lf = (0, nt.H)(ef.rankingWindow),
+                     nf = (0, nt.H)(ef.previousRankingWindow),
+                     Ef = null !== (tf = null === (If = ff.baseline) || void 0 === If ? void 0 : If.rankingWindow) && void 0 !== tf ? tf : null,
```

#### 951. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11900-L11901` → after: `L11895-L11896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11895-L11896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11895-L11896) · [Before (L11900-L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11900-L11901)

```diff
-                     Xr = [`### Last ${Rr} days`, "", YN(Vr.sessionsPerPlayer, Rr), "", tn(["Metric", `Last ${Rr} days`, `${Rr} days before`, "Change on the days before", "Median custom game", "Against the median"], gr)],
-                     nr = (null !== (mr = rr.game.ranks) && void 0 !== mr ? mr : []).map((rr => {
+                     sf = [`### Last ${af} days`, "", gX(Lf.sessionsPerPlayer, af), "", vs(["Metric", `Last ${af} days`, `${af} days before`, "Change on the days before", "Median custom game", "Against the median"], df)],
+                     Df = (null !== (bf = ff.game.ranks) && void 0 !== bf ? bf : []).map((ff => {
```

#### 952. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11906` → after: `L11901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11901) · [Before (L11906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11906)

```diff
-                       return `${null===or?"unranked":`#${or}`} among ${function(rr){return"bloxd"===rr?"all games":"playerSchematic"===rr?"custom games":`${rr} games`}(Wr)}`
+                       return `${null===If?"unranked":`#${If}`} among ${function(ff){return"bloxd"===ff?"all games":"playerSchematic"===ff?"custom games":`${ff} games`}(tf)}`
```

#### 953. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11908` → after: `L11903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11903) · [Before (L11908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11908)

```diff
-                   return nr.length > 0 && Xr.push("", `Rank on the Bloxd homepage, scored over the last ${Rr} days: ${nr.join(", ")}.`), Xr
+                   return Df.length > 0 && sf.push("", `Rank on the Bloxd homepage, scored over the last ${af} days: ${Df.join(", ")}.`), sf
```

#### 954. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11917` → after: `L11912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11912) · [Before (L11917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11917)

```diff
-                     const Wr = (0, xW.c)(rr.ccu.ccu.data.length, rr.ccu);
+                     const tf = (0, nt.d)(ff.ccu.ccu.data.length, ff.ccu);
```

#### 955. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11922` → after: `L11917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11917) · [Before (L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11922)

```diff
-                         Vr = null !== (mr = dr.get(xr)) && void 0 !== mr ? mr : [];
+                         Lf = null !== (bf = Ef.get(ef)) && void 0 !== bf ? bf : [];
```

#### 956. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11926-L11927` → after: `L11921-L11922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11921-L11922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11921-L11922) · [Before (L11926-L11927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11926-L11927)

```diff
-                   const Rr = new Map((null === Zr ? [] : (0, xW.Z)(Zr)).map((rr => [cn(rr.dateMs), rr]))),
-                     gr = null !== (or = null === Zr || void 0 === Zr ? void 0 : Zr.endDay) && void 0 !== or ? or : [...dr.keys()].sort().pop();
+                   const af = new Map((null === nf ? [] : (0, nt.T)(nf)).map((ff => [ys(ff.dateMs), ff]))),
+                     df = null !== (If = null === nf || void 0 === nf ? void 0 : nf.endDay) && void 0 !== If ? If : [...Ef.keys()].sort().pop();
```

#### 957. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11929` → after: `L11924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11924) · [Before (L11929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11929)

```diff
-                   const Xr = Date.parse(`${gr}T00:00:00Z`),
+                   const sf = Date.parse(`${df}T00:00:00Z`),
```

#### 958. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11935` → after: `L11930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11930) · [Before (L11935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11935)

```diff
-                       nr.set(mr, [...null !== (or = nr.get(mr)) && void 0 !== or ? or : [], Wr])
+                       Df.set(bf, [...null !== (If = Df.get(bf)) && void 0 !== If ? If : [], tf])
```

#### 959. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11946` → after: `L11941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11941) · [Before (L11946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11946)

```diff
-                         gr = null !== (mr = dr.get(Vr)) && void 0 !== mr ? mr : [],
+                         df = null !== (bf = Ef.get(Lf)) && void 0 !== bf ? bf : [],
```

#### 960. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11952` → after: `L11947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11947) · [Before (L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11952)

```diff
-                       }), [Vr, Kn(null === Zr || void 0 === Zr ? void 0 : Zr.plays), Kn(null === Zr || void 0 === Zr ? void 0 : Zr.uniquePlayers), Ln(null === Zr || void 0 === Zr ? void 0 : Zr.avgSessionMs), Kn(null === Zr || void 0 === Zr ? void 0 : Zr.sessionsPerPlayer, 2), Kn( … [truncated]
+                       }), [Lf, Os(null === nf || void 0 === nf ? void 0 : nf.plays), Os(null === nf || void 0 === nf ? void 0 : nf.uniquePlayers), ks(null === nf || void 0 === nf ? void 0 : nf.avgSessionMs), Os(null === nf || void 0 === nf ? void 0 : nf.sessionsPerPlayer, 2), Os( … [truncated]
```

#### 961. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11954-L11955` → after: `L11949-L11950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11949-L11950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11949-L11950) · [Before (L11954-L11955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11954-L11955)

```diff
-                     Nr = null !== (mr = null === Zr || void 0 === Zr ? void 0 : Zr.sessionsPerPlayerWindowDays) && void 0 !== mr ? mr : Bn,
-                     Ur = Kn((null !== (xr = null === (Vr = rr.ccu) || void 0 === Vr ? void 0 : Vr.bucketMinutes) && void 0 !== xr ? xr : 120) / 60, 1),
+                     of = null !== (bf = null === nf || void 0 === nf ? void 0 : nf.sessionsPerPlayerWindowDays) && void 0 !== bf ? bf : os,
+                     Cf = Os((null !== (ef = null === (Lf = ff.ccu) || void 0 === Lf ? void 0 : Lf.bucketMinutes) && void 0 !== ef ? ef : 120) / 60, 1),
```

#### 962. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11957` → after: `L11952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11952) · [Before (L11957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11957)

```diff
-                   return [`### Day by day (last ${Wr.days} days, UTC)`, "", `CCU is concurrent players: the average over the day, and the busiest ${Ur}-hour stretch. Sessions per player is over the ${Nr} days ending that day.`, "", tn(["Date", "Plays", "Players", "Avg session (mi … [truncated]
+                   return [`### Day by day (last ${tf.days} days, UTC)`, "", `CCU is concurrent players: the average over the day, and the busiest ${Cf}-hour stretch. Sessions per player is over the ${of} days ending that day.`, "", vs(["Date", "Plays", "Players", "Avg session (mi … [truncated]
```

#### 963. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11962-L11964` → after: `L11957-L11959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11957-L11959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11957-L11959) · [Before (L11962-L11964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11962-L11964)

```diff
-                     mr = rr.reduce(((rr, Wr) => Wr.average > rr.average ? Wr : rr)),
-                     xr = `Players at once (CCU) on the last day listed, ${or.day}: ${Kn(or.average,1)} on average, ${Kn(or.peak,1)} at the busiest.`;
-                   return mr === or ? `${xr} That is the busiest day of the last ${hn(Wr)} too.` : `${xr} The busiest day of the last ${hn(Wr)} was ${mr.day}, at ${Kn(mr.average,1)} on average: that is a past day, not now.`
+                     bf = ff.reduce(((ff, tf) => tf.average > ff.average ? tf : ff)),
+                     ef = `Players at once (CCU) on the last day listed, ${If.day}: ${Os(If.average,1)} on average, ${Os(If.peak,1)} at the busiest.`;
+                   return bf === If ? `${ef} That is the busiest day of the last ${Ps(tf)} too.` : `${ef} The busiest day of the last ${Ps(tf)} was ${bf.day}, at ${Os(bf.average,1)} on average: that is a past day, not now.`
```

#### 964. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11972-L11973` → after: `L11967-L11968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11967-L11968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11967-L11968) · [Before (L11972-L11973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11972-L11973)

```diff
-                   const mr = new Map((0, xW.Z)(Wr).map((rr => [cn(rr.dateMs), rr.plays]))),
-                     xr = Date.parse(`${Wr.endDay}T00:00:00Z`),
+                   const bf = new Map((0, nt.T)(tf).map((ff => [ys(ff.dateMs), ff.plays]))),
+                     ef = Date.parse(`${tf.endDay}T00:00:00Z`),
```

#### 965. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L11975` → after: `L11970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R11970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L11970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L11970) · [Before (L11975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L11975)

```diff
-                     Zr = Date.parse(`${Vr}T00:00:00Z`),
+                     nf = Date.parse(`${Lf}T00:00:00Z`),
```

#### 966. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12012` → after: `L12007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12007) · [Before (L12012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12012)

```diff
-                   if (null === mr) return `The game was updated on ${Wr}, too recently to see what it changed.`;
+                   if (null === bf) return `The game was updated on ${tf}, too recently to see what it changed.`;
```

#### 967. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12019` → after: `L12014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12014) · [Before (L12019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12019)

```diff
-                   return `The game was updated on ${Wr}. Leaving out the update day, plays per day averaged ${Kn(or.average)} over the ${hn(or.days)} before it and ${Kn(mr.average)} over the ${hn(mr.days)} after it (${xr}): plays were ${Vr}. The first table's change compares whol … [truncated]
+                   return `The game was updated on ${tf}. Leaving out the update day, plays per day averaged ${Os(If.average)} over the ${Ps(If.days)} before it and ${Os(bf.average)} over the ${Ps(bf.days)} after it (${ef}): plays were ${Lf}. The first table's change compares whol … [truncated]
```

#### 968. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12024-L12025` → after: `L12019-L12020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12019-L12020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12019-L12020) · [Before (L12024-L12025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12024-L12025)

```diff
-                   const Vr = null !== (Wr = null === (or = rr.stats) || void 0 === or ? void 0 : or.sessionDurationHistogram) && void 0 !== Wr ? Wr : null,
-                     Zr = null === Vr ? null : (0, xW.W)(Vr.sessionCounts, Vr.maxBucketMinute);
+                   const Lf = null !== (tf = null === (If = ff.stats) || void 0 === If ? void 0 : If.sessionDurationHistogram) && void 0 !== tf ? tf : null,
+                     nf = null === Lf ? null : (0, nt.S)(Lf.sessionCounts, Lf.maxBucketMinute);
```

#### 969. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12029` → after: `L12024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12024) · [Before (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12029)

```diff
-                     baselineCurve: null !== (mr = null === (xr = rr.baseline) || void 0 === xr ? void 0 : xr.dropoffCurve) && void 0 !== mr ? mr : null
+                     baselineCurve: null !== (bf = null === (ef = ff.baseline) || void 0 === ef ? void 0 : ef.dropoffCurve) && void 0 !== bf ? bf : null
```

#### 970. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12034` → after: `L12029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12029) · [Before (L12034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12034)

```diff
-                   return 1 === rr ? "in the first minute (0 to 1 min)" : `between ${rr-1} and ${rr} minutes in`
+                   return 1 === ff ? "in the first minute (0 to 1 min)" : `between ${ff-1} and ${ff} minutes in`
```

#### 971. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12044` → after: `L12039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12039) · [Before (L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12044)

```diff
-                   } = nr, Br = (0, xW.h)(Sr), Nr = null === Er ? null : po(Er), Ur = TN.filter((rr => rr <= Sr.maxBucketMinute)).map((rr => {
+                   } = Df, Xf = (0, nt.h)(zf), of = null === uf ? null : rI(uf), Cf = qX.filter((ff => ff <= zf.maxBucketMinute)).map((ff => {
```

#### 972. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12048-L12049` → after: `L12043-L12044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12043-L12044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12043-L12044) · [Before (L12048-L12049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12048-L12049)

```diff
-                     return [`${rr} min`, Qn(mr), Qn(void 0 === mr ? null : 100 - mr), Qn(xr), fn(mr, xr)]
-                   })), zr = (null !== (or = null === (mr = Sr.points[Sr.maxBucketMinute]) || void 0 === mr ? void 0 : mr.percent) && void 0 !== or ? or : 0) > 50, Dr = `${Br.medianMinute}${zr?"+":""} min`, pr = null !== (xr = null === Nr || void 0 === Nr ? void 0 : Nr.medianMinut … [truncated]
+                     return [`${ff} min`, Ks(bf), Ks(void 0 === bf ? null : 100 - bf), Ks(ef), As(bf, ef)]
+                   })), wf = (null !== (If = null === (bf = zf.points[zf.maxBucketMinute]) || void 0 === bf ? void 0 : bf.percent) && void 0 !== If ? If : 0) > 50, Uf = `${Xf.medianMinute}${wf?"+":""} min`, Jf = null !== (ef = null === of || void 0 === of ? void 0 : of.medianMinut … [truncated]
```

#### 973. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12051` → after: `L12046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12046) · [Before (L12051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12051)

```diff
-                   null !== Wr && void 0 !== Wr && Wr.mostEnded && Lr.push(`- The minute that loses the most sessions: ${VU(Wr.mostEnded)}.`), null !== Wr && void 0 !== Wr && Wr.mostAboveMedian && Wr.mostAboveMedian.minute !== (null === (Vr = Wr.mostEnded) || void 0 === Vr ? void  … [truncated]
+                   null !== tf && void 0 !== tf && tf.mostEnded && Tf.push(`- The minute that loses the most sessions: ${Eo(tf.mostEnded)}.`), null !== tf && void 0 !== tf && tf.mostAboveMedian && tf.mostAboveMedian.minute !== (null === (Lf = tf.mostEnded) || void 0 === Lf ? void  … [truncated]
```

#### 974. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12068` → after: `L12063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12063) · [Before (L12068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12068)

```diff
-                         return `${Wr} (${Ln(or)} min)`
+                         return `${tf} (${ks(If)} min)`
```

#### 975. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12070` → after: `L12065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12065) · [Before (L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12070)

```diff
-                     if (0 === Vr.length) return `- No custom event happens in the first ${Wr} minutes of a game on average: the earliest is ${Zr(xr[0])}. So the events can't say why sessions end before then.`;
+                     if (0 === Lf.length) return `- No custom event happens in the first ${tf} minutes of a game on average: the earliest is ${nf(ef[0])}. So the events can't say why sessions end before then.`;
```

#### 976. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12072` → after: `L12067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12067) · [Before (L12072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12072)

```diff
-                       Rr = Vr.length > dU ? ` and ${Vr.length-dU} more` : "",
+                       af = Lf.length > co ? ` and ${Lf.length-co} more` : "",
```

#### 977. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12079-L12081` → after: `L12074-L12076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12074-L12076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12074-L12076) · [Before (L12079-L12081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12079-L12081)

```diff
-                       Sr = nr ? ` None comes within ${or} min, so no custom event is why sessions end in the minute losing the most.` : "";
-                     return `- Custom events in the first ${Wr} minutes of a game on average: ${dr.join(", ")}${Rr}.${Sr||gr}`
-                   }(rr, Math.max(ZU, null !== (Zr = null === Wr || void 0 === Wr || null === (dr = Wr.mostEnded) || void 0 === dr ? void 0 : dr.minute) && void 0 !== Zr ? Zr : 0), null !== (Rr = null === Wr || void 0 === Wr || null === (gr = Wr.mostEnded) || void 0 === gr ? void  … [truncated]
+                       zf = Df ? ` None comes within ${If} min, so no custom event is why sessions end in the minute losing the most.` : "";
+                     return `- Custom events in the first ${tf} minutes of a game on average: ${Ef.join(", ")}${af}.${zf||df}`
+                   }(ff, Math.max(ao, null !== (nf = null === tf || void 0 === tf || null === (Ef = tf.mostEnded) || void 0 === Ef ? void 0 : Ef.minute) && void 0 !== nf ? nf : 0), null !== (af = null === tf || void 0 === tf || null === (df = tf.mostEnded) || void 0 === df ? void  … [truncated]
```

#### 978. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12087` → after: `L12082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12082) · [Before (L12087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12087)

```diff
-                       return (null !== (or = Wr.players) && void 0 !== or ? or : -1) - (null !== (mr = rr.players) && void 0 !== mr ? mr : -1) || rr.timeMs - Wr.timeMs
+                       return (null !== (If = tf.players) && void 0 !== If ? If : -1) - (null !== (bf = ff.players) && void 0 !== bf ? bf : -1) || ff.timeMs - tf.timeMs
```

#### 979. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12096` → after: `L12091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12091) · [Before (L12096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12096)

```diff
-                       xr = 1 === Wr.minute ? "the first minute" : `the first ${Wr.minute} minutes`;
+                       ef = 1 === tf.minute ? "the first minute" : `the first ${tf.minute} minutes`;
```

#### 980. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12098` → after: `L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12093) · [Before (L12098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12098)

```diff
-                       return `- What kills players in ${xr} on average, the most first${mr.some((rr=>{let{categories:Wr}=rr;return(null!==Wr&&void 0!==Wr?Wr:[]).length>1}))?" (maps added up)":""}: ${HN(mr)}.`
+                       return `- What kills players in ${ef} on average, the most first${bf.some((ff=>{let{categories:tf}=ff;return(null!==tf&&void 0!==tf?tf:[]).length>1}))?" (maps added up)":""}: ${MX(bf)}.`
```

#### 981. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12100-L12102` → after: `L12095-L12097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12095-L12097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12095-L12097) · [Before (L12100-L12102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12100-L12102)

```diff
-                     const Vr = or.reduce(((rr, Wr) => Wr.timeMs < rr.timeMs ? Wr : rr));
-                     return `- No death comes in ${xr} on average: the earliest, ${uN(Vr)}, comes later, so dying or waiting to respawn isn't why sessions end then.`
-                   }(rr, null !== (Xr = null === Wr || void 0 === Wr ? void 0 : Wr.mostEnded) && void 0 !== Xr ? Xr : null);
+                     const Lf = If.reduce(((ff, tf) => tf.timeMs < ff.timeMs ? tf : ff));
+                     return `- No death comes in ${ef} on average: the earliest, ${WX(Lf)}, comes later, so dying or waiting to respawn isn't why sessions end then.`
+                   }(ff, null !== (sf = null === tf || void 0 === tf ? void 0 : tf.mostEnded) && void 0 !== sf ? sf : null);
```

#### 982. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12108-L12109` → after: `L12103-L12104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12103-L12104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12103-L12104) · [Before (L12108-L12109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12108-L12109)

```diff
-                     or = null === Wr.medianEndedPercent || null === Wr.medianStillPercent ? "" : ` (median custom game: ${Qn(Wr.medianEndedPercent)} end, ${Qn(Wr.medianStillPercent)} keep playing)`;
-                   return `${Qn(Wr.endedPercent)} of all sessions end in that minute and ${Qn(Wr.stillPercent)} keep playing${or}`
+                     If = null === tf.medianEndedPercent || null === tf.medianStillPercent ? "" : ` (median custom game: ${Ks(tf.medianEndedPercent)} end, ${Ks(tf.medianStillPercent)} keep playing)`;
+                   return `${Ks(tf.endedPercent)} of all sessions end in that minute and ${Ks(tf.stillPercent)} keep playing${If}`
```

#### 983. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12122` → after: `L12117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12117) · [Before (L12122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12122)

```diff
-                   return `${WU(rr.minute)}, when ${mU(rr)}${Wr===Un?"":`: this game is ${Wr}${or}`}`
+                   return `${bo(ff.minute)}, when ${Lo(ff)}${tf===ws?"":`: this game is ${tf}${If}`}`
```

#### 984. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12154` → after: `L12149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12149) · [Before (L12154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12154)

```diff
-                       return or === Wr || or.startsWith(`${Wr}: `)
+                       return If === tf || If.startsWith(`${tf}: `)
```

#### 985. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12171` → after: `L12166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12166) · [Before (L12171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12171)

```diff
-                         names: `${Wr.step.from} ${Wr.step.to}`,
+                         names: `${tf.step.from} ${tf.step.to}`,
```

#### 986. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12183` → after: `L12178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12178) · [Before (L12183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12183)

```diff
-                         names: `${mr.eventType} ${xr.from}`,
+                         names: `${bf.eventType} ${ef.from}`,
```

#### 987. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12207-L12208` → after: `L12202-L12203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12202-L12203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12202-L12203) · [Before (L12207-L12208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12207-L12208)

```diff
-                       Rr = (null !== (Wr = null === (or = rr.flow) || void 0 === or ? void 0 : or.edges) && void 0 !== Wr ? Wr : []).flatMap((rr => [rr.from, rr.to].map(Rn))),
-                       gr = RN(null !== (mr = null === (xr = rr.playerTotals) || void 0 === xr ? void 0 : xr.playerTotals) && void 0 !== mr ? mr : {}, RU).filter((rr => !Rr.some((Wr => Wr === rr.eventType || Wr.startsWith(`${rr.eventType}: `))))).slice(0, NU),
+                       af = (null !== (tf = null === (If = ff.flow) || void 0 === If ? void 0 : If.edges) && void 0 !== tf ? tf : []).flatMap((ff => [ff.from, ff.to].map(cs))),
+                       df = cX(null !== (bf = null === (ef = ff.playerTotals) || void 0 === ef ? void 0 : ef.playerTotals) && void 0 !== bf ? bf : {}, so).filter((ff => !af.some((tf => tf === ff.eventType || tf.startsWith(`${ff.eventType}: `))))).slice(0, wo),
```

#### 988. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12213-L12214` → after: `L12208-L12209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12208-L12209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12208-L12209) · [Before (L12213-L12214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12213-L12214)

```diff
-                             const Zr = null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr[mr]) && void 0 !== xr ? xr : null,
-                               dr = null !== (Vr = null === Wr || void 0 === Wr ? void 0 : Wr[mr + 1]) && void 0 !== Vr ? Vr : null;
+                             const nf = null !== (ef = null === tf || void 0 === tf ? void 0 : tf[bf]) && void 0 !== ef ? ef : null,
+                               Ef = null !== (Lf = null === tf || void 0 === tf ? void 0 : tf[bf + 1]) && void 0 !== Lf ? Lf : null;
```

#### 989. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12227` → after: `L12222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12222) · [Before (L12227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12227)

```diff
-                           mostAboveMedian: null !== xr && mr(xr) >= XN ? xr : null
+                           mostAboveMedian: null !== ef && bf(ef) >= DX ? ef : null
```

#### 990. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12229` → after: `L12224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12224) · [Before (L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12229)

```diff
-                       }(Xr.curve.points.map((rr => rr.percent)), null !== (Vr = null === (Zr = Xr.baselineCurve) || void 0 === Zr ? void 0 : Zr.survivalPercents.map((rr => rr.p50))) && void 0 !== Vr ? Vr : null),
+                       }(sf.curve.points.map((ff => ff.percent)), null !== (Lf = null === (nf = sf.baselineCurve) || void 0 === nf ? void 0 : nf.survivalPercents.map((ff => ff.p50))) && void 0 !== Lf ? Lf : null),
```

#### 991. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12232-L12233` → after: `L12227-L12228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12227-L12228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12227-L12228) · [Before (L12232-L12233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12232-L12233)

```diff
-                         current: (0, xW.O)(Sr.rankingWindow).avgDailyPlays,
-                         previous: (0, xW.O)(Sr.previousRankingWindow).avgDailyPlays
+                         current: (0, nt.H)(zf.rankingWindow).avgDailyPlays,
+                         previous: (0, nt.H)(zf.previousRankingWindow).avgDailyPlays
```

#### 992. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12251` → after: `L12246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12246) · [Before (L12251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12251)

```diff
-                   return ` Those who didn't reach ${rr.to} got to ${rr.from}: change ${function(rr){return`what players face once they reach "${rr.from.replace(/"/g,"'")}"`}(rr)}, not ${rr.to} itself.`
+                   return ` Those who didn't reach ${ff.to} got to ${ff.from}: change ${function(ff){return`what players face once they reach "${ff.from.replace(/"/g,"'")}"`}(ff)}, not ${ff.to} itself.`
```

#### 993. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12254-L12255` → after: `L12249-L12250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12249-L12250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12249-L12250) · [Before (L12254-L12255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12254-L12255)

```diff
-                 function pU(rr, Wr) {
-                   switch (rr.kind) {
+                 function To(ff, tf) {
+                   switch (ff.kind) {
```

#### 994. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12258-L12261` → after: `L12253-L12256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12253-L12256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12253-L12256) · [Before (L12258-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12258-L12261)

```diff
-                         step: Wr,
-                         mostLost: or
-                       } = rr, mr = null === Wr.start ? null : ON(Wr.players, Wr.fromPlayers, Wr.start.players), xr = null !== Wr.start && Wr.start.name !== Wr.from && null !== mr ? ` Only ${Qn(100*Math.min(1,Wr.players/Wr.start.players))} of the ${Kn(Wr.start.players)} players at … [truncated]
-                       return `The biggest problem in the event flow (players who started it in the past week) is ${eN(Wr)}: ${vN(Wr)}.${DU(SU(Wr))}${xr}${Vr}`
+                         step: tf,
+                         mostLost: If
+                       } = ff, bf = null === tf.start ? null : VX(tf.players, tf.fromPlayers, tf.start.players), ef = null !== tf.start && tf.start.name !== tf.from && null !== bf ? ` Only ${Ks(100*Math.min(1,tf.players/tf.start.players))} of the ${Os(tf.start.players)} players at … [truncated]
+                       return `The biggest problem in the event flow (players who started it in the past week) is ${vX(tf)}: ${GX(tf)}.${ro(Xo(tf))}${ef}${Lf}`
```

#### 995. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12265-L12269` → after: `L12260-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12260-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12260-L12264) · [Before (L12265-L12269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12265-L12269)

```diff
-                         progression: Wr,
-                         step: or,
-                         mostLost: mr
-                       } = rr, xr = null === mr ? "" : ` The step the most players didn't get past (in number) is ${cN(mr,Wr.eventType)}.`, Vr = Wr.values[0], Zr = ON(or.reached, or.from.players, Vr.players), dr = Vr.value === or.from.value || null === Zr ? "" : ` Of the ${Kn(Vr.p … [truncated]
-                       return `The biggest problem in ${Wr.eventType} (players since logging began) is ${cN(or,Wr.eventType)}.${DU(nU(or,Wr.eventType))}${dr}${xr}`
+                         progression: tf,
+                         step: If,
+                         mostLost: bf
+                       } = ff, ef = null === bf ? "" : ` The step the most players didn't get past (in number) is ${PX(bf,tf.eventType)}.`, Lf = tf.values[0], nf = VX(If.reached, If.from.players, Lf.players), Ef = Lf.value === If.from.value || null === nf ? "" : ` Of the ${Os(Lf.p … [truncated]
+                       return `The biggest problem in ${tf.eventType} (players since logging began) is ${PX(If,tf.eventType)}.${ro(uo(If,tf.eventType))}${Ef}${ef}`
```

#### 996. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12273-L12275` → after: `L12268-L12270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12268-L12270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12268-L12270) · [Before (L12273-L12275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12273-L12275)

```diff
-                         minute: or
-                       } = rr;
-                       return `More sessions end ${WU(or.minute)} than in a typical game, over the last ${hn(Wr)}: ${mU(or)}. These are shares of sessions, each time someone plays, not of players.`
+                         minute: If
+                       } = ff;
+                       return `More sessions end ${bo(If.minute)} than in a typical game, over the last ${Ps(tf)}: ${Lo(If)}. These are shares of sessions, each time someone plays, not of players.`
```

#### 997. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12278` → after: `L12273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12273) · [Before (L12278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12278)

```diff
-                       return `Plays per day fell to ${Kn(rr.current)} over the last ${Wr} days, from ${Kn(rr.previous)} over the ${Wr} days before (${Fn(rr.current,rr.previous)}).`
+                       return `Plays per day fell to ${Os(ff.current)} over the last ${tf} days, from ${Os(ff.previous)} over the ${tf} days before (${ls(ff.current,ff.previous)}).`
```

#### 998. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12282-L12288` → after: `L12277-L12283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12277-L12283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12277-L12283) · [Before (L12282-L12288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12282-L12288)

```diff
-                 function KU(rr, Wr) {
-                   const or = "flowStep" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind) ? {
-                     from: Wr.step.from,
-                     to: Wr.step.to
-                   } : "progressStep" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind) ? {
-                     from: Gn(Wr.progression.eventType, Wr.step.from.value),
-                     to: Gn(Wr.progression.eventType, Wr.step.to.value)
+                 function Oo(ff, tf) {
+                   const If = "flowStep" === (null === tf || void 0 === tf ? void 0 : tf.kind) ? {
+                     from: tf.step.from,
+                     to: tf.step.to
+                   } : "progressStep" === (null === tf || void 0 === tf ? void 0 : tf.kind) ? {
+                     from: hs(tf.progression.eventType, tf.step.from.value),
+                     to: hs(tf.progression.eventType, tf.step.to.value)
```

#### 999. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12290-L12291` → after: `L12285-L12286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12285-L12286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12285-L12286) · [Before (L12290-L12291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12290-L12291)

```diff
-                   if (null === or) return null;
-                   return CE(AN(rr, (rr => aE(rr) || or.from.includes(rr) || or.to.includes(rr))), or.from, or.to)
+                   if (null === If) return null;
+                   return Qz(YX(ff, (ff => Bz(ff) || If.from.includes(ff) || If.to.includes(ff))), If.from, If.to)
```

#### 1000. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12294-L12295` → after: `L12289-L12290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12289-L12290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12289-L12290) · [Before (L12294-L12295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12294-L12295)

```diff
-                 function LU(rr) {
-                   const Wr = rr => `${rr.name} (${Ln(rr.timeMs)} min)`,
+                 function ko(ff) {
+                   const tf = ff => `${ff.name} (${ks(ff.timeMs)} min)`,
```

#### 1001. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12297-L12304` → after: `L12292-L12299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12292-L12299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12292-L12299) · [Before (L12297-L12304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12297-L12304)

```diff
-                       window: or,
-                       atStep: mr,
-                       elsewhere: xr
-                     } = rr;
-                   if (null === or || mr.length + xr.length === 0) return " Studio can't tell what stops players at this step.";
-                   const Vr = [...mr, ...xr].sort(((rr, Wr) => {
-                       var or, mr;
-                       return (null !== (or = Wr.players) && void 0 !== or ? or : -1) - (null !== (mr = rr.players) && void 0 !== mr ? mr : -1)
+                       window: If,
+                       atStep: bf,
+                       elsewhere: ef
+                     } = ff;
+                   if (null === If || bf.length + ef.length === 0) return " Studio can't tell what stops players at this step.";
+                   const Lf = [...bf, ...ef].sort(((ff, tf) => {
+                       var If, bf;
+                       return (null !== (If = tf.players) && void 0 !== If ? If : -1) - (null !== (bf = ff.players) && void 0 !== bf ? bf : -1)
```

#### 1002. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12306-L12326` → after: `L12301-L12321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12301-L12321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12301-L12321) · [Before (L12306-L12326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12306-L12326)

```diff
-                     Zr = ` Deaths, most players first (since logging began${Vr.some((rr=>{let{categories:Wr}=rr;return(null!==Wr&&void 0!==Wr?Wr:[]).length>1}))?", maps added up":""}): ${HN(Vr)}.`,
-                     dr = `between ${Wr(or.from)} and ${Wr(or.to)} on average`,
-                     Rr = AE(rr);
-                   return null !== Rr ? `${Zr} The first, ${uN(Rr)}, comes ${dr}, so it is the one death that may stop players here.` : `${Zr} The first, ${uN(Vr[0])}, doesn't come ${dr}, so Studio can't tell what stops players here.`
-                 }
- 
-                 function lU(rr, Wr) {
-                   var or, mr;
-                   if (null === Wr.biggestProblem) return [];
-                   const xr = Wr.stepDeaths;
-                   return ["### Biggest problem Studio found", "", `${pU(Wr.biggestProblem,null!==(or=null===(mr=rr.stats)||void 0===mr?void 0:mr.rankingWindow.days)&&void 0!==or?or:Bn)}${null===xr?"":LU(xr)}`]
-                 }
- 
-                 function QU(rr, Wr) {
-                   const or = Wr.biggestProblem;
-                   if (null === or) return null;
- ... (5 more removed lines; see GitHub link above)
+                     nf = ` Deaths, most players first (since logging began${Lf.some((ff=>{let{categories:tf}=ff;return(null!==tf&&void 0!==tf?tf:[]).length>1}))?", maps added up":""}): ${MX(Lf)}.`,
+                     Ef = `between ${tf(If.from)} and ${tf(If.to)} on average`,
+                     af = Yz(ff);
+                   return null !== af ? `${nf} The first, ${WX(af)}, comes ${Ef}, so it is the one death that may stop players here.` : `${nf} The first, ${WX(Lf[0])}, doesn't come ${Ef}, so Studio can't tell what stops players here.`
+                 }
+ 
+                 function Ko(ff, tf) {
+                   var If, bf;
+                   if (null === tf.biggestProblem) return [];
+                   const ef = tf.stepDeaths;
+                   return ["### Biggest problem Studio found", "", `${To(tf.biggestProblem,null!==(If=null===(bf=ff.stats)||void 0===bf?void 0:bf.rankingWindow.days)&&void 0!==If?If:os)}${null===ef?"":ko(ef)}`]
+                 }
+ 
+                 function Bo(ff, tf) {
+                   const If = tf.biggestProblem;
+                   if (null === If) return null;
+ ... (5 more added lines; see GitHub link above)
```

#### 1003. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12328` → after: `L12323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12323) · [Before (L12328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12328)

```diff
-                   switch (or.kind) {
+                   switch (If.kind) {
```

#### 1004. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12331-L12340` → after: `L12326-L12335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12326-L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12326-L12335) · [Before (L12331-L12340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12331-L12340)

```diff
-                       const rr = function(rr, Wr, or) {
-                           let mr = [];
-                           var xr;
-                           if ("flowStep" === rr.kind ? mr = (null !== (xr = null === Wr || void 0 === Wr ? void 0 : Wr.steps) && void 0 !== xr ? xr : []).filter((Wr => Wr !== rr.step && Wr.isChain && Wr.fromPlayers >= or)).map((rr => rr.share)) : "progressStep" === rr.kind && (mr … [truncated]
-                           const Vr = mr.sort(((rr, Wr) => rr - Wr)),
-                             Zr = Math.floor(Vr.length / 2);
-                           return 100 * (Vr.length % 2 === 1 ? Vr[Zr] : (Vr[Zr - 1] + Vr[Zr]) / 2)
-                         }(or, Wr.flow, Sn),
-                         xr = `your game's other steps, where ${Qn(rr)} of players reach the next one`;
-                       if ("flowStep" === or.kind) {
+                       const ff = function(ff, tf, If) {
+                           let bf = [];
+                           var ef;
+                           if ("flowStep" === ff.kind ? bf = (null !== (ef = null === tf || void 0 === tf ? void 0 : tf.steps) && void 0 !== ef ? ef : []).filter((tf => tf !== ff.step && tf.isChain && tf.fromPlayers >= If)).map((ff => ff.share)) : "progressStep" === ff.kind && (bf … [truncated]
+                           const Lf = bf.sort(((ff, tf) => ff - tf)),
+                             nf = Math.floor(Lf.length / 2);
+                           return 100 * (Lf.length % 2 === 1 ? Lf[nf] : (Lf[nf - 1] + Lf[nf]) / 2)
+                         }(If, tf.flow, us),
+                         ef = `your game's other steps, where ${Ks(ff)} of players reach the next one`;
+                       if ("flowStep" === If.kind) {
```

#### 1005. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12342-L12344` → after: `L12337-L12339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12337-L12339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12337-L12339) · [Before (L12342-L12344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12342-L12344)

```diff
-                           step: Wr
-                         } = or;
-                         return mr(FN(100 * Wr.share, rr), `of players at ${Wr.from} who reach ${IN(Wr)}`, xr, "eventFlow")
+                           step: tf
+                         } = If;
+                         return bf(lX(100 * tf.share, ff), `of players at ${tf.from} who reach ${NX(tf)}`, ef, "eventFlow")
```

#### 1006. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12347-L12350` → after: `L12342-L12345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12342-L12345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12342-L12345) · [Before (L12347-L12350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12347-L12350)

```diff
-                         progression: Vr,
-                         step: Zr
-                       } = or, dr = FN(100 * Zr.share, rr), Rr = rr => gn(Vr.eventType, rr), gr = Zr.reached > Zr.to.players ? " or a later one" : "";
-                       return mr(dr, `of players at ${Rr(Zr.from.value)} who reach ${Rr(Zr.to.value)}${gr}`, xr, "playersPerEvent")
+                         progression: Lf,
+                         step: nf
+                       } = If, Ef = lX(100 * nf.share, ff), af = ff => ss(Lf.eventType, ff), df = nf.reached > nf.to.players ? " or a later one" : "";
+                       return bf(Ef, `of players at ${af(nf.from.value)} who reach ${af(nf.to.value)}${df}`, ef, "playersPerEvent")
```

#### 1007. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12353-L12354` → after: `L12348-L12349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12348-L12349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12348-L12349) · [Before (L12353-L12354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12353-L12354)

```diff
-                       var xr, Vr, Zr, dr;
-                       const Wr = rU(rr),
+                       var ef, Lf, nf, Ef;
+                       const tf = Io(ff),
```

#### 1008. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12356-L12361` → after: `L12351-L12356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12351-L12356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12351-L12356) · [Before (L12356-L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12356-L12361)

```diff
-                           minute: Rr
-                         } = or.minute,
-                         gr = null === Wr || void 0 === Wr || null === (xr = Wr.curve.points[Rr]) || void 0 === xr ? void 0 : xr.percent;
-                       if (null === Wr || void 0 === gr) return null;
-                       const Xr = null !== (Vr = null === (Zr = Wr.baselineCurve) || void 0 === Zr || null === (dr = Zr.survivalPercents[Rr]) || void 0 === dr ? void 0 : dr.p50) && void 0 !== Vr ? Vr : null;
-                       return mr(FN(gr, Xr), `of sessions still going after ${Rr} ${1===Rr?"minute":"minutes"}`, `a typical Bloxd game, where ${Qn(Xr)} are`, "playersStillPlaying")
+                           minute: af
+                         } = If.minute,
+                         df = null === tf || void 0 === tf || null === (ef = tf.curve.points[af]) || void 0 === ef ? void 0 : ef.percent;
+                       if (null === tf || void 0 === df) return null;
+                       const sf = null !== (Lf = null === (nf = tf.baselineCurve) || void 0 === nf || null === (Ef = nf.survivalPercents[af]) || void 0 === Ef ? void 0 : Ef.p50) && void 0 !== Lf ? Lf : null;
+                       return bf(lX(df, sf), `of sessions still going after ${af} ${1===af?"minute":"minutes"}`, `a typical Bloxd game, where ${Ks(sf)} are`, "playersStillPlaying")
```

#### 1009. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12364-L12365` → after: `L12359-L12360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12359-L12360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12359-L12360) · [Before (L12364-L12365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12364-L12365)

```diff
-                       var Rr, gr;
-                       const Wr = null !== (Rr = null === (gr = rr.stats) || void 0 === gr ? void 0 : gr.rankingWindow.days) && void 0 !== Rr ? Rr : Bn;
+                       var af, df;
+                       const tf = null !== (af = null === (df = ff.stats) || void 0 === df ? void 0 : df.rankingWindow.days) && void 0 !== af ? af : os;
```

#### 1010. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12375-L12391` → after: `L12370-L12386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12370-L12386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12370-L12386) · [Before (L12375-L12391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12375-L12391)

```diff
-                 const FU = 8, aU = ["spawn", "shop", "exit", "lobby", "key", "boss room", "start area"], CU = 20, AU = .02;
- 
-                 function fU(rr) {
-                   const Wr = new Map;
-                   let or = 0;
-                   for (const [Vr, Zr] of Object.entries(rr.frequencies)) {
-                     const rr = Math.floor(Number(Vr) / FU) * FU;
-                     for (const [dr, Rr] of Object.entries(Zr)) {
-                       const Zr = Number(dr);
-                       for (const [dr, gr] of Object.entries(Rr)) {
-                         var mr, xr;
-                         if (gr <= 0) continue;
-                         const Rr = Math.floor(Number(dr) / FU) * FU,
-                           Xr = `${rr},${Rr}`,
-                           nr = null !== (mr = Wr.get(Xr)) && void 0 !== mr ? mr : {
-                             x: rr,
- ... (1 more removed lines; see GitHub link above)
+                 const Qo = 8, Yo = ["spawn", "shop", "exit", "lobby", "key", "boss room", "start area"], Ao = 20, So = .02;
+ 
+                 function Vo(ff) {
+                   const tf = new Map;
+                   let If = 0;
+                   for (const [Lf, nf] of Object.entries(ff.frequencies)) {
+                     const ff = Math.floor(Number(Lf) / Qo) * Qo;
+                     for (const [Ef, af] of Object.entries(nf)) {
+                       const nf = Number(Ef);
+                       for (const [Ef, df] of Object.entries(af)) {
+                         var bf, ef;
+                         if (df <= 0) continue;
+                         const af = Math.floor(Number(Ef) / Qo) * Qo,
+                           sf = `${ff},${af}`,
+                           Df = null !== (bf = tf.get(sf)) && void 0 !== bf ? bf : {
+                             x: ff,
+ ... (1 more added lines; see GitHub link above)
```

#### 1011. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12397` → after: `L12392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12392) · [Before (L12397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12397)

```diff
-                         nr.count += gr, nr.sumX += Number(Vr) * gr, nr.sumZ += Number(dr) * gr, nr.countByY.set(Zr, (null !== (xr = nr.countByY.get(Zr)) && void 0 !== xr ? xr : 0) + gr), Wr.set(Xr, nr), or += gr
+                         Df.count += df, Df.sumX += Number(Lf) * df, Df.sumZ += Number(Ef) * df, Df.countByY.set(nf, (null !== (ef = Df.countByY.get(nf)) && void 0 !== ef ? ef : 0) + df), tf.set(sf, Df), If += df
```

#### 1012. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12402-L12406` → after: `L12397-L12401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12397-L12401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12397-L12401) · [Before (L12402-L12406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12402-L12406)

```diff
-                     areas: [...Wr.values()].map((rr => {
-                       let Wr = 0,
-                         or = -1;
-                       return rr.countByY.forEach(((rr, mr) => {
-                         (rr > or || rr === or && mr < Wr) && (Wr = mr, or = rr)
+                     areas: [...tf.values()].map((ff => {
+                       let tf = 0,
+                         If = -1;
+                       return ff.countByY.forEach(((ff, bf) => {
+                         (ff > If || ff === If && bf < tf) && (tf = bf, If = ff)
```

#### 1013. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12408-L12413` → after: `L12403-L12408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12403-L12408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12403-L12408) · [Before (L12408-L12413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12408-L12413)

```diff
-                         x: rr.x,
-                         z: rr.z,
-                         count: rr.count,
-                         busiestY: Wr,
-                         centreX: rr.sumX / rr.count,
-                         centreZ: rr.sumZ / rr.count
+                         x: ff.x,
+                         z: ff.z,
+                         count: ff.count,
+                         busiestY: tf,
+                         centreX: ff.sumX / ff.count,
+                         centreZ: ff.sumZ / ff.count
```

#### 1014. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12415-L12416` → after: `L12410-L12411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12410-L12411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12410-L12411) · [Before (L12415-L12416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12415-L12416)

```diff
-                     })).sort(((rr, Wr) => Wr.count - rr.count || rr.x - Wr.x || rr.z - Wr.z)),
-                     total: or
+                     })).sort(((ff, tf) => tf.count - ff.count || ff.x - tf.x || ff.z - tf.z)),
+                     total: If
```

#### 1015. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12420` → after: `L12415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12415) · [Before (L12420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12420)

```diff
-                 function wU(rr, Wr) {
+                 function jo(ff, tf) {
```

#### 1016. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12422-L12427` → after: `L12417-L12422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12417-L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12417-L12422) · [Before (L12422-L12427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12422-L12427)

```diff
-                     areas: or,
-                     total: mr
-                   } = fU(rr);
-                   return mr <= 0 ? [] : or.filter((rr => rr.count / mr >= AU)).slice(0, Wr).map((rr => ({
-                     area: rr,
-                     share: Qn(rr.count / mr * 100, 1)
+                     areas: If,
+                     total: bf
+                   } = Vo(ff);
+                   return bf <= 0 ? [] : If.filter((ff => ff.count / bf >= So)).slice(0, tf).map((ff => ({
+                     area: ff,
+                     share: Ks(ff.count / bf * 100, 1)
```

#### 1017. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12431-L12437` → after: `L12426-L12432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12426-L12432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12426-L12432) · [Before (L12431-L12437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12431-L12437)

```diff
-                 function OU(rr, Wr) {
-                   const or = new Map,
-                     mr = (rr, Wr, mr) => {
-                       var xr;
-                       const Vr = JSON.stringify([rr, Wr.x, Wr.z]),
-                         Zr = null !== (xr = or.get(Vr)) && void 0 !== xr ? xr : {
-                           area: Wr,
+                 function Ro(ff, tf) {
+                   const If = new Map,
+                     bf = (ff, tf, bf) => {
+                       var ef;
+                       const Lf = JSON.stringify([ff, tf.x, tf.z]),
+                         nf = null !== (ef = If.get(Lf)) && void 0 !== ef ? ef : {
+                           area: tf,
```

#### 1018. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12440` → after: `L12435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12435) · [Before (L12440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12440)

```diff
-                       Zr.facts.push(mr), or.set(Vr, Zr)
+                       nf.facts.push(bf), If.set(Lf, nf)
```

#### 1019. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12442-L12444` → after: `L12437-L12439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12437-L12439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12437-L12439) · [Before (L12442-L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12442-L12444)

```diff
-                     xr = [...rr.heatmaps].sort(((rr, Wr) => Wr.players.totalCount - rr.players.totalCount)).slice(0, Wr.heatmapCategoryCount);
-                   for (const dr of xr) {
-                     const rr = "" === dr.gameCategoryId ? "" : ` in ${dr.gameCategoryId}`;
+                     ef = [...ff.heatmaps].sort(((ff, tf) => tf.players.totalCount - ff.players.totalCount)).slice(0, tf.heatmapCategoryCount);
+                   for (const Ef of ef) {
+                     const ff = "" === Ef.gameCategoryId ? "" : ` in ${Ef.gameCategoryId}`;
```

#### 1020. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12446-L12447` → after: `L12441-L12442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12441-L12442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12441-L12442) · [Before (L12446-L12447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12446-L12447)

```diff
-                         area: or,
-                         share: xr
+                         area: If,
+                         share: ef
```

#### 1021. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12449` → after: `L12444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12444) · [Before (L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12449)

```diff
-                       of wU(dr.players, Wr.playerAreaCount)) mr(dr.gameCategoryId, or, `${xr} of all play time${rr} was spent here`)
+                       of jo(Ef.players, tf.playerAreaCount)) bf(Ef.gameCategoryId, If, `${ef} of all play time${ff} was spent here`)
```

#### 1022. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12451-L12454` → after: `L12446-L12449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12446-L12449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12446-L12449) · [Before (L12451-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12451-L12454)

```diff
-                   const Vr = rr.heatmaps.flatMap((rr => rr.events.map((Wr => ({
-                     gameCategoryId: rr.gameCategoryId,
-                     event: Wr
-                   }))))).filter((Wr => {
+                   const Lf = ff.heatmaps.flatMap((ff => ff.events.map((tf => ({
+                     gameCategoryId: ff.gameCategoryId,
+                     event: tf
+                   }))))).filter((tf => {
```

#### 1023. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12456-L12459` → after: `L12451-L12454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12451-L12454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12451-L12454) · [Before (L12456-L12459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12456-L12459)

```diff
-                       event: or
-                     } = Wr;
-                     return or.heatmap.totalCount >= CU && "timed" !== iX(or.eventType, or.eventValue, rr.worldCode)
-                   })).sort(((rr, Wr) => Wr.event.heatmap.totalCount - rr.event.heatmap.totalCount)).slice(0, Wr.eventHeatmapCount);
+                       event: If
+                     } = tf;
+                     return If.heatmap.totalCount >= Ao && "timed" !== fs(If.eventType, If.eventValue, ff.worldCode)
+                   })).sort(((ff, tf) => tf.event.heatmap.totalCount - ff.event.heatmap.totalCount)).slice(0, tf.eventHeatmapCount);
```

#### 1024. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12461-L12462` → after: `L12456-L12457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12456-L12457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12456-L12457) · [Before (L12461-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12461-L12462)

```diff
-                       gameCategoryId: dr,
-                       event: Rr
+                       gameCategoryId: Ef,
+                       event: af
```

#### 1025. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12464-L12467` → after: `L12459-L12462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12459-L12462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12459-L12462) · [Before (L12464-L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12464-L12467)

```diff
-                     of Vr) {
-                     const or = Gn(Rr.eventType, Rr.eventValue),
-                       xr = "" === dr ? "" : ` in ${dr}`,
-                       Vr = "named" === iX(Rr.eventType, Rr.eventValue, rr.worldCode);
+                     of Lf) {
+                     const If = hs(af.eventType, af.eventValue),
+                       ef = "" === Ef ? "" : ` in ${Ef}`,
+                       Lf = "named" === fs(af.eventType, af.eventValue, ff.worldCode);
```

#### 1026. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12469-L12470` → after: `L12464-L12465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12464-L12465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12464-L12465) · [Before (L12469-L12470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12469-L12470)

```diff
-                         area: rr,
-                         share: Zr
+                         area: ff,
+                         share: nf
```

#### 1027. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12472` → after: `L12467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12467) · [Before (L12472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12472)

```diff
-                       of wU(Rr.heatmap, Wr.eventAreaCount)) mr(dr, rr, Vr ? `this is only where the \`${or}\` event${xr} is logged (${Zr} of them), which tells nothing about what players do here: base no idea on it` : `${Zr} of all \`${or}\` events${xr} happen here`)
+                       of jo(af.heatmap, tf.eventAreaCount)) bf(Ef, ff, Lf ? `this is only where the \`${If}\` event${ef} is logged (${nf} of them), which tells nothing about what players do here: base no idea on it` : `${nf} of all \`${If}\` events${ef} happen here`)
```

#### 1028. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12480-L12481` → after: `L12475-L12476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12475-L12476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12475-L12476) · [Before (L12480-L12481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12480-L12481)

```diff
-                     const xr = 1 === mr.length ? mr[0] : `${mr.slice(0,-1).join(", ")} and ${mr[mr.length-1]}`;
-                     return `- Place P${Wr+1}, ${function(rr){return`x ${rr.x} to ${rr.x+FU-1}, z ${rr.z} to ${rr.z+FU-1} (height y ${rr.busiestY})`}(or)}: ${xr}.`
+                     const ef = 1 === bf.length ? bf[0] : `${bf.slice(0,-1).join(", ")} and ${bf[bf.length-1]}`;
+                     return `- Place P${tf+1}, ${function(ff){return`x ${ff.x} to ${ff.x+Qo-1}, z ${ff.z} to ${ff.z+Qo-1} (height y ${ff.busiestY})`}(If)}: ${ef}.`
```

#### 1029. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12483` → after: `L12478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12478) · [Before (L12483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12483)

```diff
-                   return ["### Busiest places (heatmaps, past week)", "", `Seen from above, the map is split into squares ${FU} blocks wide. Each square holding at least ${Qn(100*AU)} of play time, or of one of the commonest custom events with a position, is a place, named P1, P2 … [truncated]
+                   return ["### Busiest places (heatmaps, past week)", "", `Seen from above, the map is split into squares ${Qo} blocks wide. Each square holding at least ${Ks(100*So)} of play time, or of one of the commonest custom events with a position, is a place, named P1, P2 … [truncated]
```

#### 1030. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12491` → after: `L12486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12486) · [Before (L12491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12491)

```diff
-                     object: null !== (Wr = or[2]) && void 0 !== Wr ? Wr : null
+                     object: null !== (tf = If[2]) && void 0 !== tf ? tf : null
```

#### 1031. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12501-L12503` → after: `L12496-L12498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12496-L12498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12496-L12498) · [Before (L12501-L12503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12501-L12503)

```diff
-                         xr = null === rr.object ? "" : ` inside \`${rr.object}\``,
-                         Vr = null !== rr.object && void 0 !== mr && Wr ? `, never as \`${rr.object}.${mr} = \u2026\`` : "";
-                       return `, or for a constant's line, as \`${rr.line}\` with a new number, "replace the line \`${rr.line}\`${xr}"${Vr}`
+                         ef = null === ff.object ? "" : ` inside \`${ff.object}\``,
+                         Lf = null !== ff.object && void 0 !== bf && tf ? `, never as \`${ff.object}.${bf} = \u2026\`` : "";
+                       return `, or for a constant's line, as \`${ff.line}\` with a new number, "replace the line \`${ff.line}\`${ef}"${Lf}`
```

#### 1032. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12505-L12508` → after: `L12500-L12503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12500-L12503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12500-L12503) · [Before (L12505-L12508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12505-L12508)

```diff
-                     Rr = null === mr ? "" : ` ${mr}${` After the ${Wr?"steps":"paragraph"}, add one \`\`\`js block, ${Wr?"not in a step, ":""}of at most ${Wr?2:4} lines of code: the lines to paste inside a callback, not the callback around them, or a "current line" from my code's … [truncated]
-                     gr = Zr ? ` Pick it from "${rB}" when one fits my game, moving its constant the way it says.` : "",
-                     Xr = null !== xr && void 0 !== xr && xr.statName ? ` ${kn(xr.statName,Vr)}` : "",
-                     nr = `\`### ${AR}: <${Wr?"an easy change":"the change"}, in at most 8 plain words>\``;
+                     af = null === bf ? "" : ` ${bf}${` After the ${tf?"steps":"paragraph"}, add one \`\`\`js block, ${tf?"not in a step, ":""}of at most ${tf?2:4} lines of code: the lines to paste inside a callback, not the callback around them, or a "current line" from my code's … [truncated]
+                     df = nf ? ` Pick it from "${Iu}" when one fits my game, moving its constant the way it says.` : "",
+                     sf = null !== ef && void 0 !== ef && ef.statName ? ` ${Rs(ef.statName,Lf)}` : "",
+                     Df = `\`### ${Qa}: <${tf?"an easy change":"the change"}, in at most 8 plain words>\``;
```

#### 1033. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12510` → after: `L12505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12505) · [Before (L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12510)

```diff
-                     return `3. \`## ${rr}\`, starting with ${nr}: the one easy change that ${or}, as 3 to 5 numbered steps I can tick off as I build it, each under 20 words. Start each step with where in my game it goes${null===mr?"":": a constant, message, callback, function or  … [truncated]
+                     return `3. \`## ${ff}\`, starting with ${Df}: the one easy change that ${If}, as 3 to 5 numbered steps I can tick off as I build it, each under 20 words. Start each step with where in my game it goes${null===bf?"":": a constant, message, callback, function or  … [truncated]
```

#### 1034. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12512` → after: `L12507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12507) · [Before (L12512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12512)

```diff
-                   return `3. \`## ${rr}\`, starting with ${nr}: one paragraph of at most 3 short sentences, not a list, giving the one change that ${or} and naming the real part of my game it changes${null===mr?", such as a place, an event or something players see":": one small t … [truncated]
+                   return `3. \`## ${ff}\`, starting with ${Df}: one paragraph of at most 3 short sentences, not a list, giving the one change that ${If} and naming the real part of my game it changes${null===bf?", such as a place, an event or something players see":": one small t … [truncated]
```

#### 1035. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12517-L12518` → after: `L12512-L12513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12512-L12513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12512-L12513) · [Before (L12517-L12518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12517-L12518)

```diff
-                   const mr = rr.map((rr => `[${rr.id}]`));
-                   return [or ? `5. Last, \`## ${Wr}\`: for each line in "Lines Studio can add", one short sentence on what Studio could show me once it is in, from its "What Studio would then show", then its "Line to paste" copied exactly in a code block, and the callback to past … [truncated]
+                   const bf = ff.map((ff => `[${ff.id}]`));
+                   return [If ? `5. Last, \`## ${tf}\`: for each line in "Lines Studio can add", one short sentence on what Studio could show me once it is in, from its "What Studio would then show", then its "Line to paste" copied exactly in a code block, and the callback to past … [truncated]
```

#### 1036. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12534-L12535` → after: `L12529-L12530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12529-L12530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12529-L12530) · [Before (L12534-L12535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12534-L12535)

```diff
-                   const Vr = null !== (Wr = null === (or = rr.customEvents) || void 0 === or ? void 0 : or.byEvent) && void 0 !== Wr ? Wr : {},
-                     Zr = null !== (mr = null === (xr = rr.playerTotals) || void 0 === xr ? void 0 : xr.playerTotals) && void 0 !== mr ? mr : {},
+                   const Lf = null !== (tf = null === (If = ff.customEvents) || void 0 === If ? void 0 : If.byEvent) && void 0 !== tf ? tf : {},
+                     nf = null !== (bf = null === (ef = ff.playerTotals) || void 0 === ef ? void 0 : ef.playerTotals) && void 0 !== bf ? bf : {},
```

#### 1037. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12540-L12544` → after: `L12535-L12539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12535-L12539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12535-L12539) · [Before (L12540-L12544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12540-L12544)

```diff
-                     const Sr = null !== (mr = null === (xr = Zr[rr]) || void 0 === xr || null === (Vr = xr[Wr]) || void 0 === Vr ? void 0 : Vr[or]) && void 0 !== mr ? mr : null,
-                       Er = null !== (gr = dr.get(Wr)) && void 0 !== gr ? gr : null;
-                     dr.set(Wr, null === Sr ? Er : Math.max(null !== Er && void 0 !== Er ? Er : 0, Sr));
-                     const Br = null !== (Xr = Rr.get(Wr)) && void 0 !== Xr ? Xr : new Map;
-                     Br.set(or, Math.max(null !== (nr = Br.get(or)) && void 0 !== nr ? nr : -1, null !== Sr && void 0 !== Sr ? Sr : -1)), Rr.set(Wr, Br)
+                     const zf = null !== (bf = null === (ef = nf[ff]) || void 0 === ef || null === (Lf = ef[tf]) || void 0 === Lf ? void 0 : Lf[If]) && void 0 !== bf ? bf : null,
+                       uf = null !== (df = Ef.get(tf)) && void 0 !== df ? df : null;
+                     Ef.set(tf, null === zf ? uf : Math.max(null !== uf && void 0 !== uf ? uf : 0, zf));
+                     const Xf = null !== (sf = af.get(tf)) && void 0 !== sf ? sf : new Map;
+                     Xf.set(If, Math.max(null !== (Df = Xf.get(If)) && void 0 !== Df ? Df : -1, null !== zf && void 0 !== zf ? zf : -1)), af.set(tf, Xf)
```

#### 1038. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12552` → after: `L12547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12547) · [Before (L12552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12552)

```diff
-                       values: [...null !== (Wr = Rr.get(or)) && void 0 !== Wr ? Wr : new Map].sort(((rr, Wr) => Wr[1] - rr[1] || rr[0].localeCompare(Wr[0]))).map((rr => {
+                       values: [...null !== (tf = af.get(If)) && void 0 !== tf ? tf : new Map].sort(((ff, tf) => tf[1] - ff[1] || ff[0].localeCompare(tf[0]))).map((ff => {
```

#### 1039. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12559` → after: `L12554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12554) · [Before (L12559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12559)

```diff
-                     return (null !== (or = Wr.players) && void 0 !== or ? or : -1) - (null !== (mr = rr.players) && void 0 !== mr ? mr : -1) || rr.eventType.localeCompare(Wr.eventType)
+                     return (null !== (If = tf.players) && void 0 !== If ? If : -1) - (null !== (bf = ff.players) && void 0 !== bf ? bf : -1) || ff.eventType.localeCompare(tf.eventType)
```

#### 1040. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12588` → after: `L12583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12583) · [Before (L12588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12588)

```diff
-                       const or = Wr.map((rr => null !== rr && void 0 !== rr ? rr : "")),
+                       const If = tf.map((ff => null !== ff && void 0 !== ff ? ff : "")),
```

#### 1041. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12591` → after: `L12586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12586) · [Before (L12591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12591)

```diff
-                           id: `M${xr.length+1}`,
+                           id: `M${ef.length+1}`,
```

#### 1042. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12599-L12600` → after: `L12594-L12595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12594-L12595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12594-L12595) · [Before (L12599-L12600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12599-L12600)

```diff
-                   }(rr.worldCode, Wr.map((rr => rr.eventType)), null !== (xr = null === (Vr = or.biggestProblem) || void 0 === Vr ? void 0 : Vr.kind) && void 0 !== xr ? xr : null);
-                   return Zr.slice(0, mr ? HU : OB)
+                   }(ff.worldCode, tf.map((ff => ff.eventType)), null !== (ef = null === (Lf = If.biggestProblem) || void 0 === Lf ? void 0 : Lf.kind) && void 0 !== ef ? ef : null);
+                   return nf.slice(0, bf ? qo : Vu)
```

#### 1043. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12604` → after: `L12599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12599) · [Before (L12604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12604)

```diff
-                   var or, mr, xr, Vr, Zr, Rr, gr, Xr, nr, Sr, Er, Br, Nr;
+                   var If, bf, ef, Lf, nf, af, df, sf, Df, zf, uf, Xf, of;
```

#### 1044. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12621` → after: `L12616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12616) · [Before (L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12621)

```diff
-                   for (const dr of null !== (Qr = Ur.dropped) && void 0 !== Qr ? Qr : []) {
+                   for (const Ef of null !== (kf = Cf.dropped) && void 0 !== kf ? kf : []) {
```

#### 1045. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12626` → after: `L12621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12621) · [Before (L12626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12626)

```diff
-                     ar = null !== (or = null === (mr = rr.stats) || void 0 === mr ? void 0 : mr.rankingWindow.days) && void 0 !== or ? or : Bn,
+                     lf = null !== (If = null === (bf = ff.stats) || void 0 === bf ? void 0 : bf.rankingWindow.days) && void 0 !== If ? If : os,
```

#### 1046. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12640` → after: `L12635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12635) · [Before (L12640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12640)

```diff
-                       genre: null !== (xr = rr.game.genre) && void 0 !== xr ? xr : null,
+                       genre: null !== (ef = ff.game.genre) && void 0 !== ef ? ef : null,
```

#### 1047. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12646` → after: `L12641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12641) · [Before (L12646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12646)

```diff
-                       return 0 === rr.length ? [] : [`${rB} ${Wr}, each easier for new players (effort in brackets):`, ...rr.map((rr => {
+                       return 0 === ff.length ? [] : [`${Iu} ${tf}, each easier for new players (effort in brackets):`, ...ff.map((ff => {
```

#### 1048. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12652` → after: `L12647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12647) · [Before (L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12652)

```diff
-                         return `- ${Wr} (${or})${0===mr.length?"":`: ${mr.join(", ")}`}`
+                         return `- ${tf} (${If})${0===bf.length?"":`: ${bf.join(", ")}`}`
```

#### 1049. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12656-L12657` → after: `L12651-L12652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12651-L12652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12651-L12652) · [Before (L12656-L12657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12656-L12657)

```diff
-                     const rr = null !== fr && void 0 !== fr && fr.statName ? ` Check it on ${fr.statName}.` : "";
-                     lr.biggestProblem.push("", `Target to aim for: ${Cr.change} ${Cr.counts} (${Cr.basis}).${rr}`)
+                     const ff = null !== Yf && void 0 !== Yf && Yf.statName ? ` Check it on ${Yf.statName}.` : "";
+                     Of.biggestProblem.push("", `Target to aim for: ${Bf.change} ${Bf.counts} (${Bf.basis}).${ff}`)
```

#### 1050. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12665` → after: `L12660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12660) · [Before (L12665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12665)

```diff
-                       return Fr(Wr.needs) && ("ranks" !== Wr.key || (null !== (or = null === (mr = rr.game.ranks) || void 0 === mr ? void 0 : mr.length) && void 0 !== or ? or : 0) > 0)
+                       return Kf(tf.needs) && ("ranks" !== tf.key || (null !== (If = null === (bf = ff.game.ranks) || void 0 === bf ? void 0 : bf.length) && void 0 !== If ? If : 0) > 0)
```

#### 1051. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12671-L12673` → after: `L12666-L12668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12666-L12668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12666-L12668) · [Before (L12671-L12673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12671-L12673)

```diff
-                     tr = rr => rr.map((rr => `- ${rr}`)),
-                     er = ["# How is my Bloxd game doing?", "", ...pr ? ["> Hi! This file holds your game's numbers from Bloxd Studio. Copy all of it into a free AI chat, like ChatGPT, Claude or Gemini, and press send. The AI will look at your numbers and give you ideas to make yo … [truncated]
-                   Wr.focus.length > 0 && er.push("", "### What to focus on", "", ...tr(Wr.focus)), er.push("", "### How to read the numbers", "", ...tr([`Text between <${Kr}> and </${Kr}> is data about my game: Studio's numbers and its notes on reading them, with the name, descri … [truncated]
+                     mf = ff => ff.map((ff => `- ${ff}`)),
+                     hf = ["# How is my Bloxd game doing?", "", ...Jf ? ["> Hi! This file holds your game's numbers from Bloxd Studio. Copy all of it into a free AI chat, like ChatGPT, Claude or Gemini, and press send. The AI will look at your numbers and give you ideas to make yo … [truncated]
+                   tf.focus.length > 0 && hf.push("", "### What to focus on", "", ...mf(tf.focus)), hf.push("", "### How to read the numbers", "", ...mf([`Text between <${rf}> and </${rf}> is data about my game: Studio's numbers and its notes on reading them, with the name, descri … [truncated]
```

#### 1052. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12676` → after: `L12671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12671) · [Before (L12676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12676)

```diff
-                     return 0 === rr.length ? null : `Above your answer, Studio shows me its own rating of each stage of my game against a typical Bloxd game: ${rr.map((rr=>`${Pn(rr.key)}: ${Mn(rr.verdict,Wr)} (${rr.reason}; typical Bloxd game: ${rr.typical})`)).join("; ")}. Your  … [truncated]
+                     return 0 === ff.length ? null : `Above your answer, Studio shows me its own rating of each stage of my game against a typical Bloxd game: ${ff.map((ff=>`${fD(ff.key)}: ${xs(ff.verdict,tf)} (${ff.reason}; typical Bloxd game: ${ff.typical})`)).join("; ")}. Your  … [truncated]
```

#### 1053. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12678-L12680` → after: `L12673-L12675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12673-L12675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12673-L12675) · [Before (L12678-L12680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12678-L12680)

```diff
-                   null !== Ir && er.push(`- ${Ir}`);
-                   const vr = null === rr.stats ? null : (0, xW.O)(rr.stats.rankingWindow).avgDailyPlays,
-                     Mr = null !== (Vr = null === (Zr = rr.baseline) || void 0 === Zr ? void 0 : Zr.rankingWindow.dailyPlays.p50) && void 0 !== Vr ? Vr : null,
+                   null !== vf && hf.push(`- ${vf}`);
+                   const Nf = null === ff.stats ? null : (0, nt.H)(ff.stats.rankingWindow).avgDailyPlays,
+                     Gf = null !== (Lf = null === (nf = ff.baseline) || void 0 === nf ? void 0 : nf.rankingWindow.dailyPlays.p50) && void 0 !== Lf ? Lf : null,
```

#### 1054. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12683` → after: `L12678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12678) · [Before (L12683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12683)

```diff
-                       noProblemFound: null === Lr.biggestProblem && null !== (null !== (Rr = null === (gr = Lr.dropoff) || void 0 === gr || null === (Xr = gr.mostEnded) || void 0 === Xr ? void 0 : Xr.medianEndedPercent) && void 0 !== Rr ? Rr : null),
+                       noProblemFound: null === Tf.biggestProblem && null !== (null !== (af = null === (df = Tf.dropoff) || void 0 === df || null === (sf = df.mostEnded) || void 0 === sf ? void 0 : sf.medianEndedPercent) && void 0 !== af ? af : null),
```

#### 1055. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12692` → after: `L12687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12687) · [Before (L12692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12692)

```diff
-                         return [Wr, ...null !== or && void 0 !== or ? or : []]
+                         return [tf, ...null !== If && void 0 !== If ? If : []]
```

#### 1056. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12694-L12695` → after: `L12689-L12690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12689-L12690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12689-L12690) · [Before (L12694-L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12694-L12695)

```diff
-                       hasConstants: (null !== (nr = null === (Sr = rr.worldCode) || void 0 === Sr ? void 0 : Sr.constants.length) && void 0 !== nr ? nr : 0) > 0,
-                       hasMessages: (null !== (Er = null === (Br = rr.worldCode) || void 0 === Br || null === (Nr = Br.messages) || void 0 === Nr ? void 0 : Nr.length) && void 0 !== Er ? Er : 0) > 0,
+                       hasConstants: (null !== (Df = null === (zf = ff.worldCode) || void 0 === zf ? void 0 : zf.constants.length) && void 0 !== Df ? Df : 0) > 0,
+                       hasMessages: (null !== (uf = null === (Xf = ff.worldCode) || void 0 === Xf || null === (of = Xf.messages) || void 0 === of ? void 0 : of.length) && void 0 !== uf ? uf : 0) > 0,
```

#### 1057. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12712-L12715` → after: `L12707-L12710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12707-L12710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12707-L12710) · [Before (L12712-L12715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12712-L12715)

```diff
-                       Sr = null === Xr ? "" : ` (to ${nr}, not the step they didn't reach)`,
-                       Er = Wr("biggestProblem") ? `the problem under "Biggest problem Studio found" in my data, with one number from it, and the first change to make for it${Sr}. Studio picked it as where my game loses the most players, so start with it rather than another number … [truncated]
-                       Br = Wr("biggestProblem") ? "fixes the biggest problem Studio found" + (null === Xr ? "" : ` by changing ${nr}`) : Zr.noProblemFound ? "would help my game most" : "fixes the problem losing the most players",
-                       Nr = ["### How to write your answer", "", xr ? "Lay out your first answer like this, in Markdown:" : "Write exactly this, in Markdown:", "", `1. First line: one complete, plain sentence with no heading and at most one number, the single most useful thing for … [truncated]
+                       zf = null === sf ? "" : ` (to ${Df}, not the step they didn't reach)`,
+                       uf = tf("biggestProblem") ? `the problem under "Biggest problem Studio found" in my data, with one number from it, and the first change to make for it${zf}. Studio picked it as where my game loses the most players, so start with it rather than another number … [truncated]
+                       Xf = tf("biggestProblem") ? "fixes the biggest problem Studio found" + (null === sf ? "" : ` by changing ${Df}`) : nf.noProblemFound ? "would help my game most" : "fixes the problem losing the most players",
+                       of = ["### How to write your answer", "", ef ? "Lay out your first answer like this, in Markdown:" : "Write exactly this, in Markdown:", "", `1. First line: one complete, plain sentence with no heading and at most one number, the single most useful thing for … [truncated]
```

#### 1058. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12720-L12722` → after: `L12715-L12717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12715-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12715-L12717) · [Before (L12720-L12722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12720-L12722)

```diff
-                         return `- \`${Wr}\`: ${or}`
-                       }))] : [], "", "For every idea:", "", `- Name the exact part of my game it is about: ${On([...Wr("events")?["an event"]:[],...Wr("flow")?["a step of my event flow"]:[],...Wr("heatmaps")?["a place (its x and z)"]:[],...Wr("sessionLength")?["a minute of play"] … [truncated]
-                     or.length > 0 && Nr.push("", xr ? `End a bullet with the Studio statistic its number comes from, in brackets, like ${Rr(or[0].name)}, so I can find it in Bloxd Studio. Pick it by what the bullet is about, from this list; a bullet about my code or text with no  … [truncated]
+                         return `- \`${tf}\`: ${If}`
+                       }))] : [], "", "For every idea:", "", `- Name the exact part of my game it is about: ${Vs([...tf("events")?["an event"]:[],...tf("flow")?["a step of my event flow"]:[],...tf("heatmaps")?["a place (its x and z)"]:[],...tf("sessionLength")?["a minute of play"] … [truncated]
+                     If.length > 0 && of.push("", ef ? `End a bullet with the Studio statistic its number comes from, in brackets, like ${af(If[0].name)}, so I can find it in Bloxd Studio. Pick it by what the bullet is about, from this list; a bullet about my code or text with no  … [truncated]
```

#### 1059. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12727-L12728` → after: `L12722-L12723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12722-L12723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12722-L12723) · [Before (L12727-L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12727-L12728)

```diff
-                       return `- ${Rr(Wr)}: ${or}`
-                     }))), xr || Nr.push("", "Use no other headings, no tables and no links.");
+                       return `- ${af(tf)}: ${If}`
+                     }))), ef || of.push("", "Use no other headings, no tables and no links.");
```

#### 1060. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12731` → after: `L12726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12726) · [Before (L12731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12731)

```diff
-                       return 0 === mr.length ? [] : [`- ${gr(or.key)}: ${mr.join(" ")}`]
+                       return 0 === bf.length ? [] : [`- ${df(If.key)}: ${bf.join(" ")}`]
```

#### 1061. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12733` → after: `L12728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12728) · [Before (L12733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12733)

```diff
-                     return Ur.length > 0 && Nr.push("", "What each section should cover:", "", ...Ur), Nr
+                     return Cf.length > 0 && of.push("", "What each section should cover:", "", ...Cf), of
```

#### 1062. `bundles/bloxd.io/chunks/js/115.js` (Changed code · before: `L12737` → after: `L12732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387R12732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0af87dd527ae9c88182c5820739344f2a23b4f30...build/bloxd.io/b4ruis.e87503e6#diff-0cde1f91459c2d31d8beb247191c13a0a80480c518e88cf66e71cfb46434f387) · [After (L12732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/b4ruis.e87503e6/bundles/bloxd.io/chunks/js/115.js#L12732) · [Before (L12737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0af87dd527ae9c88182c5820739344f2a23b4f30/bundles/bloxd.io/chunks/js/115.js#L12737)

```diff
-                       Rr = zX(null !== (Vr = Zr.description) && void 0 !== Vr ? Vr : "", Wr.descriptionChars),
+                       af = Jc(null !== (Lf = nf.description) && void 0 !== Lf ? Lf : "", tf.descriptionChars),
```
