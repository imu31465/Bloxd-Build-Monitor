# Changed — Bundle Modifications Report (Part 009 / 084)

- **Updated at**: `2026-12-08T00:10 JST`
- **Part**: `9 / 84` (**286** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 008](part-008.md) · [Part 010 →](part-010.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (tjvbl.ddc90569 → c6caxy.bad429cd · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (92 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [160];
+ export const ids = [160, 240, 241];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   36243: (FF, cF, IF) => {
+   36807: (bb, Lb, Qb) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6-L25` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L6) · [Before (L6-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L25)

```diff
-       e: () => iF,
-       g: () => uF
-     });
-     var KF = IF(922),
-       sF = IF(804),
-       AF = IF(36251);
- 
-     function uF() {
-       var FF, cF, IF;
-       return null !== (FF = (0, KF.l)(null !== (cF = null === (IF = (0, sF.l)()) || void 0 === IF ? void 0 : IF.renderer) && void 0 !== cF ? cF : null, (0, sF.j)())) && void 0 !== FF ? FF : "unknown"
-     }
- 
-     function iF(FF, cF, IF, KF, sF) {
-       const uF = null === cF ? "untimed" : `${Math.round(cF)} ms`;
-       return `frames stalled, ${IF}, gpu ${(0,AF.d)(sF)}, blocking ${uF}, drawn ${Math.round(FF)} ms apart, timers ${KF.timers}, timer gap ${Math.round(KF.longestGapMs)} ms`
-     }
- ... (4 more removed lines; see GitHub link above)
+       c: () => Hb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L27-L39` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L8-L9) · [Before (L27-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L27-L39)

```diff
-     var KF = IF(10942),
-       sF = IF(8304),
-       AF = IF(39112);
-     const uF = {
-         seat: "seat_timeout",
-         socket_unopened: "socket_timeout_unopened",
-         socket: "socket_timeout"
-       },
-       iF = {
-         seat: "seat_lost",
-         socket_unopened: "socket_unopened",
-         socket: "socket_closed"
-       };
+     var Yb = Qb(445),
+       Vb = Qb(36812);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L41-L53` → after: `L11-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L11-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L11-L49) · [Before (L41-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L41-L53)

```diff
-     function bF(FF, cF) {
-       if (FF instanceof sF.g) return {
-         at: uF[cF],
-         code: 0
-       };
-       const IF = (0, KF.i)(FF),
-         bF = "number" === typeof IF ? IF : 0;
-       return null !== (0, AF.e)(bF).name ? {
-         at: "refused",
-         code: bF
-       } : {
-         at: iF[cF],
-         code: bF
+     function Hb(bb, Lb, Qb) {
+       const Hb = Object.entries(Lb).sort(((bb, Lb) => Lb[1] - bb[1])),
+         Sb = (0, Yb.Ab)(bb);
+       Sb.push(bb ? "\n\n" : "\n");
+       for (const [Vb, Gb] of Hb) {
+         var rb, fb, mb;
+         const bb = null !== (rb = null === Qb || void 0 === Qb || null === (fb = Qb[Vb]) || void 0 === fb ? void 0 : fb.icon) && void 0 !== rb ? rb : `${Vb} Enchantment`;
+         Sb.push({
+           icon: bb,
+           style: {
+             fontSize: "1.5rem"
+           }
+         }), Sb.push({
+           str: `${Vb} ${null!==(mb=(0,Yb.R)(Gb))&&void 0!==mb?mb:Gb}\n`
+         })
+       }
+ ... (23 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L57` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L54) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L57)

```diff
-   10942: (FF, cF, IF) => {
+   36817: (bb, Lb, Qb) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L62-L65` → after: `L60-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L60-L64) · [Before (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L62-L65)

```diff
-       j: () => rF,
-       k: () => GF,
-       o: () => QF,
-       r: () => kF
+       l: () => fb,
+       m: () => ib,
+       q: () => Ab,
+       t: () => wb,
+       w: () => Tb
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L67-L68` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L66-L70) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L67-L68)

```diff
-     var KF = IF(879),
-       sF = IF(5949);
+     var Yb = Qb(430),
+       Vb = Qb(745),
+       Hb = Qb(445),
+       Sb = Qb(3517),
+       rb = Qb(36807);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L70-L71` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L72-L79) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L70-L71)

```diff
-     function AF(FF) {
-       return uF(FF) === KF.c.gameOrPluginOnPlayerAuthRejected.code
+     function fb(bb, Lb) {
+       var Qb;
+       let {
+         player: Yb,
+         chestOrCreative: Vb
+       } = bb;
+       var Hb;
+       return Lb < Yb.length ? null !== (Hb = Yb[Lb]) && void 0 !== Hb ? Hb : null : null !== (Qb = Vb[Lb - Yb.length]) && void 0 !== Qb ? Qb : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L75` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L83-L84) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L75)

```diff
-       return "object" === typeof FF && null !== FF ? FF.code : void 0
+       var Lb;
+       return null !== (Lb = bb.amount) && void 0 !== Lb ? Lb : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L80` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L88) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L80)

```diff
-       return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && iF.has(FF.code)
+       return 0 === bb.button || void 0 === bb.button
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L84-L85` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L91-L92) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L84-L85)

```diff
-     function rF() {
-       return oF++, 1 === oF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function Fb(bb) {
+       return !!bb.shiftKey
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L90` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L103-L104) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L90)

```diff
-       return null !== (cF = Object.keys(sF.c).find((cF => sF.c[cF] === FF))) && void 0 !== cF ? cF : null
+       const Yb = null === (Qb = bb[Lb]) || void 0 === Qb ? void 0 : Qb.displayName;
+       return (0, Vb.I)(Yb) ? "string" !== typeof Lb ? "" : (!Xb.has(Lb) && Xb.size < Gb && (Xb.add(Lb), console.warn(`No item called "${Lb}", so its hover shows the name as given`)), Lb) : Yb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L93-L94` → after: `L107-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L107-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L107-L324) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L93-L94)

```diff
-     function kF(FF) {
-       return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     function kb(bb, Lb, Qb) {
+       var fb, mb, Ab, Fb, wb, Xb, Gb, kb, ib, ab, lb, Nb, sb, xb;
+       const zb = bb.attributes,
+         Pb = null !== (fb = null === (mb = Lb[bb.name]) || void 0 === mb ? void 0 : mb.rootName) && void 0 !== fb ? fb : bb.name,
+         gb = null !== (Ab = null !== (Fb = zb.customDisplayName) && void 0 !== Fb ? Fb : null === (wb = Lb[bb.name]) || void 0 === wb ? void 0 : wb.displayName) && void 0 !== Ab ? Ab : Tb(Lb, Pb);
+       let Jb = gb;
+       const eb = null === (Xb = zb.customAttributes) || void 0 === Xb ? void 0 : Xb.enchantmentTier;
+       eb && (Jb = (0, Hb.Ab)(gb, {
+         colour: Hb.tb[eb]
+       }));
+       const Kb = null !== (Gb = null !== (kb = null !== (ib = function(bb, Lb) {
+         var Qb;
+         if (void 0 === bb || null !== (Qb = Lb.customAttributes) && void 0 !== Qb && Qb.author) return bb;
+         const Vb = (0, Yb.lc)(bb);
+         return Vb.every((bb => "string" === typeof bb)) ? bb : Vb.map((bb => "string" === typeof bb ? bb : {
+           icon: bb.icon,
+ ... (202 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L96-L100` → after: `L326-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L326-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L326-L339) · [Before (L96-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L96-L100)

```diff
-     const QF = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+ 
+     function ib(bb, Lb, Qb, Yb) {
+       const Vb = fb(bb, Qb),
+         Hb = fb(bb, Yb);
+       if (!Vb) return !1;
+       const Sb = Lb[Vb.name].armourReduction,
+         rb = Lb[Hb.name].armourReduction;
+       if (rb === Sb) {
+         var mb, Ab, Fb, wb;
+         const bb = null !== (mb = null === (Ab = Vb.attributes.customAttributes) || void 0 === Ab ? void 0 : Ab.enchantmentTier) && void 0 !== mb ? mb : "Tier 0",
+           Lb = null !== (Fb = null === (wb = Hb.attributes.customAttributes) || void 0 === wb ? void 0 : wb.enchantmentTier) && void 0 !== Fb ? Fb : "Tier 0";
+         return parseInt(bb.replace("Tier ", "")) >= parseInt(Lb.replace("Tier ", ""))
+       }
+       return Sb > rb
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L102-L103` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L341) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L102-L103)

```diff
-   },
-   36251: (FF, cF, IF) => {
+ 
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L105` → after: `L343-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L343-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L343-L352) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L105)

```diff
-       return String(FF).replace(/\d/g, (FF => String.fromCharCode(97 + Number(FF))))
+       let Lb;
+       if ("number" === typeof bb) {
+         const Qb = document.querySelector(`[data-inven-idx="${bb}"]`);
+         if (!Qb) return null;
+         Lb = Qb.getBoundingClientRect()
+       } else Lb = bb.getBoundingClientRect();
+       return {
+         x: Lb.left + Lb.width / 2,
+         y: Lb.top + Lb.height / 2
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L111` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L355) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L111)

```diff
-   39112: (FF, cF, IF) => {
+   36664: (bb, Lb, Qb) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L115-L116` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L359) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L115-L116)

```diff
-       i: () => uF,
-       l: () => sF
+       h: () => Gb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L118` → after: `L361-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L361-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L361-L369) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L118)

```diff
-     var KF = IF(879);
+     var Yb = Qb(73),
+       Vb = Qb(36673),
+       Hb = Qb(1664),
+       Sb = Qb(6106),
+       rb = Qb(3764),
+       fb = Qb(111),
+       mb = Qb(2476),
+       Ab = Qb(1821),
+       Fb = Qb(1569);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L121-L125` → after: `L372-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L372-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L372-L405) · [Before (L121-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L121-L125)

```diff
-       const cF = FF.endsWith(KF.m);
-       return {
-         text: (cF ? FF.slice(0, -KF.m.length) : FF) || null,
-         dropsCache: cF
-       }
+       let {
+         show: Lb,
+         onClose: Qb
+       } = bb;
+       const {
+         requestedGameNameWithVariation: Yb,
+         lobbyName: Vb,
+         shownLobbyName: Hb
+       } = (0, mb.g)("connectedGame"), wb = (0, rb.c)(Yb, Vb, !1);
+       return fb.featureFlags.canUseInviteLinks && (0, Fb.jsx)(Sb.d, {
+         className: "InviteLinkBoxBackgroundScreen",
+         show: Lb,
+         close: Qb,
+         padShowsHud: !0,
+         togglePointerLock: !1,
+         globallyUniqueKey: "InviteLinkBox",
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L129-L131` → after: `L408-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L408-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L408-L413) · [Before (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L129-L131)

```diff
-     function uF(FF, cF) {
-       const IF = bF(FF);
-       return null !== IF.name && "" === KF.c[IF.name].text && null !== cF ? cF : IF.reason
+     function Xb() {
+       var bb;
+       const Lb = null !== (bb = Gb(fb.featureFlags.canUseInviteLinks)) && void 0 !== bb ? bb : "Loading Link...";
+       return fb.featureFlags.canUseInviteLinks && (0, Fb.jsx)(Vb.c, {
+         text: Lb
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L136-L158` → after: `L417-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L417-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L417-L428) · [Before (L136-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L136-L158)

```diff
-       var cF;
-       let IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const sF = null !== (cF = Object.keys(KF.c).find((cF => KF.c[cF].code === FF))) && void 0 !== cF ? cF : null;
-       if (null === sF) return {
-         code: FF,
-         name: sF,
-         reason: null !== IF && void 0 !== IF ? IF : `${AF}\nCode: ${FF}`,
-         canReconnect: !1,
-         automaticallyReconnect: !1,
-         requiresRefresh: !1
-       };
-       const {
-         text: uF,
-         canReconnect: bF = !1
-       } = KF.c[sF], oF = FF === KF.c.outdatedVersion.code || FF === KF.c.loadRecaptchaError.code;
-       return {
- ... (7 more removed lines; see GitHub link above)
+       const [Lb, Qb] = (0, Yb.useState)(null);
+       return (0, Yb.useEffect)((() => {
+         if (!bb) return;
+         let Lb = !0;
+         return (0, Hb.E)().then((bb => {
+           Lb && Qb(bb)
+         })).catch((bb => {
+           console.error("Failed to get invite link:", bb)
+         })), () => {
+           Lb = !1
+         }
+       }), [bb]), Lb
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L161` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L431) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L161)

```diff
-   39055: (FF, cF, IF) => {
+   36778: (bb, Lb, Qb) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L163-L168` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L433) · [Before (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L163-L168)

```diff
-       c: () => KF,
-       d: () => rF,
-       e: () => uF,
-       i: () => sF,
-       l: () => iF,
-       p: () => oF
+       c: () => mb
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L170-L173` → after: `L435-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L435-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L435-L446) · [Before (L170-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L170-L173)

```diff
-     class KF extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var Yb = Qb(73),
+       Vb = Qb(1385),
+       Hb = Qb.n(Vb),
+       Sb = Qb(2476),
+       rb = Qb(1569);
+ 
+     function fb(bb) {
+       const Lb = Math.floor(bb / 3600),
+         Qb = Math.floor(bb % 3600 / 60),
+         Yb = Math.floor(bb % 60),
+         Vb = `${Qb.toString().padStart(2,"0")}:${Yb.toString().padStart(2,"0")}`;
+       return Lb > 0 ? `${Lb}:${Vb}` : Vb
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L177` → after: `L485-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L485-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L485-L542) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L177)

```diff
-       return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
+       let {
+         tier: Lb,
+         state: Qb,
+         progress: Yb,
+         size: fb = "large"
+       } = bb;
+       const mb = Vb()("SeasonPassTierNode", {
+         SeasonPassTierNodeSmall: "small" === fb,
+         SeasonPassTierNodeLarge: "large" === fb,
+         SeasonPassTierNodeReached: "reached" === Qb,
+         SeasonPassTierNodeEarning: "earning" === Qb
+       });
+       if ("earning" !== Qb || "large" === fb) return (0, Hb.jsx)("span", {
+         className: mb,
+         children: (0, Hb.jsx)("span", {
+           className: "SeasonPassTierNodeNumber",
+ ... (42 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L179` → after: `L544-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L544-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L544-L553) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L179)

```diff
-     const AF = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
+   },
+   36673: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => fb
+     });
+     var Yb = Qb(5872),
+       Vb = Qb(1477),
+       Hb = Qb(4687),
+       Sb = Qb(1811),
+       rb = Qb(1569);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L182-L183` → after: `L556-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L556-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L556-L583) · [Before (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L182-L183)

```diff
-       var cF;
-       return FF instanceof WebAssembly.RuntimeError || FF instanceof KF || sF(FF) && AF.test(null !== (cF = FF.stack) && void 0 !== cF ? cF : "")
+       let {
+         text: Lb,
+         shareLabel: Qb
+       } = bb;
+       const {
+         t: fb
+       } = (0, Vb.F)(), [mb, Ab] = (0, Hb.k)(), Fb = void 0 !== Qb && (0, Hb.c)();
+       return (0, rb.jsxs)("div", {
+         className: "CopyTextRow",
+         children: [(0, rb.jsx)("div", {
+           className: "CopyTextRowText",
+           children: Lb
+         }), (0, rb.jsx)(Sb.e, {
+           className: "CopyTextRowButton",
+           onClick: () => {
+             Fb ? (0, Hb.g)(Lb, {
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L187-L188` → after: `L593-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L593-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L593-L606) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L187-L188)

```diff
-       if (uF(FF)) throw FF;
-       console.error(cF, FF)
+       (0, Yb.useLayoutEffect)((() => {
+         let Lb, Qb;
+         const Yb = requestAnimationFrame((() => {
+           Qb = setTimeout((() => {
+             Qb = void 0;
+             const Yb = bb();
+             Lb = "function" === typeof Yb ? Yb : void 0
+           }), 0)
+         }));
+         return () => {
+           var bb;
+           cancelAnimationFrame(Yb), clearTimeout(Qb), null === (bb = Lb) || void 0 === bb || bb()
+         }
+       }), Lb)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L191-L192` → after: `L616-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L616-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L616-L621) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L191-L192)

```diff
-     function bF(FF, cF, IF, sF, AF) {
-       if (cF % sF !== 0 || cF + IF > FF.byteLength) throw new KF(`${AF}: ${IF} bytes at ${cF}, ${sF}-aligned, outside ${FF.byteLength} bytes of memory`)
+     function Hb(bb, Lb) {
+       var Qb;
+       const [Hb, Sb] = (0, Yb.useState)(null !== (Qb = Vb.j.getItem(bb)) && void 0 !== Qb ? Qb : Lb);
+       return [Hb, Lb => {
+         Vb.j.setItem(bb, Lb), Sb(Lb)
+       }]
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L195-L196` → after: `L637-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L637-L639) · [Before (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L195-L196)

```diff
-     function oF(FF, cF, IF, KF, sF) {
-       return 0 === IF ? null : (bF(cF, IF, KF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, sF), new FF(cF, IF, KF))
+     function Ab(bb, Lb) {
+       const Qb = (0, rb.t)(bb, (bb => (0, Sb.c)(Lb, bb, (0, Yb.d)(bb, null))));
+       JSON.stringify(Qb) !== JSON.stringify(mb) && (mb = Qb, Vb.i.YF(fb, Qb, !0))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L199-L200` → after: `L642-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L642-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L642-L643) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L199-L200)

```diff
-     function rF(FF, cF, IF, KF, sF) {
-       return 0 === cF ? null : (bF(FF, cF, IF, KF, sF), new DataView(FF, cF, IF))
+     function Fb() {
+       return (0, Hb.h)(fb, mb)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L203` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L646) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L203)

```diff
-   38960: (FF, cF, IF) => {
+   36835: (bb, Lb, Qb) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L225-L226` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L652-L653) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L225-L226)

```diff
-       m: () => fc,
-       q: () => Bc,
+       l: () => mb,
+       n: () => rb,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L228-L230` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L655-L657) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L228-L230)

```diff
-       s: () => Rc,
-       v: () => Cc,
-       z: () => Kc
+       t: () => kb,
+       u: () => wb,
+       v: () => Fb
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L232-L262` → after: `L659-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L659-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L659-L668) · [Before (L232-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L232-L262)

```diff
-     var KF = IF(440),
-       sF = IF(920),
-       AF = IF(922),
-       uF = IF(26),
-       iF = IF(4290),
-       bF = IF(1066),
-       oF = IF(5841),
-       rF = IF(4422),
-       GF = IF(4453),
-       kF = IF(120),
-       QF = IF(810),
-       YF = IF(996),
-       zF = IF(49),
-       BF = IF(988),
-       JF = IF(789),
-       SF = IF(1018),
- ... (15 more removed lines; see GitHub link above)
+     var Yb = Qb(36843),
+       Vb = Qb(36826);
+     const Hb = {
+         columns: 6,
+         maxRows: 3
+       },
+       Sb = {
+         columns: 4,
+         maxRows: 4
+       };
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L265` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L671) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L265)

```diff
-       return FF.includes("Web page caused context loss and was blocked")
+       return Object.keys(bb).some((Lb => !!bb[Lb].bedwars))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L268-L278` → after: `L674-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L674-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L674-L685) · [Before (L268-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L268-L278)

```diff
-     function XF() {
-       const FF = document.createElement("canvas");
-       let cF = "";
-       FF.addEventListener("webglcontextcreationerror", (FF => {
-         cF = FF.statusMessage
-       }));
-       try {
-         var IF, KF;
-         null === (IF = FF.getContext("webgl")) || void 0 === IF || null === (KF = IF.getExtension("WEBGL_lose_context")) || void 0 === KF || KF.loseContext()
-       } catch (sF) {
-         return String(sF)
+     function fb(bb) {
+       const Lb = [],
+         Qb = [];
+       for (const Yb of (0, Vb.j)(bb)) {
+         const Vb = bb[Yb].bedwars;
+         Vb ? Lb.push({
+           categoryKey: Yb,
+           tab: Vb.tab
+         }) : Qb.push({
+           categoryKey: Yb,
+           tab: null
+         })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L280` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L687) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L280)

```diff
-       return cF
+       return [...Lb, ...Qb]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L284-L304` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L691-L696) · [Before (L284-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L284-L304)

```diff
-       let cF;
-       try {
-         cF = FF.getContext("webgl", {
-           powerPreference: RF.d
-         })
-       } catch {
-         cF = null
-       }
-       if (null === cF) return null;
-       let IF = null;
-       try {
-         const FF = cF.getParameter(cF.MAX_TEXTURE_SIZE);
-         IF = "number" === typeof FF && FF > 0 ? FF : null
-       } catch {
-         IF = null
-       }
- ... (5 more removed lines; see GitHub link above)
+       return fb(bb).map((bb => {
+         let {
+           categoryKey: Lb
+         } = bb;
+         return Lb
+       }))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L308-L309` → after: `L699-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L699-L701) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L308-L309)

```diff
-     function HF() {
-       return "ios" === (0, kF.getOperatingSystem)() ? "ios" : "other"
+     function Ab(bb, Lb) {
+       var Qb, Yb;
+       return null !== (Qb = null === (Yb = fb(bb).find((bb => bb.tab === Lb))) || void 0 === Yb ? void 0 : Yb.categoryKey) && void 0 !== Qb ? Qb : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L318-L319` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L704-L706) · [Before (L318-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L318-L319)

```diff
-     function jF(FF, cF, IF) {
-       return lF.has(FF) ? "android_arm" === FF && cF === UF ? "bifrost_webgl2" : "android_arm" === FF && cF === OF && "mobileAndroid" !== IF ? "webgpu_default" : "webgl_default" : null
+     function Fb(bb, Lb) {
+       const Qb = bb.bedwars;
+       return null !== Qb && void 0 !== Qb && Qb.lost ? "lost" : !1 === bb.canBuy || null !== Qb && void 0 !== Qb && Qb.tiers && Qb.tiers.owned >= Qb.tiers.total ? "done" : Lb ? "buy" : "short"
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L323-L334` → after: `L710-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L710-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L710-L712) · [Before (L323-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L323-L334)

```diff
-       return function(FF) {
-         try {
-           return FF()
-         } catch {
-           return null
-         }
-       }((() => {
-         var cF, IF, KF, uF;
-         const iF = null !== (cF = null === (IF = FF.info) || void 0 === IF ? void 0 : IF.vendor) && void 0 !== cF ? cF : "";
-         return "windows" === (0, kF.getOperatingSystem)() && "" !== iF && "intel" !== (0, kF.normaliseGpuVendor)(iF) ? null : ((0, kF.seedGpuVendor)(iF), (0, VF.i)() ? "webgl_default" : jF((0, sF.h)(), function(FF, cF, IF) {
-           return IF !== UF || "" !== FF && !(0, AF.p)(FF, UF) ? (0, AF.g)(FF, cF) : UF
-         }(iF, null !== (KF = null === (uF = FF.info) || void 0 === uF ? void 0 : uF.architecture) && void 0 !== KF ? KF : "", (0, AF.r)()), QF.siteUsed))
+       return (0, Vb.j)(bb).filter((Lb => {
+         var Qb;
+         return !(null !== (Qb = bb[Lb].bedwars) && void 0 !== Qb && Qb.board)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L338-L387` → after: `L716-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L716-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L716-L719) · [Before (L338-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L338-L387)

```diff
-     function wF() {
-       var FF;
-       return {
-         gpu: null !== (FF = navigator.gpu) && void 0 !== FF ? FF : null,
-         webgl2: xF.h,
-         webgl1: () => function(FF) {
-           let cF, IF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : MF.c;
-           try {
-             cF = FF.getContext("webgl")
-           } catch {
-             cF = null
-           }
-           if (null === cF) return [PF];
-           const KF = [];
-           try {
-             for (const sF of IF.extensions) null === cF.getExtension(sF) && KF.push(sF);
- ... (34 more removed lines; see GitHub link above)
+     function Xb(bb) {
+       const Lb = [];
+       for (const Vb of Yb.h)
+         for (const Yb in bb) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L389-L415` → after: `L721-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L721-L726) · [Before (L389-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L389-L415)

```diff
-           const IF = (0, AF.g)(FF.vendor, FF.architecture);
-           return function(FF, cF) {
-             return mF.has(cF) || "chrome_os" === FF && nF.has(cF)
-           }(null !== (cF = (0, kF.pageOperatingSystem)()) && void 0 !== cF ? cF : "other", IF)
-         },
-         storeWebGlDefaultFamilyVerdict: FF => {
-           zF.g.setItem(JF.V, FF)
-         },
-         override: () => EF(),
-         claimed: () => {
-           const FF = WF((0, bF.i)());
-           return "webgpu" === FF && (0, VF.i)() ? null : FF
-         },
-         webGpuSetting: () => {
-           if ((0, VF.i)()) return null;
-           const FF = zF.g.getItem(KF.tc);
- ... (11 more removed lines; see GitHub link above)
+           (null === (Qb = bb[Yb].bedwars) || void 0 === Qb ? void 0 : Qb.board) === Vb && Lb.push({
+             stat: Vb,
+             itemKey: Yb
+           })
+         }
+       return Lb
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L418-L430` → after: `L729-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L729-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L729-L741) · [Before (L418-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L418-L430)

```diff
-     function EF() {
-       let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       if ((0, iF.o)("render") && "webgl1" === (0, iF.k)("renderer")) return "webgl1";
-       const cF = [() => new URLSearchParams(window.location.search).get(rF.d), () => zF.g.getItem(rF.f), () => {
-         const cF = localStorage.getItem(qF);
-         return null !== cF && FF && localStorage.removeItem(qF), "1" === cF ? "webgl2" : null
-       }];
-       for (const IF of cF) {
-         let FF = null;
-         try {
-           FF = WF(IF())
-         } catch {}
-         if (null !== FF) return FF
+     function Gb(bb, Lb) {
+       let {
+         columns: Qb
+       } = Lb, Yb = 1;
+       for (const {
+           categoryKey: Vb,
+           tab: Hb
+         }
+         of fb(bb)) {
+         if (null === Hb) continue;
+         const Lb = bb[Vb].items,
+           Sb = Math.ceil(wb(Lb).length / Qb);
+         Yb = Math.max(Yb, Xb(Lb).length > 0 ? Sb + 1 : Sb)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L432` → after: `L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L743) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L432)

```diff
-       return null
+       return Yb
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L435-L440` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L746-L748) · [Before (L435-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L435-L440)

```diff
-     function gF(FF) {
-       try {
-         return FF()
-       } catch {
-         return !1
-       }
+     function Tb(bb, Lb) {
+       const Qb = Ab(bb, "quickBuy");
+       return null !== Qb && Object.values(bb[Qb].items).some(Lb)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L690-L742` → after: `L752-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L752-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L752-L758) · [Before (L690-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L690-L742)

```diff
-       const IF = Yc("webgpu" === (null === cF || void 0 === cF ? void 0 : cF.backend) ? cF : null, FF, Sc, (FF => /^\d{1,9}$/.test(FF)));
-       return null === IF ? void 0 : Number(IF)
-     }
- 
-     function tc() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === WF(new URLSearchParams(FF).get(rF.d))
-       } catch {
-         return !1
-       }
-     }
- 
-     function Rc(FF) {
-       return !!pc(FF) || FF instanceof Error && !(FF instanceof WebAssembly.RuntimeError) && FF.message.startsWith(`${fF.n.RenderSurfaceUnusable}:`)
-     }
- ... (37 more removed lines; see GitHub link above)
+       if (!rb(bb)) return null;
+       const Qb = function(bb) {
+         return null !== Ab(bb, "quickBuy") ? "quickBuy" : null !== Ab(bb, "upgrades") ? "upgrades" : null
+       }(bb);
+       return {
+         opens: Qb && Ab(bb, Qb),
+         goldDot: Tb(bb, Lb)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L752` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L762) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L752)

```diff
-   39161: (FF, cF, IF) => {
+   36691: (bb, Lb, Qb) => {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L756-L767` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L767-L768) · [Before (L756-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L756-L767)

```diff
-     const KF = {
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
-       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
-       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
-       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
-       destroy_stage_6: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAT0lEQVQYlW2PyQ2AQAwDx9tXtv+qGD4ERQt+RY7lI2oAksiD5gBWH1WlGjUtTuIC2HtfHHi5qvJ0mRxt27nzqWZ1VhJnuU/Js8u77m/mFNyVEDqzHRw/iwAAAABJRU5ErkJggg==",
-       destroy_stage_7: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAJklEQVQYlWNgQAK2trb/GXABXJIsuCThYsiSMDZBq7AqoEw3Pp0AAAYX+aJ4oVQAAAAASUVORK5CYII=",
-       destroy_stage_8: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUUlEQVQYlV2PwQ3AMAwCoepazvDJXr1+apWEl40BYQHWh6pCAcACDLiq6DlFtySNMZ4kt6RcOiW5LdI2eZxzXmpBurPLVqjda60/Ob84uwB+AVXlTrnZ3+XVAAAAAElFTkSuQmCC",
-       destroy_stage_9: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAUElEQVQYlW2OyQ3AMAgEhyhtQfF2X9m8IKvIvBDMHkgKSQGQmcJGUtBAZsr3hm6Aqnr4zUBOt4vfJh8gIuTPtdZFK1ztXUbtcXvvz/nU3F1eyBpW2eqlL9QAAAAASUVORK5CYII="
-     }
+     const Yb = "image/jpeg",
+       Vb = "jpg"
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L769` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L770) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L769)

```diff
-   39037: (FF, cF, IF) => {
+   36700: (bb, Lb, Qb) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L771` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L772) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L771)

```diff
-       d: () => YF,
+       c: () => fb,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L773-L4123` → after: `L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L774) · [Before (L773-L4123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L773-L4123)

```diff
-       g: () => kF,
-       j: () => GF
-     });
-     const KF = 2e3,
-       sF = "unavailable";
-     let AF = () => Promise.resolve().then((() => IF(2070))),
-       uF = null,
-       iF = null,
-       bF = oF();
- 
-     function oF() {
-       let FF = () => {};
-       return {
-         promise: new Promise((cF => {
-           FF = () => {
-             cF(null)
- ... (3335 more removed lines; see GitHub link above)
+       f: () => Ab
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4125-L4129` → after: `L776-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L776-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L776-L780) · [Before (L4125-L4129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4125-L4129)

```diff
-     var KF = IF(922),
-       sF = IF(120),
-       AF = IF(796),
-       uF = IF(1018);
-     const iF = new Set(["mali_bifrost"]);
+     var Yb = Qb(2113),
+       Vb = Qb(5281),
+       Hb = Qb(111),
+       Sb = Qb(2184),
+       rb = Qb(36691);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4132-L4140` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L783) · [Before (L4132-L4140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4132-L4140)

```diff
-       if (uF.f) return;
-       const FF = (0, sF.pageOperatingSystem)();
-       if ("android" !== FF && "windows" !== FF) return;
-       if ("windows" === FF) {
-         if ((0, uF.c)("webgl_default")) return;
-         return FF => "qualcomm" === (0, sF.normaliseGpuVendor)((0, AF.c)(FF).vendor)
-       }
-       const cF = (0, KF.r)();
-       return null !== cF && iF.has(cF) && !(0, uF.c)("bifrost_webgl2") ? FF => (0, KF.p)((0, AF.c)(FF).vendor, cF) : void 0
+       return !(0, Hb.isMobileApp)() || Yb.appBridge.supports("photos")
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4142-L4144` → after: `L785-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L785-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L785-L798) · [Before (L4142-L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4142-L4144)

```diff
- 
-     function oF(FF, cF) {
-       return FF ? () => !0 : cF()
+     async function mb(bb) {
+       var Lb, Qb;
+       if ((0, Hb.isMobileApp)()) {
+         const {
+           saved: Lb
+         } = await Yb.appBridge.request("photos.save", {
+           data: await (0, Vb.d)(bb),
+           mimeType: rb.d
+         });
+         return Lb ? "saved" : "denied"
+       }
+       return (0, Hb.isIOS)() && null !== (Lb = (Qb = navigator).canShare) && void 0 !== Lb && Lb.call(Qb, {
+         files: [bb]
+       }) ? Ab(bb) : ((0, Sb.b)(bb, bb.name), "saved")
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4148-L4155` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L802-L804) · [Before (L4148-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4148-L4155)

```diff
-         const cF = oF(FF, bF),
-           IF = navigator.gpu;
-         if (void 0 === cF || void 0 === IF) return !1;
-         const KF = await (0, AF.m)(IF, {
-           seed: !1,
-           compatibility: cF
-         });
-         return "string" !== typeof KF && KF.compatibility && !(0, AF.i)(KF.adapter)
+         return await navigator.share({
+           files: [bb]
+         }), "shared"
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4157` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L806-L808) · [Before (L4157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4157)

```diff
-         return console.error("WebGPU compatibility-mode adapter request failed.", cF), !1
+         if (Lb instanceof DOMException && "AbortError" === Lb.name) return "Hb";
+         if (Lb instanceof DOMException && "NotAllowedError" === Lb.name) return "needsTap";
+         throw Lb
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4161` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L812) · [Before (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4161)

```diff
-   39049: (FF, cF, IF) => {
+   36677: (bb, Lb, Qb) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4163-L4164` → after: `L814-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L814-L817) · [Before (L4163-L4164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4163-L4164)

```diff
-       c: () => bF,
-       e: () => oF
+       b: () => Gb,
+       d: () => Tb,
+       h: () => kb,
+       k: () => ib
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4166-L4171` → after: `L819-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L819-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L819-L858) · [Before (L4166-L4171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4166-L4171)

```diff
-     var KF = IF(120),
-       sF = IF(5697);
-     const AF = "webgpuPipeline";
- 
-     function uF(FF) {
-       return FF.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     var Yb = Qb(23),
+       Vb = Qb(36647),
+       Hb = Qb(2025),
+       Sb = Qb(36682);
+     const rb = 64,
+       fb = 8;
+     async function mb(bb) {
+       try {
+         const Lb = await createImageBitmap(bb, {
+           resizeWidth: rb,
+           resizeHeight: rb,
+           resizeQuality: "high"
+         });
+         try {
+           const bb = document.createElement("canvas");
+           bb.width = rb, bb.height = rb;
+ ... (24 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4176-L4182` → after: `L862-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L862-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L862-L864) · [Before (L4176-L4182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4176-L4182)

```diff
-       if (null === iF) try {
-         FF = (0, KF.getBrowserName)(), cF = (0, KF.getBrowserVersion)(), IF = (0, KF.getOperatingSystem)(), sF = (0, KF.getOperatingSystemVersion)(), iF = `${FF.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===cF?"unknown":uF(cF)}-${IF}${void 0===sF?"":`_${uF(sF)}`}`
-       } catch (AF) {
-         console.warn("The user agent couldn't be read for its browser code", AF), iF = "unknown"
-       }
-       var FF, cF, IF, sF;
-       return iF
+       (0, Hb.f)(), Yb.c.set({
+         screenshotMode: !0
+       })
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4186-L4188` → after: `L868-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L868-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L868-L899) · [Before (L4186-L4188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4186-L4188)

```diff
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
-       const cF = `WGPU-${bF()}`,
-         KF = (FF, KF) => {
+       Yb.c.set({
+         screenshotMode: !1
+       })
+     }
+     async function ib() {
+       const bb = performance.now(),
+         Lb = await async function(bb, Lb) {
+           let Qb = 0;
+           for (; Qb < Xb;) {
+             let Vb;
+             try {
+               Vb = await bb()
+             } catch (Yb) {
+               if (0 === Qb) throw Yb;
+               return {
+                 outcome: "failed",
+ ... (16 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4190-L4225` → after: `L901-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L901-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L901-L928) · [Before (L4190-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4190-L4225)

```diff
-             reason: uF,
-             message: iF
-           } = KF, bF = String(iF);
-           if ((0, sF.w)(uF, bF)) return;
-           const oF = {
-             pipeline: null !== FF && void 0 !== FF ? FF : "",
-             reason: String(uF),
-             browserMessage: bF
-           };
-           Promise.resolve().then((() => IF(39033))).then((FF => {
-             let {
-               reportCrash: IF
-             } = FF;
-             IF({
-               kind: "coreError",
-               code: cF,
- ... (20 more removed lines; see GitHub link above)
+             width: bb,
+             height: Lb,
+             scale: Qb
+           } = function(bb, Lb, Qb) {
+             const Yb = Math.max(1, bb),
+               Vb = Math.max(1, Lb),
+               Hb = Math.min(Math.max(1, Qb), Math.sqrt(Fb / (Yb * Vb)));
+             return {
+               width: Math.round(Yb * Hb),
+               height: Math.round(Vb * Hb),
+               scale: Hb
+             }
+           }(window.innerWidth, window.innerHeight, window.devicePixelRatio);
+           return (await Vb.devTools.capturePhoto(bb, Lb, {
+             scale: Qb,
+             type: Ab.d,
+ ... (12 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4230` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L948) · [Before (L4230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4230)

```diff
-   38987: (FF, cF, IF) => {
+   36826: (bb, Lb, Qb) => {
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4233` → after: `L953-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L953-L954) · [Before (L4233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4233)

```diff
-       h: () => bF
+       f: () => fb,
+       j: () => Sb
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4235-L4250` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L956) · [Before (L4235-L4250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4235-L4250)

```diff
-     var KF = IF(804);
-     let sF = !1;
- 
-     function AF() {
-       let FF = null;
-       try {
-         return FF = document.createElement("canvas").getContext("webgl2"), null !== FF
-       } catch {
-         return !1
-       } finally {
-         try {
-           var cF, IF;
-           null === (cF = FF) || void 0 === cF || null === (IF = cF.getExtension("WEBGL_lose_context")) || void 0 === IF || IF.loseContext()
-         } catch {}
-       }
-     }
+     var Yb = Qb(745);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4252-L4253` → after: `L958-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L958-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L958-L959) · [Before (L4252-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4252-L4253)

```diff
-     function uF() {
-       "hidden" === document.visibilityState && (sF = !1, document.removeEventListener("visibilitychange", uF))
+     function Vb(bb, Lb) {
+       return !(0, Yb.I)(Lb) && !(0, Yb.I)(bb) && Lb in bb
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4256-L4257` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L962-L964) · [Before (L4256-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4256-L4257)

```diff
-     function iF() {
-       sF || "visible" !== document.visibilityState || !(0, KF.n)() && !AF() || (sF = !0, document.addEventListener("visibilitychange", uF))
+     function Hb(bb, Lb, Qb) {
+       var Vb, Hb;
+       return (isNaN(Qb) || (0, Yb.I)(Lb.currency) || !(0, Yb.I)(bb) && Lb.currency in bb && Qb <= bb[Lb.currency].amount) && (null === (Vb = Lb.canBuy) || void 0 === Vb || Vb) && !(null !== (Hb = Lb.hidden) && void 0 !== Hb && Hb)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4260-L4261` → after: `L967-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L967-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L967-L972) · [Before (L4260-L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4260-L4261)

```diff
-     function bF() {
-       return sF || AF()
+     function Sb(bb) {
+       return bb ? Object.keys(bb).sort(((Lb, Qb) => {
+         var Yb, Vb, Hb, Sb;
+         const rb = (null !== (Yb = null === (Vb = bb[Qb]) || void 0 === Vb ? void 0 : Vb.sortPriority) && void 0 !== Yb ? Yb : 0) - (null !== (Hb = null === (Sb = bb[Lb]) || void 0 === Sb ? void 0 : Sb.sortPriority) && void 0 !== Hb ? Hb : 0);
+         return 0 !== rb ? rb : Lb.localeCompare(Qb)
+       })) : []
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4264` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L977) · [Before (L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4264)

```diff
-   8437: (FF, cF, IF) => {
+   36893: (bb, Lb, Qb) => {
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4266-L4269` → after: `L979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L979) · [Before (L4266-L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4266-L4269)

```diff
-       b: () => LF,
-       d: () => CF,
-       h: () => MF,
-       k: () => fF
+       c: () => Hb
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4271-L4300` → after: `L981-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L981-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L981-L1020) · [Before (L4271-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4271-L4300)

```diff
-     var KF = IF(8443);
-     const sF = 8,
-       AF = 3,
-       uF = 1,
-       iF = 2,
-       bF = 4,
-       oF = 8,
-       rF = 16,
-       GF = 32,
-       kF = 64,
-       QF = 128,
-       YF = 256,
-       zF = 512,
-       BF = 1024,
-       JF = 2048,
-       SF = 16384,
- ... (14 more removed lines; see GitHub link above)
+     const Yb = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Vb = {
+         ...Yb,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       Hb = {
+         player: Yb,
+         store: Vb,
+         showcase: {
+           ...Vb,
+ ... (24 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4305` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1076) · [Before (L4305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4305)

```diff
-       const cF = KF.c.length;
+       var Lb;
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4307-L4308` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1078-L1079) · [Before (L4307-L4308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4307-L4308)

```diff
-         strict: FF >= cF,
-         program: KF.c[FF % cF]
+         ...Vb.c.store,
+         yaw: Vb.c.store.yaw + (null !== (Lb = Yb.d[bb].previewYaw) && void 0 !== Lb ? Lb : 0)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4312-L4317` → after: `L1083-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1083-L1086) · [Before (L4312-L4317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4312-L4317)

```diff
-     function MF(FF) {
-       return Number(FF.strict) * KF.c.length + KF.c.indexOf(FF.program)
-     }
- 
-     function eF(FF) {
-       return "" === FF ? [] : FF.split(" ")
+     function Sb(bb, Lb) {
+       bb instanceof Promise ? bb.then(Lb).catch((bb => {
+         console.error("Couldn't open the preview", bb)
+       })) : Lb(bb)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4319-L4324` → after: `L1088-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1088-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1088-L1108) · [Before (L4319-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4319-L4324)

```diff
- 
-     function DF(FF) {
-       if (null === FF) return 0;
-       if (FF === KF.l) return YF;
-       if (FF === KF.i) return zF;
-       throw new Error(`"${FF}" is not what bloxdSky calls`)
+     class rb {
+       constructor(bb) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Sb(bb, (bb => {
+           this.closed ? bb.close() : (this.opened = bb, null !== this.size && bb.resize(this.size.width, this.size.height), null !== this.view && bb.show(this.view))
+         }))
+       }
+       show(bb) {
+         var Lb;
+         this.view = bb, null === (Lb = this.opened) || void 0 === Lb || Lb.show(bb)
+       }
+       resize(bb, Lb) {
+         var Qb;
+         this.size = {
+           width: bb,
+           height: Lb
+         }, null === (Qb = this.opened) || void 0 === Qb || Qb.resize(bb, Lb)
+ ... (5 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4326-L4337` → after: `L1110-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1110-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1110-L1119) · [Before (L4326-L4337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4326-L4337)

```diff
- 
-     function LF(FF) {
-       const cF = {
-         variantFlags: new Uint16Array(sF),
-         hooks: new Uint8Array(sF * AF),
-         moduleCodes: Array(sF).fill(""),
-         reads: Array(2 * sF).fill("")
-       };
-       for (const IF of FF) {
-         const FF = MF(IF.key),
-           KF = (FF, cF) => null === IF.hooks.surface || IF.reads.fragment.includes(FF) ? 0 : cF;
-         cF.variantFlags[FF] = (IF.sceneDepth ? uF : 0) | (IF.movesVertices ? iF : 0) | (IF.sunShadow ? bF : 0) | (IF.airShadow ? oF : 0) | (IF.discards ? rF : 0) | KF("localPosition", GF) | KF("enchantSpeed", kF) | KF("enchantTier", QF) | DF(IF.sky) | (IF.noise ? BF : 0) | (IF.st … [truncated]
+     class fb {
+       constructor(bb) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(bb).then((bb => bb.ready)), Sb(bb, (bb => {
+           if (this.closed) bb.close();
+           else {
+             this.opened = bb, null !== this.size && bb.resize(...this.size);
+             for (const [Lb, Qb] of this.cosmetics) bb.setCosmetic(Lb, Qb);
+             null !== this.armour && bb.setArmour(this.armour), this.still && bb.setStill(!0), this.parked && bb.setParked(!0)
+           }
+         }))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4339-L4342` → after: `L1121-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1121-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1121-L1170) · [Before (L4339-L4342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4339-L4342)

```diff
-       if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
-         const IF = Array(sF).fill("");
-         for (const cF of FF) IF[MF(cF.key)] = cF.retryModuleCode ?? "";
-         cF.moduleCodes.push(...IF)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var bb, Lb;
+         return null !== (bb = null === (Lb = this.opened) || void 0 === Lb ? void 0 : Lb.isReady()) && void 0 !== bb && bb
+       }
+       setCosmetic(bb, Lb) {
+         var Qb;
+         this.cosmetics.set(bb, Lb), null === (Qb = this.opened) || void 0 === Qb || Qb.setCosmetic(bb, Lb)
+       }
+       setNametag(bb) {
+         var Lb;
+         null === (Lb = this.opened) || void 0 === Lb || Lb.setNametag(bb)
+       }
+       playEmote(bb) {
+ ... (34 more added lines; see GitHub link above)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4346-L4381` → after: `L1173-L1186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1173-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1173-L1186) · [Before (L4346-L4381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4346-L4381)

```diff
- 
-     function CF(FF) {
-       const {
-         hooks: cF,
-         moduleCodes: IF,
-         reads: GF
-       } = FF;
-       return Array.from(FF.variantFlags, ((FF, kF) => {
-         const QF = kF * AF,
-           tF = IF[sF + kF];
-         return {
-           key: fF(kF),
-           hooks: {
-             vertex: pF(cF[QF]),
-             surface: pF(cF[QF + 1]),
-             light: pF(cF[QF + 2])
- ... (20 more removed lines; see GitHub link above)
+     const mb = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
+       }
+       setHost(bb) {
+         this.host = bb
+       }
+       setDefaultHost(bb) {
+         this.makeDefault = bb
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4383` → after: `L1188-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1188-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1188-L1207) · [Before (L4383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4383)

```diff
-       }))
+         return this.host
+       }
+       openMob(bb) {
+         return new rb(this.current().openMob(bb))
+       }
+       openPet(bb) {
+         return new rb(this.current().openPet(bb))
+       }
+       openMobLineup(bb) {
+         return new rb(this.current().openMobLineup(bb))
+       }
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+ ... (4 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4386` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1210) · [Before (L4386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4386)

```diff
-   39128: (FF, cF, IF) => {
+   36881: (bb, Lb, Qb) => {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4388-L4403` → after: `L1212-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1212-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1212-L1213) · [Before (L4388-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4388-L4403)

```diff
-       C: () => iF,
-       D: () => bF,
-       F: () => uF,
-       G: () => VF,
-       K: () => BF,
-       O: () => JF,
-       Q: () => SF,
-       e: () => sF,
-       h: () => KF,
-       i: () => zF,
-       l: () => QF,
-       o: () => tF,
-       p: () => rF,
-       t: () => GF,
-       v: () => AF,
-       z: () => oF
+       c: () => Yb.e,
+       e: () => Yb.f
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4405-L4477` → after: `L1215-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1215-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1215-L1223) · [Before (L4405-L4477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4405-L4477)

```diff
-     const KF = 3,
-       sF = 0,
-       AF = 1,
-       uF = 2,
-       iF = {
-         uniform: 3,
-         YQ: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       bF = 10,
-       oF = {
-         uniform: 11,
- ... (57 more removed lines; see GitHub link above)
+     var Yb = Qb(36889);
+     class Vb {
+       constructor(bb) {
+         this.load = bb, this.loaded = null, this.loading = null
+       }
+       run(bb) {
+         return null !== this.loaded ? bb(this.loaded) : (this.loading ??= this.load().then((bb => (this.loaded = bb, bb)), (bb => {
+           throw this.loading = null, bb
+         })), this.loading.then(bb))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4499-L4502` → after: `L1226-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1226-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1226-L1241) · [Before (L4499-L4502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4499-L4502)

```diff
-     const tF = {
-       off: 0,
-       strict: 1,
-       allow: 2
+     class Hb {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Vb((() => Promise.all([Qb.e(93), Qb.e(126), Qb.e(298), Qb.e(297), Qb.e(322), Qb.e(323), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(320), Qb.e(95), Qb.e(96), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Q … [truncated]
+       }
+       openMob(bb) {
+         return this.mobScene.run((Lb => Lb.openMobPreview(bb)))
+       }
+       openPet(bb) {
+         return this.mobScene.run((Lb => Lb.openPetPreview(bb)))
+       }
+       openMobLineup(bb) {
+         return this.mobScene.run((Lb => Lb.openMobLineupPreview(bb)))
+       }
+       openCharacter(bb, Lb) {
+         return this.characterScene.run((Qb => Qb.openCharacterPreview(bb, Lb)))
+       }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4505` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1245) · [Before (L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4505)

```diff
-   8443: (FF, cF, IF) => {
+   36682: (bb, Lb, Qb) => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4507-L4514` → after: `L1247-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1247-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1247-L1248) · [Before (L4507-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4507-L4514)

```diff
-       c: () => KF,
-       f: () => AF,
-       i: () => uF,
-       l: () => sF,
-       m: () => oF,
-       n: () => rF,
-       p: () => iF,
-       t: () => bF
+       b: () => Hb,
+       d: () => Vb
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4516-L4519` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1250) · [Before (L4516-L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4516-L4519)

```diff
-     const KF = ["terrain", "liquid", "model", "sky"],
-       sF = "bloxdSkyLight",
-       AF = "bloxdSky",
-       uF = "bloxdDefaultSkyLight";
+     let Yb = null;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4522-L4536` → after: `L1253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1253) · [Before (L4522-L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4522-L4536)

```diff
-       const FF = [];
-       for (const cF of [!1, !0])
-         for (const IF of KF) FF.push({
-           strict: cF,
-           program: IF
-         });
-       return FF
-     }
- 
-     function bF(FF) {
-       return `${FF.strict?"strict":"allow"}.${FF.program}`
-     }
- 
-     function oF(FF) {
-       return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
+       Yb = performance.now()
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4539-L4540` → after: `L1256-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L1256-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/160.js#L1256-L1257) · [Before (L4539-L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/160.js#L4539-L4540)

```diff
-     function rF(FF, cF) {
-       return "off" !== cF && (null === FF || FF.some((FF => FF.key.strict === ("strict" === cF) && !oF(FF))))
+     function Hb() {
+       return Yb
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L2)

```diff
- export const ids = [161];
+ export const ids = [161, 162, 167];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L68) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8437: (FF, cF, IF) => {
+   8678: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       SHADER_PACK_PRESETS: () => rb,
+       isShaderPackPreset: () => fb,
+       loadShaderPackPreset: () => mb,
+       toStoredPreset: () => Ab,
+       turnOffFailedPreset: () => wb,
+       withCurrentPreset: () => Fb
+     });
+     var Yb = Qb(8628),
+       Vb = Qb(8682),
+       Hb = Qb(4886),
+       Sb = Qb(1080);
+     const rb = ["low", "high", "ultra"];
+ 
+     function fb(bb) {
+ ... (49 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L8-L9` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L71) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L8-L9)

```diff
-       h: () => MF,
-       k: () => fF
+       g: () => Ab
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L11-L23` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L73-L76) · [Before (L11-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L11-L23)

```diff
-     var KF = IF(8443);
-     const sF = 8,
-       AF = 3,
-       uF = 1,
-       iF = 2,
-       bF = 4,
-       oF = 8,
-       rF = 16,
-       GF = 32,
-       kF = 64,
-       QF = 128,
-       YF = 256,
-       zF = 512,
+     var Yb = Qb(4877),
+       Vb = Qb(4869),
+       Hb = Qb(5238);
+     const Sb = 33554432,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L25-L45` → after: `L78-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L78-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L78-L185) · [Before (L25-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L25-L45)

```diff
-       JF = 2048,
-       SF = 16384,
-       VF = 32768,
-       tF = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", KF.l, KF.i];
- 
-     function RF(FF) {
-       if (!FF) return 0;
-       const cF = tF.indexOf(FF);
-       if (cF <= 0) throw new Error(`"${FF}" is not a shader pack hook function`);
-       return cF
-     }
- 
-     function pF(FF) {
-       if (0 === FF) return null;
-       const cF = tF[FF];
-       if (void 0 === cF) throw new Error(`${FF} is not a shader pack hook function id`);
- ... (5 more removed lines; see GitHub link above)
+       fb = 65536;
+     async function mb(bb) {
+       const Lb = (0, Hb.r)(bb);
+       if (Lb) {
+         if (Lb.size > Sb) throw new Hb.e("shaderPack:loadZipTooBig", {
+           megabytes: String(Sb / 1048576)
+         });
+         return async function(bb) {
+           return Fb((0, Hb.i)(bb, rb).map((Lb => ({
+             path: Lb.path,
+             read: Qb => (0, Hb.o)(bb, Lb, Qb)
+           }))))
+         }(new Uint8Array(await Lb.arrayBuffer()))
+       }
+       return Fb(bb.map((bb => ({
+         path: (0, Hb.k)(bb),
+ ... (92 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L47-L72` → after: `L187-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L187-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L187-L319) · [Before (L47-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L47-L72)

```diff
-         strict: FF >= cF,
-         program: KF.c[FF % cF]
-       }
-     }
- 
-     function MF(FF) {
-       return Number(FF.strict) * KF.c.length + KF.c.indexOf(FF.program)
-     }
- 
-     function eF(FF) {
-       return "" === FF ? [] : FF.split(" ")
-     }
- 
-     function DF(FF) {
-       if (null === FF) return 0;
-       if (FF === KF.l) return YF;
- ... (10 more removed lines; see GitHub link above)
+         manifest: mb,
+         files: Xb
+       }
+     }
+ 
+     function wb(bb, Lb) {
+       try {
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(bb)
+       } catch (Qb) {
+         throw new Hb.e("shaderPack:loadNotUtf8", {
+           path: Lb
+         }, {
+           cause: Qb
+         })
+ ... (117 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L74-L123` → after: `L321-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L321-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L321-L371) · [Before (L74-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L74-L123)

```diff
-       for (const IF of FF) {
-         const FF = MF(IF.key),
-           KF = (FF, cF) => null === IF.hooks.surface || IF.reads.fragment.includes(FF) ? 0 : cF;
-         cF.variantFlags[FF] = (IF.sceneDepth ? uF : 0) | (IF.movesVertices ? iF : 0) | (IF.sunShadow ? bF : 0) | (IF.airShadow ? oF : 0) | (IF.discards ? rF : 0) | KF("localPosition", GF) | KF("enchantSpeed", kF) | KF("enchantTier", QF) | DF(IF.sky) | (IF.noise ? BF : 0) | (IF.st … [truncated]
-       }
-       if (FF.some((FF => void 0 !== FF.retryModuleCode))) {
-         const IF = Array(sF).fill("");
-         for (const cF of FF) IF[MF(cF.key)] = cF.retryModuleCode ?? "";
-         cF.moduleCodes.push(...IF)
-       }
-       return cF
-     }
- 
-     function CF(FF) {
-       const {
-         hooks: cF,
- ... (34 more removed lines; see GitHub link above)
+       if (Kb(bb)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.ok) && (bb.validation.failedInGame || !bb.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === Lb) return {
+         kind: "none",
+         reason: "noCompiler"
+       };
+       const Yb = Mb(bb, Lb);
+       return !Yb && bb.validation.ok ? {
+         kind: "active"
+       } : void 0 !== bb.preset ? {
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L126-L245` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L374) · [Before (L126-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L126-L245)

```diff
-   39128: (FF, cF, IF) => {
-     IF.d(cF, {
-       C: () => iF,
-       D: () => bF,
-       F: () => uF,
-       G: () => VF,
-       K: () => BF,
-       O: () => JF,
-       Q: () => SF,
-       e: () => sF,
-       h: () => KF,
-       i: () => zF,
-       l: () => QF,
-       o: () => tF,
-       p: () => rF,
-       t: () => GF,
- ... (104 more removed lines; see GitHub link above)
+   8671: (bb, Lb, Qb) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L248-L254` → after: `L377-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L377-L378) · [Before (L248-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L248-L254)

```diff
-       f: () => AF,
-       i: () => uF,
-       l: () => sF,
-       m: () => oF,
-       n: () => rF,
-       p: () => iF,
-       t: () => bF
+       e: () => Xb,
+       g: () => Fb
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L256-L259` → after: `L380-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L380-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L380-L472) · [Before (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L256-L259)

```diff
-     const KF = ["terrain", "liquid", "model", "sky"],
-       sF = "bloxdSkyLight",
-       AF = "bloxdSky",
-       uF = "bloxdDefaultSkyLight";
+     var Yb = Qb(8678),
+       Vb = Qb(8682),
+       Hb = Qb(4895),
+       Sb = Qb(5125),
+       rb = Qb(789);
+     const fb = 100,
+       mb = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Ab(bb) {
+       var Lb;
+       const Qb = null !== (Lb = bb.warnings) && void 0 !== Lb ? Lb : [],
+         Yb = bb.errors.length > 0 && 0 === bb.moreErrors && bb.errors.every((bb => null !== bb.file && mb.some((Lb => bb.message.includes(Lb))) && Qb.some((Lb => Lb.file === bb.file && Lb.line === bb.line))));
+       return Yb ? {
+         forWarnings: Yb,
+         errors: Qb,
+         warnings: []
+ ... (77 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L262-L313` → after: `L475-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L475-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/161.js#L475-L488) · [Before (L262-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/161.js#L262-L313)

```diff
-       const FF = [];
-       for (const cF of [!1, !0])
-         for (const IF of KF) FF.push({
-           strict: cF,
-           program: IF
-         });
-       return FF
-     }
- 
-     function bF(FF) {
-       return `${FF.strict?"strict":"allow"}.${FF.program}`
-     }
- 
-     function oF(FF) {
-       return !FF.hooks.vertex && !FF.hooks.surface && !FF.hooks.light
-     }
- ... (36 more removed lines; see GitHub link above)
+       var bb;
+       return null !== (bb = navigator.gpu) && void 0 !== bb ? bb : null
+     }
+ 
+     function Tb(bb, Lb, Qb) {
+       return {
+         headerVersion: (0, Vb.pageShaderPackValidationVersion)(bb),
+         ok: 0 === Lb.length,
+         errors: Lb.slice(0, fb),
+         moreErrors: Math.max(0, Lb.length - fb),
+         offInStrict: Qb.offInStrict,
+         warnings: Qb.warnings
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162];
+ export const ids = [162, 167];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L4-L206) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8463: (FF, cF, IF) => {
+   8678: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       SHADER_PACK_PRESETS: () => rb,
+       isShaderPackPreset: () => fb,
+       loadShaderPackPreset: () => mb,
+       toStoredPreset: () => Ab,
+       turnOffFailedPreset: () => wb,
+       withCurrentPreset: () => Fb
+     });
+     var Yb = Qb(8628),
+       Vb = Qb(8682),
+       Hb = Qb(4886),
+       Sb = Qb(1080);
+     const rb = ["low", "high", "ultra"];
+ 
+     function fb(bb) {
+ ... (187 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L24-L30` → after: `L226-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L226-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L226-L232) · [Before (L24-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L24-L30)

```diff
-     var KF = IF(4446),
-       sF = IF(4443),
-       AF = IF(49),
-       uF = IF(1138),
-       iF = IF(4470),
-       bF = IF(4461),
-       oF = IF(4476);
+     var Yb = Qb(4877),
+       Vb = Qb(4869),
+       Hb = Qb(40),
+       Sb = Qb(1179),
+       rb = Qb(4892),
+       fb = Qb(4886),
+       mb = Qb(4895);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L37` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L239) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L37)

```diff
-         files: (0, KF.u)(FF.files),
+         files: (0, Yb.p)(bb.files),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L61-L68` → after: `L263-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L263-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L263-L270) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L61-L68)

```diff
-         return IF && void 0 === FF.preset && await AF.e.removeItem(rF), IF
-       }))
-     }
- 
-     function JF(FF, cF) {
-       return zF((async () => {
-         const IF = await (0, bF.i)(!0);
-         return !(null !== IF && void 0 === IF.preset && !await AF.e.setItem(rF, IF)) && (null === FF ? (await MF(), !0) : fF(FF, cF))
+         return Qb && void 0 === bb.preset && await Hb.f.removeItem(Ab), Qb
+       }))
+     }
+ 
+     function ib(bb, Lb) {
+       return Tb((async () => {
+         const Qb = await (0, fb.f)(!0);
+         return !(null !== Qb && void 0 === Qb.preset && !await Hb.f.setItem(Ab, Qb)) && (null === bb ? (await Pb(), !0) : zb(bb, Lb))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L75-L76` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L277-L278) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L75-L76)

```diff
-         const IF = null !== (cF = await AF.e.getItem(rF)) && void 0 !== cF ? cF : null;
-         return null !== IF && await fF(IF, FF) ? (await AF.e.removeItem(rF), IF) : null
+         const Qb = null !== (Lb = await Hb.f.getItem(Ab)) && void 0 !== Lb ? Lb : null;
+         return null !== Qb && await zb(Qb, bb) ? (await Hb.f.removeItem(Ab), Qb) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L81` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L283) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L81)

```diff
-       return null !== (FF = await AF.e.getItem(rF)) && void 0 !== FF ? FF : null
+       return null !== (bb = await Hb.f.getItem(Ab)) && void 0 !== bb ? bb : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L86-L91` → after: `L288-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L288-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L288-L293) · [Before (L86-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L86-L91)

```diff
-         await AF.e.removeItem(rF)
-       }))
-     }
- 
-     function RF(FF, cF) {
-       return zF((async () => null === await (0, bF.i)(!0) && fF(FF, cF)))
+         await Hb.f.removeItem(Ab)
+       }))
+     }
+ 
+     function sb(bb, Lb) {
+       return Tb((async () => null === await (0, fb.f)(!0) && zb(bb, Lb)))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L95` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L297) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L95)

```diff
-       return zF((async () => JSON.stringify(await (0, bF.i)()) === JSON.stringify(FF) && (null === cF ? (await MF(), !0) : fF(cF, IF))))
+       return Tb((async () => JSON.stringify(await (0, fb.f)()) === JSON.stringify(bb) && (null === Lb ? (await Pb(), !0) : zb(Lb, Qb))))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L98` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L300) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L98)

```diff
-       const IF = await AF.e.setItem(bF.e, FF);
+       const Qb = await Hb.f.setItem(fb.c, bb);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L102` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L304) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L102)

```diff
-       await AF.e.removeItem(bF.e), AF.g.removeItem(uF.b)
+       await Hb.f.removeItem(fb.c), Hb.j.removeItem(Sb.e)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L144-L148` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L346-L350) · [Before (L144-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L144-L148)

```diff
-       return !(0, sF.i)(FF.manifest.apiVersion)
-     }
- 
-     function xF(FF) {
-       return GF ??= FF.HZ((0, oF.shaderPackTextures)()), GF
+       return !(0, Vb.h)(bb.manifest.apiVersion)
+     }
+ 
+     function pb(bb) {
+       return Fb ??= bb.o4((0, mb.shaderPackTextures)()), Fb
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L158` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L360) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L158)

```diff
-         TF(await (0, bF.i)(!0), FF)
+         Ib(await (0, fb.f)(!0), bb)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L164-L169` → after: `L366-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L366-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/162.js#L366-L371) · [Before (L164-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/162.js#L164-L169)

```diff
-         AF.g.removeItem(uF.b)
-       }))
-     }
- 
-     function TF(FF, cF) {
-       null !== FF && DF(FF, cF) && !(0, iF.shaderPackPresetTestStopsForcing)(FF) ? AF.g.setItem(uF.b, !0) : AF.g.removeItem(uF.b)
+         Hb.j.removeItem(Sb.e)
+       }))
+     }
+ 
+     function Ib(bb, Lb) {
+       null !== bb && Jb(bb, Lb) && !(0, rb.shaderPackPresetTestStopsForcing)(bb) ? Hb.j.setItem(Sb.e, !0) : Hb.j.removeItem(Sb.e)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L612) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/163.js#L4)

```diff
-   8479: (FF, cF, IF) => {
+   8637: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       loadPageShaderPackCompiler: () => GL
+     });
+     var Yb = {};
+     Qb.r(Yb), Qb.d(Yb, {
+       arb: () => Vb,
+       f4: () => Hb,
+       default: () => Wb,
+       lrb: () => Sb,
+       Nrb: () => rb,
+       initSync: () => yb,
+       Or: () => fb,
+       srb: () => mb,
+       xrb: () => Ab,
+       zrb: () => Fb,
+ ... (593 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/163.js#L614) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/163.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => sF
+       c: () => Sb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L11` → after: `L616-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L616-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/163.js#L616-L791) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L11)

```diff
-     var KF = IF(2811);
- 
-     function sF(FF) {
-       return KF.k.toBuffer(FF)
+     var Yb = Qb(2979),
+       Vb = Qb(6668),
+       Hb = Qb(6655);
+ 
+     function Sb(bb, Lb) {
+       const Qb = Object.prototype.hasOwnProperty.call(Vb.c, bb) ? Vb.c[bb]() : void 0;
+       if (void 0 !== Qb) return {
+         sha256: Qb,
+         onMismatch: () => {
+           (0, Hb.z)(bb, Lb)
+         },
+         onReloaded: () => {
+           (0, Hb.z)(bb, "reload")
+         }
+       };
+       throw new Yb.i(`${bb} has no release digest, so this build refuses it`)
+ ... (160 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4-L8` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L11) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L4-L8)

```diff
-   8493: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       BloxdDiscordSDK: () => BF,
-       DiscordLoginCancelledError: () => zF,
-       discordPopupTimeoutMs: () => YF
+   39127: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => vb,
+       h: () => LL,
+       k: () => Ub,
+       o: () => db,
+       s: () => Zb,
+       v: () => nb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L10-L22` → after: `L13-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L13-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L13-L42) · [Before (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L10-L22)

```diff
-     var KF = IF(727),
-       sF = IF(435),
-       AF = IF(1322),
-       uF = IF(1339),
-       iF = IF.n(uF),
-       bF = IF(1400),
-       oF = IF(49),
-       rF = IF(741),
-       GF = IF(2156),
-       kF = IF(1590),
-       QF = IF(1407);
-     const YF = 6e5;
-     class zF extends Error {
+     var Yb = Qb(2975),
+       Vb = Qb(2997),
+       Hb = Qb(8640),
+       Sb = Qb(6655),
+       rb = Qb(2988),
+       fb = Qb(2979),
+       mb = Qb(39132),
+       Ab = Qb(39135);
+     const Fb = Reflect.apply,
+       wb = "undefined" === typeof Worker ? void 0 : Worker,
+       Xb = wb?.prototype.postMessage,
+       Gb = wb?.prototype.terminate,
+       Tb = "undefined" === typeof EventTarget ? void 0 : EventTarget.prototype.addEventListener,
+       kb = "undefined" === typeof MessageEvent ? void 0 : Object.getOwnPropertyDescriptor(MessageEvent.prototype, "data")?.get,
+       ib = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(Uint8Array.prototype), "buffer").get,
+       ab = function() {
+ ... (14 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L24` → after: `L44-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L44-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L44-L59) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L24)

```diff
-         super(...arguments), this.name = AF.discordLoginCancelledErrorName
+         if (Nb()) try {
+           this.worker = zb(), Fb(Tb, this.worker, ["error", () => {
+             this.failed = !0
+           }])
+         } catch {
+           this.stop()
+         }
+       }
+       take() {
+         const bb = this.worker;
+         if (this.worker = null, null !== bb && this.failed) throw Fb(Gb, bb, []), new Error("it did not run");
+         return bb
+       }
+       stop() {
+         const bb = this.worker;
+         this.worker = null, null !== bb && Fb(Gb, bb, [])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L28-L97` → after: `L63-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L63-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L63-L142) · [Before (L28-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L28-L97)

```diff
-       constructor() {
-         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
-         const FF = new URL(this.discordRedirectUrl).origin;
-         window.addEventListener("message", (cF => {
-           var IF;
-           if (cF.origin !== FF || "oauth_authentication_discord" !== (null === (IF = cF.data) || void 0 === IF ? void 0 : IF.type)) return;
-           if ("string" !== typeof cF.data.code || !cF.data.code) return void this.failPopup(new zF("Discord authentication was cancelled on Discord"));
-           const KF = this.popupWindowPromiseResolve;
-           this.resetPopupState(), null === KF || void 0 === KF || KF(cF.data.code)
-         }))
-       }
-       resetPopupState() {
-         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
-       }
-       failPopup(FF) {
-         var cF;
- ... (54 more removed lines; see GitHub link above)
+       decoded;
+       worker;
+       reject;
+       constructor(bb, Lb, Qb, Yb, Hb) {
+         try {
+           this.worker = Hb?.take() ?? zb()
+         } catch (mb) {
+           throw lb = !0, new Error(`The zstd decoder's worker did not start: ${(0,rb.d)(mb)}`)
+         }
+         const Sb = this.worker;
+         this.decoded = (0, Vb.j)(((Lb, Vb) => {
+           this.reject = Vb;
+           const Hb = (bb, Lb) => {
+             Fb(Tb, Sb, [bb, Lb])
+           };
+           Hb("message", (bb => {
+ ... (64 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L99-L101` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L144) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L99-L101)

```diff
-           retries: 0
-         }, cF.getMetricsCookies()).catch(GF.d)), {
-           retries: 3
+           __proto__: null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L103-L111` → after: `L146-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L146-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L146-L220) · [Before (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L103-L111)

```diff
-         return oF.d.setItem(this.bloxdDiscordRefreshTokenKey, KF), IF
-       }
-       hasCurrentUser() {
-         const FF = oF.d.getItem(this.bloxdDiscordRefreshTokenKey);
-         return !(0, rF.y)(FF)
-       }
-       async getCurrentUser(FF) {
-         const cF = oF.d.getItem(this.bloxdDiscordRefreshTokenKey);
-         if (!cF) return null;
+         return bb
+       }(),
+       pb = function() {
+         try {
+           return "undefined" !== typeof WebAssembly && "function" === typeof WebAssembly.compileStreaming && void 0 !== Kb && (0, Sb.l)(Jb, "Response", !0) && (0, Sb.l)(eb, "ReadableStream", !0) && (0, Sb.l)(Kb.enqueue, "enqueue") && (0, Sb.l)(Kb.close, "close") && (0, Sb.l)(Kb.e … [truncated]
+         } catch {
+           return !1
+         }
+       }();
+     async function Mb(bb, Lb, Qb, Yb, Hb, Sb, mb) {
+       const Ab = new gb(Lb),
+         {
+           controller: Fb,
+           compiled: wb
+         } = function(bb) {
+           try {
+ ... (59 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L114` → after: `L223-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L223-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L223-L314) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L114)

```diff
-           const KF = await iF()((async () => {
+           Sb = await fetch(bb, {
+             signal: Qb
+           })
+         } catch (Mb) {
+           throw new Error(`Fetching ${bb} failed: ${(0,rb.d)(Mb)}`)
+         }
+         const {
+           ok: mb,
+           status: Ab,
+           body: Fb
+         } = function(bb, Lb) {
+           try {
+             const {
+               ok: bb,
+               status: Qb
+             } = Lb;
+ ... (76 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L116-L120` → after: `L316-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L316-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L316-L599) · [Before (L116-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L116-L120)

```diff
-               return await (0, AF.postJsonWithMetricsCookiesAndJsonResponse)(`${bF.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
-                 refreshToken: cF
-               }, {
-                 retries: 0
-               }, FF.getMetricsCookies())
+               const Qb = fetch(bb.href, {
+                   cache: "only-if-cached",
+                   mode: "same-origin",
+                   signal: Lb.signal
+                 }),
+                 Hb = await (0, Vb.q)([Qb, Yb]);
+               return !!Hb?.ok && ((0, fb.U)(Hb.body.cancel()), !0)
+             } catch {
+               return !1
+             } finally {
+               clearTimeout(Qb)
+             }
+           }(bb.url())) return Hb?.stop(), await async function(bb, Lb, Qb, Yb) {
+           let Vb = !1;
+           const Hb = Qb && {
+             sha256: Qb.sha256,
+ ... (268 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L122-L144` → after: `L601-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L601-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/164.js#L601-L679) · [Before (L122-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/164.js#L122-L144)

```diff
-               if (JF(IF)) throw new(iF().AbortError)(IF);
-               (0, GF.d)(IF)
-             }
-           }), {
-             retries: 3
-           });
-           IF = KF.accessToken, oF.d.setItem(this.bloxdDiscordRefreshTokenKey, KF.refreshToken)
-         } catch (KF) {
-           if (JF(KF)) return oF.d.removeItem(this.bloxdDiscordRefreshTokenKey), null;
-           if ((0, GF.b)(KF)) throw KF;
-           return console.error("Failed to refresh Discord access token:", KF), null
-         }
-         return {
-           accessToken: IF
-         }
-       }
- ... (7 more removed lines; see GitHub link above)
+               console.warn(`Bloxd wasm: ${Qb} didn't download for the HTTP cache: its next load takes its copy again: ${(0,Yb.d)(Lb)}`), bb.failed++;
+               continue
+             }
+             Sb.delete(Qb), (0, Hb.m)(rb, fb), bb.downloaded++
+           } return bb
+       }().finally((() => {
+         rb = null
+       })), rb
+     }
+   },
+   39135: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Fb,
+       i: () => Tb,
+       j: () => Xb,
+       k: () => wb,
+ ... (63 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4-L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4-L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L2537) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L4)

```diff
-   8501: (FF, cF, IF) => {
+   36592: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => rb,
+       e: () => Sb
+     });
+     var Yb = Qb(954),
+       Vb = Qb(802),
+       Hb = Qb(36601);
+ 
+     function Sb() {
+       var bb, Lb, Qb;
+       return null !== (bb = (0, Yb.m)(null !== (Lb = null === (Qb = (0, Vb.n)()) || void 0 === Qb ? void 0 : Qb.renderer) && void 0 !== Lb ? Lb : null, (0, Vb.j)())) && void 0 !== bb ? bb : "unknown"
+     }
+ 
+     function rb(bb, Lb, Qb, Yb, Vb) {
+       const Sb = null === Lb ? "untimed" : `${Math.round(Lb)} ms`;
+ ... (2518 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L9-L11` → after: `L2543-L3307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2543-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L2543-L3307) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L9-L11)

```diff
-     var KF = IF(120);
-     const sF = "AW-16469618203",
-       AF = !(0, KF.isMobileApp)();
+     var Yb = Qb(40);
+     const Vb = "wasmJoinWarm",
+       Hb = 8,
+       Sb = 64;
+ 
+     function rb(bb) {
+       return "number" === typeof bb && Number.isInteger(bb) && bb >= 0 && bb <= 4294967295
+     }
+ 
+     function fb(bb) {
+       if ("object" !== typeof bb || null === bb) return !1;
+       const {
+         game: Lb,
+         codes: Qb
+       } = bb;
+       return "string" === typeof Lb && "" !== Lb && Array.isArray(Qb) && Qb.every(rb)
+ ... (749 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L13-L14` → after: `L3309-L3310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3309-L3310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3309-L3310) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L13-L14)

```diff
-     function uF() {
-       AF && window.gtag("config", sF)
+     function mb(bb) {
+       return bb instanceof Error ? bb : void 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L17-L20` → after: `L3313-L3314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3313-L3314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3313-L3314) · [Before (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L17-L20)

```diff
-     function iF() {
-       AF && (window.gtag ? window.gtag("event", "conversion", {
-         send_to: `${sF}/ipUBCJKWoJUZEJvcqa09`
-       }) : console.error("window.gtag not defined"))
+     function Ab(bb, Lb) {
+       return "lost" !== bb && "frames_refused" !== bb ? {} : (0, Yb.s)("frames_refused" === bb ? bb : null === Lb || void 0 === Lb ? void 0 : Lb.reason, null === Lb || void 0 === Lb ? void 0 : Lb.message)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L23-L33` → after: `L3317-L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3317-L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3317-L3440) · [Before (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L23-L33)

```diff
-   8496: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       BloxdFirebaseSdk: () => QF
-     });
-     var KF = IF(1384),
-       sF = IF(4580),
-       AF = IF(8501),
-       uF = IF(128),
-       iF = IF(120),
-       bF = IF(1967),
-       oF = IF(2482);
+   39425: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       C: () => Eb,
+       D: () => Bb,
+       e: () => ob,
+       i: () => eb,
+       l: () => Jb,
+       n: () => gb,
+       p: () => lb,
+       r: () => ab,
+       v: () => Mb,
+       y: () => Ob
+     });
+     var Yb = Qb(6817),
+       Vb = Qb(39429),
+       Hb = Qb(36601);
+ ... (108 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L35-L40` → after: `L3442-L3447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3442-L3447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3442-L3447) · [Before (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L35-L40)

```diff
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+       1280: "invalid enum",
+       1281: "invalid value",
+       1282: "invalid operation",
+       1285: "out of memory",
+       1286: "invalid framebuffer operation",
+       37442: "context lost"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L42-L65` → after: `L3449-L3463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3449-L3463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3449-L3463) · [Before (L42-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L42-L65)

```diff
-     var GF = IF(2065),
-       kF = IF(2004);
-     class QF {
-       constructor() {}
-       static async setup() {
-         try {
-           return await QF.setupInternal()
-         } catch (FF) {
-           return console.error("Failed to setup Firebase SDK:", FF), null
-         }
-       }
-       static async setupInternal() {
-         const FF = await Promise.all([IF.e(330), IF.e(329)]).then((() => IF(43960))),
-           cF = await Promise.all([IF.e(330), IF.e(331)]).then((() => IF(43994))),
-           YF = await Promise.all([IF.e(330), IF.e(332)]).then((() => IF(43997))),
-           zF = FF.initializeApp({
- ... (8 more removed lines; see GitHub link above)
+ 
+     function pb(bb, Lb) {
+       var Qb;
+       return null !== (Qb = bb[Lb]) && void 0 !== Qb ? Qb : (0, Hb.b)(Lb)
+     }
+ 
+     function Mb() {
+       return (0, Hb.b)((0, Vb.d)())
+     }
+ 
+     function ob(bb, Lb) {
+       switch (bb) {
+         case Yb.n.RenderSceneRowNotDrawn:
+           return {
+             words: ` ${pb(Nb,Lb)}`, instance: String(Lb), group: String(bb)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L67-L97` → after: `L3465-L3471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3465-L3471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3465-L3471) · [Before (L67-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L67-L97)

```diff
-         cF.setUserProperties(BF, JF);
-         const SF = YF.initializeAuth(zF, {
-           persistence: [YF.indexedDBLocalPersistence, YF.browserLocalPersistence, YF.browserSessionPersistence],
-           popupRedirectResolver: (0, iF.isMobileApp)() ? void 0 : YF.browserPopupRedirectResolver
-         });
-         YF.useDeviceLanguage(SF);
-         const VF = new YF.GoogleAuthProvider;
-         VF.setCustomParameters({
-           prompt: "select_account"
-         });
-         const tF = new YF.OAuthProvider(KF.j[KF.d.APPLE]),
-           RF = new YF.OAuthProvider(KF.j[KF.d.MICROSOFT]);
-         RF.setCustomParameters({
-           prompt: "select_account",
-           tenant: "consumers"
-         });
- ... (15 more removed lines; see GitHub link above)
+         case Yb.n.RenderChunkMeshNotDrawn: {
+           const Qb = 0 === (128 & Lb) ? "" : " shortage",
+             Yb = Lb >>> 8;
+           return {
+             words: ` ${pb(sb,127&Lb)}${Qb}${0===Yb?"":` kind ${(0,Hb.b)(Yb)}`}`,
+             instance: String(Lb),
+             group: String(bb)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L99-L100` → after: `L3473-L3490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3473-L3490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3473-L3490) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L99-L100)

```diff
-           onIdTokenChanged(FF) {
-             YF.onIdTokenChanged(SF, FF)
+         }
+         case Yb.n.RenderInternal: {
+           const Qb = pb(ib, 255 & Lb),
+             Yb = Lb >>> 8 & 255;
+           if (0 === Yb) {
+             const Yb = ab(bb, Lb);
+             return null !== Yb ? {
+               words: ` ${Qb}`,
+               instance: String(Lb),
+               group: "model pack retry",
+               gpuDetails: {
+                 modelPackRetry: Yb
+               }
+             } : {
+               words: ` ${Qb}`,
+               instance: String(Lb),
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L102-L103` → after: `L3492-L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3492-L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3492-L3501) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L102-L103)

```diff
-           canSignIn() {
-             return !0
+           const Vb = pb(Xb, Yb),
+             Sb = Lb >>> 16;
+           return {
+             words: ` ${Qb} ${Vb} program ${(0,Hb.b)(Sb)}`,
+             instance: `${Qb} ${Vb} ${Sb}`,
+             group: Gb(Yb, Vb, Qb),
+             gpuDetails: {
+               programFailure: Vb,
+               program: String(Sb)
+             }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L105-L108` → after: `L3503-L3518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3503-L3518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3503-L3518) · [Before (L105-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L105-L108)

```diff
-           async signInWithPopup(FF) {
-             var cF;
-             const IF = await YF.signInWithPopup(SF, pF[FF]);
-             return null !== (cF = null === IF || void 0 === IF ? void 0 : IF.user) && void 0 !== cF ? cF : null
+         }
+         case Yb.n.RenderSerialLinks: {
+           if (eb(bb, Lb)) {
+             const bb = function(bb) {
+               const Lb = (Lb, Qb) => (0, Hb.b)(bb >>> Lb & (1 << Qb) - 1),
+                 Qb = bb >>> 30 & 1 ? " restored" : "";
+               return `link census ${Pb[15&bb]} linked ${Lb(22,8)} failed ${Lb(4,6)} retried ${Lb(10,6)} fallback ${Lb(16,6)}${Qb}`
+             }(Lb);
+             return {
+               words: ` ${bb}`,
+               instance: String(15 & Lb),
+               group: "link census",
+               gpuDetails: {
+                 linkCensus: bb
+               }
+             }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L110-L116` → after: `L3520-L3527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3520-L3527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3520-L3527) · [Before (L110-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L110-L116)

```diff
-           async getCurrentUser(FF) {
-             const cF = SF.currentUser;
-             if (!cF) return null;
-             const {
-               signInProvider: IF
-             } = await cF.getIdTokenResult(!1);
-             return IF === KF.j[FF] ? cF : null
+           const Qb = pb(zb, Lb);
+           return {
+             words: ` ${Qb}`,
+             instance: String(Lb),
+             group: String(bb),
+             gpuDetails: {
+               serialLinks: Qb
+             }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L118-L119` → after: `L3529-L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3529-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3529-L3594) · [Before (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L118-L119)

```diff
-           async signOut(FF) {
-             null !== await this.getCurrentUser(FF) && await YF.signOut(SF)
+         }
+         case Yb.n.RenderGlErrorAfterRestore: {
+           const Qb = pb(Kb, 65535 & Lb),
+             Yb = Lb >>> 16,
+             Vb = 65535 !== Yb;
+           return {
+             words: ` ${Qb}${Vb?` program ${(0,Hb.b)(Yb)}`:""}`,
+             instance: String(Lb),
+             group: String(bb),
+             gpuDetails: Vb ? {
+               glError: Qb,
+               program: String(Yb)
+             } : {
+               glError: Qb
+             }
+           }
+ ... (50 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L122-L128` → after: `L3634-L3718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3634-L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3634-L3718) · [Before (L122-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L122-L128)

```diff
-         async function MF(FF, cF) {
-           const IF = await bF.appBridge.request(`${FF}.${cF}`, {});
-           if (null === IF) return null;
-           const KF = "google" === FF ? YF.GoogleAuthProvider.credential(IF.idToken) : tF.credential({
-             idToken: IF.idToken
-           });
-           return (await YF.signInWithCredential(SF, KF)).user
+       }(), rb
+     }
+ 
+     function mb(bb) {
+       const Lb = (0, Vb.pageOperatingSystem)();
+       return null === Lb ? null : function(bb, Lb, Qb) {
+         const Vb = "software_adapter" === bb.reason ? null : bb.adapter,
+           Hb = null === Vb || "" === Vb.vendor ? null : (0, Yb.i)(Vb.vendor, Vb.architecture);
+         return null !== Hb && "other_intel" !== Hb ? Hb : Sb.has(Lb) ? null : Qb()
+       }(bb, Lb, fb)
+     }
+   },
+   39514: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => kb,
+       f: () => sb
+ ... (69 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L130-L132` → after: `L3720-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3720-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3720-L3733) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L130-L132)

```diff
-         class eF extends QF {
-           setUserProperties(FF) {
-             cF.setUserProperties(BF, FF)
+         return this.refused || this.failedPolicies.has(Lb) ? Tb : null
+       }
+       runsInJoinedGame() {
+         return this.joined && !this.offInThisGame
+       }
+       reachInJoinedGame() {
+         var bb;
+         return this.runsInJoinedGame() && "active" === (null === (bb = this.loaded) || void 0 === bb ? void 0 : bb.status) ? function(bb, Lb) {
+           const Qb = bb.filter((bb => (0, Yb.o)([bb], Lb))),
+             Vb = bb => Qb.some((Lb => Lb[bb]));
+           return {
+             sceneDepth: Vb("sceneDepth"),
+             sunShadow: Vb("sunShadow"),
+             airShadow: Vb("airShadow")
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L134-L135` → after: `L3735-L3745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3735-L3745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3735-L3745) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L134-L135)

```diff
-           onIdTokenChanged(FF) {
-             YF.onIdTokenChanged(SF, FF)
+         }(this.loaded.pack.variants, this.policy) : null
+       }
+       couldntRunInJoinedGame() {
+         return this.couldntRun
+       }
+       playable() {
+         if (this.joined && !this.playing)
+           if (this.playing = !0, this.failedWhileJoining) this.fail(Tb);
+           else {
+             null !== this.couldntRun ? this.notify(Hb.d, this.couldntRun) : this.offInThisGame && this.notify("shaderPack:offInThisGame");
+             for (const [bb, Lb] of this.fallbackPolicies) Lb.has(this.policy) && this.notifyFallback(bb)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L137-L138` → after: `L3747-L3754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3747-L3754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3747-L3754) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L137-L138)

```diff
-           canSignIn(FF) {
-             return null !== (0, oF.e)(FF)
+       }
+       leave() {
+         this.game++, this.joined = !1, this.playing = !1, this.failedWhileJoining = !1, this.offInThisGame = !1, this.couldntRun = null, this.notified.clear()
+       }
+       coreErrors(bb) {
+         for (const {
+             code: Lb,
+             detail: Qb
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L140-L147` → after: `L3756-L3771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3756-L3771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3756-L3771) · [Before (L140-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L140-L147)

```diff
-           async signInWithPopup(FF) {
-             const cF = (0, oF.e)(FF);
-             if (null === cF) return console.warn(`The app can't sign in with ${FF}; check canSignIn first`), null;
-             try {
-               return await MF(cF, "signIn")
-             } catch (IF) {
-               if (IF instanceof kF.d && "timeout" === IF.code) return null;
-               throw (0, GF.reportClientError)("login_failed", IF, `app_${cF}`), IF
+           of bb) {
+           if (Lb !== Sb.n.RenderShaderPackNotRun) continue;
+           const bb = 255 & Qb;
+           switch (bb) {
+             case Fb:
+               this.refused = !0, this.failed();
+               break;
+             case wb:
+               this.failedPolicies.add(this.policy), this.failed();
+               break;
+             case Xb:
+             case Gb: {
+               const Lb = bb === Gb ? "sky" : "model";
+               let Qb = this.fallbackPolicies.get(Lb);
+               Qb || (Qb = new Set, this.fallbackPolicies.set(Lb, Qb)), Qb.add(this.policy), this.playing && this.notifyFallback(Lb);
+               break
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L150-L163` → after: `L3774-L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L3774-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L3774-L3996) · [Before (L150-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L150-L163)

```diff
-           async getCurrentUser(FF) {
-             const cF = SF.currentUser;
-             if (cF) {
-               const {
-                 signInProvider: IF
-               } = await cF.getIdTokenResult(!1);
-               if (IF === KF.j[FF]) return cF
-             }
-             const IF = (0, oF.e)(FF);
-             if (null === IF) return null;
-             try {
-               return await MF(IF, "getCurrentUser")
-             } catch (sF) {
-               return console.error(`Failed to get the current ${FF} user from the app:`, sF), null
+         }
+       }
+       failed() {
+         this.joined && !this.offInThisGame && (this.playing ? this.fail(Tb) : this.failedWhileJoining = !0)
+       }
+       fail(bb) {
+         const Lb = this.replayGame !== this.game;
+         this.leave(), this.deps.failInGame(bb, Lb)
+       }
+       notifyFallback(bb) {
+         this.notified.has(bb) || (this.notified.add(bb), this.notify(Hb.j[bb].notice))
+       }
+       notify(bb, Lb) {
+         const Qb = this.game;
+         this.deps.notify(bb, (() => Qb === this.game && this.joined), Lb)
+       }
+ ... (207 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L166-L176` → after: `L4005-L4060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4005-L4060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L4005-L4060) · [Before (L166-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L166-L176)

```diff
-           async signOut(FF) {
-             const cF = (0, oF.e)(FF);
-             null !== cF && bF.appBridge.request(`${cF}.signOut`, {}).catch((cF => {
-               console.error(`Failed to sign out of ${FF} in the app:`, cF)
-             }));
-             const IF = SF.currentUser;
-             if (IF) {
-               const {
-                 signInProvider: cF
-               } = await IF.getIdTokenResult(!1);
-               cF === KF.j[FF] && await YF.signOut(SF)
+         }))),
+         Sb = Vb.filter((bb => null !== bb)),
+         rb = new Uint32Array(2 * Sb.length);
+       Sb.forEach(((bb, Lb) => {
+         let {
+           texture: Qb
+         } = bb;
+         rb[2 * Lb] = Qb.width, rb[2 * Lb + 1] = Qb.height
+       }));
+       return {
+         handOver: {
+           names: Sb.map((bb => {
+             let {
+               name: Lb
+             } = bb;
+             return Lb
+ ... (40 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L180` → after: `L4437-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4437-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/165.js#L4437-L4531) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/165.js#L180)

```diff
-         return (0, iF.isMobileApp)() ? (await bF.appBridge.ready, new eF) : new fF
+       }))
+     }
+   },
+   39531: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       B: () => fb,
+       F: () => Sb,
+       I: () => lb,
+       M: () => kb,
+       Q: () => ib,
+       S: () => ab,
+       d: () => Vb,
+       h: () => Yb,
+       i: () => Tb,
+       m: () => Xb,
+       n: () => Nb,
+ ... (79 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   8504: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       BloxdDiscordActivitySdk: () => fF
+   8654: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => eb,
+       f: () => Kb,
+       i: () => Pb,
+       k: () => zb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L49` → after: `L11-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L11-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/166.js#L11-L164) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L49)

```diff
-     var KF = IF(8506),
-       sF = IF(435),
-       AF = IF(741),
-       uF = IF(2029),
-       iF = IF(1582),
-       bF = IF(26),
-       oF = IF(1407),
-       rF = IF(144),
-       GF = IF(1393),
-       kF = IF(1442),
-       QF = IF(3671);
-     const YF = {
-         Minigames: "Playing",
-         Puzzle: "Solving",
-         Escape: "Escaping",
-         Parkour: "Parkouring",
- ... (26 more removed lines; see GitHub link above)
+     var Yb = Qb(8663);
+     const Vb = 8,
+       Hb = 3,
+       Sb = 1,
+       rb = 2,
+       fb = 4,
+       mb = 8,
+       Ab = 16,
+       Fb = 32,
+       wb = 64,
+       Xb = 128,
+       Gb = 256,
+       Tb = 512,
+       kb = 1024,
+       ib = 2048,
+       ab = 16384,
+ ... (138 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L52-L89` → after: `L167-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L167-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/166.js#L167-L217) · [Before (L52-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/166.js#L52-L89)

```diff
-         goalRush: "Playing",
-         heroesvbrainrots: "Battling",
-         hideseek: "Playing",
-         bingo: "Playing"
-       };
-     async function BF() {
-       const FF = (0, iF.e)(),
-         {
-           verb: cF,
-           title: IF
-         } = await async function(FF) {
-           var cF;
-           const IF = "Playing";
-           if ((0, AF.y)(FF)) return {
-             verb: IF,
-             title: "Bloxd"
- ... (22 more removed lines; see GitHub link above)
+         texture: 14,
+         sampler: 15
+       },
+       Fb = 256,
+       wb = "BloxdPackInputs",
+       Xb = "bloxdPackInputs",
+       Gb = [{
+         name: "seconds",
+         type: "f32",
+         offset: 0
+       }, {
+         name: "lit",
+         type: "u32",
+         offset: 4
+       }, {
+         name: "renderOffset",
+ ... (35 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L91-L151` → after: `L219-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L219-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/166.js#L219-L266) · [Before (L91-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/166.js#L91-L151)

```diff
-     }
-     var JF = IF(267);
-     class SF {
-       constructor(FF, cF, IF) {
-         this.fetchCount = FF, this.subscribeToCount = cF, this.onChange = IF, this.count = null
-       }
-       async start() {
-         this.subscribeToCount((FF => {
-           this.set(FF)
-         })).catch((FF => {
-           console.error("Failed to follow the Discord Activity's participants:", FF)
-         }));
-         try {
-           const FF = await this.fetchCount();
-           null === this.count && (this.count = FF)
-         } catch (FF) {
- ... (45 more removed lines; see GitHub link above)
+       return bb
+     }
+ 
+     function ab(bb, Lb) {
+       const Qb = new DataView(bb, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, Tb),
+         [Yb, Vb, Hb, Sb, rb, fb] = Gb;
+       Qb.setFloat32(Yb.offset, Lb.seconds, !0), Qb.setUint32(Vb.offset, Lb.lit ? 1 : 0, !0);
+       for (let mb = 0; mb < 3; mb++) Qb.setInt32(Hb.offset + 4 * mb, Lb.renderOffset[mb], !0), Qb.setFloat32(Sb.offset + 4 * mb, Lb.sunDirection[mb], !0), Qb.setFloat32(rb.offset + 4 * mb, Lb.eyePosition[mb], !0), Qb.setFloat32(fb.offset + 4 * mb, Lb.shadowDirection[mb], !0)
+     }
+ 
+     function lb(bb) {
+       const Lb = new Uint32Array(Math.max(1, bb.length));
+       return bb.forEach(((bb, Qb) => {
+         let {
+           id: Yb,
+           rotation: Vb
+ ... (32 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L153-L347` → after: `L268-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L268-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/166.js#L268-L313) · [Before (L153-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/166.js#L153-L347)

```diff
-         let cF = !1;
-         setTimeout((() => {
-           cF || (console.warn("Discord SDK took too long to initialize"), (0, uF.reloadBloxd)())
-         }), 15e3), await FF.ready(), cF = !0;
-         const IF = new fF(FF);
-         return IF.isMobilePlatform() ? (IF.applyDiscordSafeAreaNotch(), window.addEventListener("resize", (() => {
-           IF.applyDiscordSafeAreaNotch()
-         }))) : await IF.encourageHardwareAcceleration(), IF
-       }
-       async encourageHardwareAcceleration() {
-         try {
-           const {
-             enabled: FF
-           } = await tF("encourageHardwareAcceleration", this.discordSdk.commands.encourageHardwareAcceleration());
-           FF || console.warn("Hardware acceleration not enabled in the Discord client")
-         } catch (FF) {
- ... (179 more removed lines; see GitHub link above)
+       return bb
+     }
+ 
+     function fb(bb) {
+       return `${bb.strict?"strict":"allow"}.${bb.program}`
+     }
+ 
+     function mb(bb) {
+       return !bb.hooks.vertex && !bb.hooks.surface && !bb.hooks.light
+     }
+ 
+     function Ab(bb, Lb) {
+       return "off" !== Lb && (null === bb || bb.some((bb => bb.key.strict === ("strict" === Lb) && !mb(bb))))
+     }
+   },
+   56716: (bb, Lb, Qb) => {
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L3979` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L32) · [Before (L4-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L3979)

```diff
-   8506: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => XA,
-       c: () => WI,
-       d: () => wI
-     });
-     var KF = {};
-     IF.r(KF), IF.d(KF, {
-       d: () => yK,
-       l: () => OK,
-       h: () => HK,
-       m: () => DK,
-       o: () => eK,
-       p: () => os,
-       t: () => aK,
-       r: () => qK,
- ... (3960 more removed lines; see GitHub link above)
+   8682: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       forgetOwnShaderPack: () => Nb,
+       forgetShaderPackActiveHint: () => jb,
+       isOtherApiVersion: () => Kb,
+       isShaderPackActive: () => Jb,
+       loadOwnShaderPack: () => lb,
+       pageShaderPackValidationVersion: () => pb,
+       reconcileStoredShaderPackHint: () => ob,
+       removeShaderPack: () => gb,
+       replaceShaderPack: () => xb,
+       restoreOwnShaderPack: () => ab,
+       saveShaderPack: () => kb,
+       saveShaderPackIfNone: () => sb,
+       shaderPackNeedsCheck: () => Mb,
+       storedPackOutcome: () => eb,
+ ... (13 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L3982-L3986` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L35-L41) · [Before (L3982-L3986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L3982-L3986)

```diff
-       let KF = 0;
-       for (let sF = 0; sF < IF; sF++) {
-         const IF = FF[cF + sF];
-         if (void 0 === IF) break;
-         KF += IF * 16 ** sF
+       return {
+         manifest: bb.manifest,
+         files: (0, Yb.p)(bb.files),
+         validation: Lb,
+         ...Qb && {
+           listing: Qb
+         }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L3992-L4054` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L46-L49) · [Before (L3992-L4054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L3992-L4054)

```diff
-       const cF = [];
-       for (let IF = 0; IF < FF.length; IF++) {
-         let KF = Number(FF[IF]);
-         for (let FF = 0; KF || FF < cF.length; FF++) KF += 10 * (cF[FF] || 0), cF[FF] = KF % 16, KF = (KF - cF[FF]) / 16
-       }
-       return cF
-     }
-     class HI {
-       static fromString(FF) {
-         return new HI(function(FF) {
-           const cF = lI(FF),
-             IF = Array(4);
-           for (let KF = 0; KF < 4; KF++) IF[3 - KF] = yI(cF, 4 * KF, 4);
-           return IF
-         }(FF), FF)
-       }
- ... (47 more removed lines; see GitHub link above)
+       return Object.keys(bb.files).map((Lb => ({
+         path: Lb,
+         source: bb.files[Lb]
+       })))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4056-L4190` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L51) · [Before (L4056-L4190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L4056-L4190)

```diff
-     const OI = function() {
-       try {
-         return BigInt, !0
-       } catch (FF) {
-         return !1
-       }
-     }();
-     OI && null == BigInt.prototype.toJSON && (BigInt.prototype.toJSON = function() {
-       return this.toString()
-     });
-     const UI = {},
-       hI = OI ? function(FF) {
-         return BigInt(FF)
-       } : function(FF) {
-         return FF instanceof HI ? FF : ("number" === typeof FF && (FF = FF.toString()), null != UI[FF] || (UI[FF] = HI.fromString(FF)), UI[FF])
-       },
- ... (119 more removed lines; see GitHub link above)
+     let Gb = Promise.resolve();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4193-L4200` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L54-L55) · [Before (L4193-L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L4193-L4200)

```diff
-       return LI((cF => {
-         var IF;
-         const [KF] = null !== (IF = Object.entries(FF).find((FF => {
-           let [, IF] = FF;
-           return IF === cF
-         }))) && void 0 !== IF ? IF : [];
-         return null != cF && void 0 === KF ? FF.UNHANDLED : cF
-       }), wc().or(Ec()))
+       const Lb = Gb.then(bb);
+       return Gb = Lb.catch((() => {})), Lb
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4203-L4208` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L58-L62) · [Before (L4203-L4208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L4203-L4208)

```diff
-     function cK(FF) {
-       const cF = Zc().transform((cF => {
-         const IF = FF.safeParse(cF);
-         return IF.success ? IF.data : FF._def.defaultValue()
-       }));
-       return cF.overlayType = FF, cF
+     function kb(bb, Lb) {
+       return Tb((async () => {
+         const Qb = await zb(bb, Lb);
+         return Qb && void 0 === bb.preset && await Hb.f.removeItem(Ab), Qb
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5167-L5243` → after: `L65-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L65-L69) · [Before (L5167-L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5167-L5243)

```diff
-     function ms(FF) {
-       let {
-         cmd: cF,
-         data: IF
-       } = FF;
-       switch (cF) {
-         case DK.AUTHORIZE:
-           return ps.parse(IF);
-         case DK.CAPTURE_SHORTCUT:
-           return as.parse(IF);
-         case DK.ENCOURAGE_HW_ACCELERATION:
-           return ls.parse(IF);
-         case DK.GET_CHANNEL:
-           return es.parse(IF);
-         case DK.GET_CHANNELS:
-           return Ds.parse(IF);
- ... (61 more removed lines; see GitHub link above)
+     function ib(bb, Lb) {
+       return Tb((async () => {
+         const Qb = await (0, fb.f)(!0);
+         return !(null !== Qb && void 0 === Qb.preset && !await Hb.f.setItem(Ab, Qb)) && (null === bb ? (await Pb(), !0) : zb(bb, Lb))
+       }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5266-L5275` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L73-L77) · [Before (L5266-L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5266-L5275)

```diff
-       const cF = Zs.parse(FF);
-       return null != cF.evt ? cF.evt === Qs ? Bs.parse(cF) : function(FF) {
-         const cF = FF.evt;
-         if (!(cF in Ys)) throw new Error(`Unrecognized event type ${FF.evt}`);
-         return ts[cF].payload.parse(FF)
-       }(Vs.parse(cF)) : function(FF) {
-         return Object.assign(Object.assign({}, FF), {
-           data: ms(FF)
-         })
-       }(hs.passthrough().parse(cF))
+       return Tb((async () => {
+         var Lb;
+         const Qb = null !== (Lb = await Hb.f.getItem(Ab)) && void 0 !== Lb ? Lb : null;
+         return null !== Qb && await zb(Qb, bb) ? (await Hb.f.removeItem(Ab), Qb) : null
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5277-L5291` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L79-L81) · [Before (L5277-L5291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5277-L5291)

```diff
- 
-     function ws(FF, cF, IF) {
-       let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {};
-       const sF = LK.extend({
-         cmd: tI(cF),
-         data: IF
-       });
-       return async IF => {
-         const AF = await FF({
-           cmd: cF,
-           args: IF,
-           transfer: KF(IF)
-         });
-         return sF.parse(AF).data
-       }
+     async function lb() {
+       var bb;
+       return null !== (bb = await Hb.f.getItem(Ab)) && void 0 !== bb ? bb : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5294-L5308` → after: `L84-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L84-L87) · [Before (L5294-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5294-L5308)

```diff
-     function Es(FF) {
-       let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const IF = MK[FF].response,
-         KF = LK.extend({
-           cmd: tI(FF),
-           data: IF
-         });
-       return IF => async sF => {
-         const AF = await IF({
-           cmd: FF,
-           args: sF,
-           transfer: cF(sF)
-         });
-         return KF.parse(AF).data
-       }
+     function Nb() {
+       return Tb((async () => {
+         await Hb.f.removeItem(Ab)
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5310-L5399` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L89-L91) · [Before (L5310-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5310-L5399)

```diff
-     const gs = FF => ws(FF, DK.AUTHORIZE, ps),
-       Ws = FF => ws(FF, DK.CAPTURE_LOG, Rs),
-       vs = FF => ws(FF, DK.ENCOURAGE_HW_ACCELERATION, ls),
-       FA = FF => ws(FF, DK.GET_CHANNEL, es),
-       cA = FF => ws(FF, DK.GET_ENTITLEMENTS_EMBEDDED, Ts),
-       IA = FF => ws(FF, DK.GET_SKUS_EMBEDDED, Ps),
-       KA = FF => ws(FF, DK.GET_CHANNEL_PERMISSIONS, Hs),
-       sA = FF => ws(FF, DK.GET_PLATFORM_BEHAVIORS, Us),
-       AA = FF => ws(FF, DK.OPEN_EXTERNAL_LINK, Os),
-       uA = FF => ws(FF, DK.OPEN_INVITE_DIALOG, Rs);
-     yK.qQ({
-       state: !0,
-       state_url: !0,
-       details: !0,
-       details_url: !0,
-       timestamps: !0,
- ... (74 more removed lines; see GitHub link above)
+ 
+     function sb(bb, Lb) {
+       return Tb((async () => null === await (0, fb.f)(!0) && zb(bb, Lb)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5411-L5424` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L95) · [Before (L5411-L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5411-L5424)

```diff
-       if (CA.randomUUID && !cF && !FF) return CA.randomUUID();
-       const KF = (FF = FF || {}).random ?? FF.rng?.() ?? function() {
-         if (!xA) {
-           if ("undefined" === typeof crypto || !crypto.getRandomValues) throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
-           xA = crypto.getRandomValues.bind(crypto)
-         }
-         return xA(aA)
-       }();
-       if (KF.length < 16) throw new Error("Random bytes length must be >= 16");
-       return KF[6] = 15 & KF[6] | 64, KF[8] = 63 & KF[8] | 128,
-         function(FF) {
-           let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-           return (qA[FF[cF + 0]] + qA[FF[cF + 1]] + qA[FF[cF + 2]] + qA[FF[cF + 3]] + "-" + qA[FF[cF + 4]] + qA[FF[cF + 5]] + "-" + qA[FF[cF + 6]] + qA[FF[cF + 7]] + "-" + qA[FF[cF + 8]] + qA[FF[cF + 9]] + "-" + qA[FF[cF + 10]] + qA[FF[cF + 11]] + qA[FF[cF + 12]] + qA[FF[cF + 13] … [truncated]
-         }(KF)
+       return Tb((async () => JSON.stringify(await (0, fb.f)()) === JSON.stringify(bb) && (null === Lb ? (await Pb(), !0) : zb(Lb, Qb))))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5426-L5623` → after: `L97-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L97-L99) · [Before (L5426-L5623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5426-L5623)

```diff
-     var TA;
-     ! function(FF) {
-       FF[FF.HANDSHAKE = 0] = "HANDSHAKE", FF[FF.FRAME = 1] = "FRAME", FF[FF.CLOSE = 2] = "CLOSE", FF[FF.HELLO = 3] = "HELLO"
-     }(TA || (TA = {}));
-     const dA = new Set("undefined" === typeof window ? [] : [window.location.origin, "https://discord.com", "https://discordapp.com", "https://ptb.discord.com", "https://ptb.discordapp.com", "https://canary.discord.com", "https://canary.discordapp.com", "https://staging.discord.c … [truncated]
-     class XA {
-       getTransfer(FF) {
-         var cF;
-         switch (FF.cmd) {
-           case DK.SUBSCRIBE:
-           case DK.UNSUBSCRIBE:
-             return;
-           default:
-             return null !== (cF = FF.transfer) && void 0 !== cF ? cF : void 0
-         }
-       }
- ... (182 more removed lines; see GitHub link above)
+     async function zb(bb, Lb) {
+       const Qb = await Hb.f.setItem(fb.c, bb);
+       return Qb && Ib(bb, Lb), Qb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5625-L5648` → after: `L101-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L101-L102) · [Before (L5625-L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5625-L5648)

```diff
-     var yA, lA = 1e9,
-       HA = !0,
-       OA = "[DecimalError] ",
-       UA = OA + "Invalid argument: ",
-       hA = OA + "Exponent out of range: ",
-       mA = Math.floor,
-       nA = Math.pow,
-       ZA = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
-       jA = 1e7,
-       NA = 9007199254740991,
-       wA = mA(1286742750677284.5),
-       EA = {};
- 
-     function gA(FF, cF) {
-       var IF, KF, sF, AF, uF, iF, bF, oF, rF = FF.constructor,
-         GF = rF.precision;
- ... (8 more removed lines; see GitHub link above)
+     async function Pb() {
+       await Hb.f.removeItem(fb.c), Hb.j.removeItem(Sb.e)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5651-L5652` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L105-L106) · [Before (L5651-L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5651-L5652)

```diff
-     function WA(FF, cF, IF) {
-       if (FF !== ~~FF || FF < cF || FF > IF) throw Error(UA + FF)
+     function gb() {
+       return Tb(Pb)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5655-L5664` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L109-L110) · [Before (L5655-L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5655-L5664)

```diff
-     function vA(FF) {
-       var cF, IF, KF, sF = FF.length - 1,
-         AF = "",
-         uF = FF[0];
-       if (sF > 0) {
-         for (AF += uF, cF = 1; cF < sF; cF++)(IF = 7 - (KF = FF[cF] + "").length) && (AF += su(IF)), AF += KF;
-         (IF = 7 - (KF = (uF = FF[cF]) + "").length) && (AF += su(IF))
-       } else if (0 === uF) return "0";
-       for (; uF % 10 === 0;) uF /= 10;
-       return AF + uF
+     function Jb(bb, Lb) {
+       return "active" === eb(bb, Lb).kind
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5870-L5882` → after: `L114-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L114-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L114-L139) · [Before (L5870-L5882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5870-L5882)

```diff
-       var IF, KF, sF, AF, uF, iF = 0,
-         bF = 0,
-         oF = FF.constructor,
-         rF = oF.precision;
-       if (Iu(FF) > 16) throw Error(hA + Iu(FF));
-       if (!FF.s) return new oF(yA);
-       for (null == cF ? (HA = !1, uF = rF) : uF = cF, AF = new oF(.03125); FF.abs().gte(.1);) FF = FF.times(AF), bF += 5;
-       for (uF += Math.log(nA(2, bF)) / Math.LN10 * 2 + 5 | 0, IF = KF = sF = new oF(yA), oF.precision = uF;;) {
-         if (KF = iu(KF.times(FF), uF), IF = IF.times(++iF), vA((AF = sF.plus(Fu(KF, IF, uF))).d).slice(0, uF) === vA(sF.d).slice(0, uF)) {
-           for (; bF--;) sF = iu(sF.times(sF), uF);
-           return oF.precision = rF, null == cF ? (HA = !0, iu(sF, rF)) : sF
-         }
-         sF = AF
+       var Qb;
+       if (null === bb) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if (Kb(bb)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.ok) && (bb.validation.failedInGame || !bb.validation.fromRecheck)) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === Lb) return {
+         kind: "none",
+         reason: "noCompiler"
+ ... (10 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5887-L5893` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L144) · [Before (L5887-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5887-L5893)

```diff
-       for (var cF = 7 * FF.e, IF = FF.d[0]; IF >= 10; IF /= 10) cF++;
-       return cF
-     }
- 
-     function Ku(FF, cF, IF) {
-       if (cF > FF.LN10.sd()) throw HA = !0, IF && (FF.precision = IF), Error(OA + "LN10 precision limit exceeded");
-       return iu(new FF(FF.LN10), cF)
+       return !(0, Vb.h)(bb.manifest.apiVersion)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5897-L5915` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L148) · [Before (L5897-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5897-L5915)

```diff
-       for (var cF = ""; FF--;) cF += "0";
-       return cF
-     }
- 
-     function Au(FF, cF) {
-       var IF, KF, sF, AF, uF, iF, bF, oF, rF, GF = 1,
-         kF = FF,
-         QF = kF.d,
-         YF = kF.constructor,
-         zF = YF.precision;
-       if (kF.s < 1) throw Error(OA + (kF.s ? "NaN" : "-Infinity"));
-       if (kF.eq(yA)) return new YF(0);
-       if (null == cF ? (HA = !1, oF = zF) : oF = cF, kF.eq(10)) return null == cF && (HA = !0), Ku(YF, oF);
-       if (oF += 10, YF.precision = oF, KF = (IF = vA(QF)).charAt(0), AF = Iu(kF), !(Math.abs(AF) < 15e14)) return bF = Ku(YF, oF + 2, zF).times(AF + ""), kF = Au(new YF(KF + "." + IF.slice(1)), oF - 10).plus(bF), YF.precision = zF, null == cF ? (HA = !0, iu(kF, zF)) : kF;
-       for (; KF < 7 && 1 != KF || 1 == KF && IF.charAt(1) > 3;) KF = (IF = vA((kF = kF.times(FF)).d)).charAt(0), GF++;
-       for (AF = Iu(kF), KF > 1 ? (kF = new YF("0." + IF), AF++) : kF = new YF(KF + "." + IF.slice(1)), iF = uF = kF = Fu(kF.minus(yA), kF.plus(yA), oF), rF = iu(kF.times(kF), oF), sF = 3;;) {
- ... (3 more removed lines; see GitHub link above)
+       return Fb ??= bb.o4((0, mb.shaderPackTextures)()), Fb
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5919-L5954` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L152-L153) · [Before (L5919-L5954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5919-L5954)

```diff
-       var IF, KF, sF;
-       for ((IF = cF.indexOf(".")) > -1 && (cF = cF.replace(".", "")), (KF = cF.search(/e/i)) > 0 ? (IF < 0 && (IF = KF), IF += +cF.slice(KF + 1), cF = cF.substring(0, KF)) : IF < 0 && (IF = cF.length), KF = 0; 48 === cF.charCodeAt(KF);) ++KF;
-       for (sF = cF.length; 48 === cF.charCodeAt(sF - 1);) --sF;
-       if (cF = cF.slice(KF, sF)) {
-         if (sF -= KF, IF = IF - KF - 1, FF.e = mA(IF / 7), FF.d = [], KF = (IF + 1) % 7, IF < 0 && (KF += 7), KF < sF) {
-           for (KF && FF.d.push(+cF.slice(0, KF)), sF -= 7; KF < sF;) FF.d.push(+cF.slice(KF, KF += 7));
-           KF = 7 - (cF = cF.slice(KF)).length
-         } else KF -= sF;
-         for (; KF--;) cF += "0";
-         if (FF.d.push(+cF), HA && (FF.e > wA || FF.e < -wA)) throw Error(hA + IF)
-       } else FF.s = 0, FF.e = 0, FF.d = [0];
-       return FF
-     }
- 
-     function iu(FF, cF, IF) {
-       var KF, sF, AF, uF, iF, bF, oF, rF, GF = FF.d;
- ... (20 more removed lines; see GitHub link above)
+       var Qb;
+       return (null === (Qb = bb.validation) || void 0 === Qb ? void 0 : Qb.headerVersion) !== pb(Lb)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5957-L5981` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L156-L159) · [Before (L5957-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5957-L5981)

```diff
-     function bu(FF, cF) {
-       var IF, KF, sF, AF, uF, iF, bF, oF, rF, GF, kF = FF.constructor,
-         QF = kF.precision;
-       if (!FF.s || !cF.s) return cF.s ? cF.s = -cF.s : cF = new kF(FF), HA ? iu(cF, QF) : cF;
-       if (bF = FF.d, GF = cF.d, KF = cF.e, oF = FF.e, bF = bF.slice(), uF = oF - KF) {
-         for ((rF = uF < 0) ? (IF = bF, uF = -uF, iF = GF.length) : (IF = GF, KF = oF, iF = bF.length), uF > (sF = Math.max(Math.ceil(QF / 7), iF) + 2) && (uF = sF, IF.length = 1), IF.reverse(), sF = uF; sF--;) IF.push(0);
-         IF.reverse()
-       } else {
-         for ((rF = (sF = bF.length) < (iF = GF.length)) && (iF = sF), sF = 0; sF < iF; sF++)
-           if (bF[sF] != GF[sF]) {
-             rF = bF[sF] < GF[sF];
-             break
-           } uF = 0
-       }
-       for (rF && (IF = bF, bF = GF, GF = IF, cF.s = -cF.s), iF = bF.length, sF = GF.length - iF; sF > 0; --sF) bF[iF++] = 0;
-       for (sF = GF.length; sF > uF;) {
- ... (9 more removed lines; see GitHub link above)
+     function ob(bb) {
+       return Tb((async () => {
+         Ib(await (0, fb.f)(!0), bb)
+       }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5984-L5988` → after: `L162-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L162-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L162-L165) · [Before (L5984-L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5984-L5988)

```diff
-     function ou(FF, cF, IF) {
-       var KF, sF = Iu(FF),
-         AF = vA(FF.d),
-         uF = AF.length;
-       return cF ? (IF && (KF = IF - uF) > 0 ? AF = AF.charAt(0) + "." + AF.slice(1) + su(KF) : uF > 1 && (AF = AF.charAt(0) + "." + AF.slice(1)), AF = AF + (sF < 0 ? "e" : "e+") + sF) : sF < 0 ? (AF = "0." + su(-sF - 1) + AF, IF && (KF = IF - uF) > 0 && (AF += su(KF))) : sF >= uF … [truncated]
+     function jb() {
+       return Tb((async () => {
+         Hb.j.removeItem(Sb.e)
+       }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L5992-L6006` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/167.js#L169) · [Before (L5992-L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/167.js#L5992-L6006)

```diff
-       if (FF.length > cF) return FF.length = cF, !0
-     }
- 
-     function Gu(FF) {
-       if (!FF || "object" !== typeof FF) throw Error(OA + "Object expected");
-       var cF, IF, KF, sF = ["precision", 1, lA, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-       for (cF = 0; cF < sF.length; cF += 3)
-         if (void 0 !== (KF = FF[IF = sF[cF]])) {
-           if (!(mA(KF) === KF && KF >= sF[cF + 1] && KF <= sF[cF + 2])) throw Error(UA + IF + ": " + KF);
-           this[IF] = KF
-         } if (void 0 !== (KF = FF[IF = "LN10"])) {
-         if (KF != Math.LN10) throw Error(UA + IF + ": " + KF);
-         this[IF] = new this(KF)
-       }
-       return this
+       null !== bb && Jb(bb, Lb) && !(0, rb.shaderPackPresetTestStopsForcing)(bb) ? Hb.j.setItem(Sb.e, !0) : Hb.j.removeItem(Sb.e)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L7)

```diff
-   8515: (FF, cF, IF) => {
-     IF.r(cF), IF.d(cF, {
-       BloxdMsnAccountSdk: () => GF,
-       MsnSdkAdaptor: () => zF
+   8703: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       encodeBinaryMessageWithMetricsCookies: () => Vb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L9-L184` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/168.js#L8) · [Before (L9-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/168.js#L9-L184)

```diff
-     var KF = IF(1579),
-       sF = IF(1373),
-       AF = IF(5289),
-       uF = IF(741),
-       iF = IF(2015);
-     const bF = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let oF = null;
- 
-     function rF() {
-       return oF ??= async function() {
-         await (0, sF.e)(bF, {}, !1);
-         for (let FF = 0; FF < 50 && !window.$msstart; FF++) await (0, uF.G)(100)
-       }(), oF
-     }
-     class GF {
-       constructor() {}
- ... (160 more removed lines; see GitHub link above)
+     var Yb = Qb(3067);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L187-L209` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/168.js#L11) · [Before (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/168.js#L187-L209)

```diff
-       let cF, IF;
-       switch (FF.placement) {
-         case "top":
-           cF = (window.innerWidth - FF.width) / 2, IF = kF;
-           break;
-         case "right":
-           cF = window.innerWidth - FF.width - kF, IF = window.innerHeight / 2 - FF.height / 2 - 10;
-           break;
-         case "left":
-           cF = kF, IF = window.innerHeight / 2 - FF.height / 2 - 10
-       }
-       return {
-         x1: cF,
-         y1: IF,
-         x2: cF + FF.width,
-         y2: IF + FF.height
- ... (7 more removed lines; see GitHub link above)
+       return Yb.p.toBuffer(bb)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/169.js#L4)

```diff
-   8523: (FF, cF, IF) => {
+   8724: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/169.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/169.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => AF
+       BloxdDiscordSDK: () => kb,
+       DiscordLoginCancelledError: () => Tb,
+       discordPopupTimeoutMs: () => Gb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L8-L12` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/169.js#L10-L24) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/169.js#L8-L12)

```diff
-     var KF = IF(1579),
-       sF = IF(1373);
-     class AF extends KF.c {
-       constructor(FF) {
-         super(), this.setOnEndCb = FF, this.name = "gamedistribution"
+     var Yb = Qb(725),
+       Vb = Qb(427),
+       Hb = Qb(1403),
+       Sb = Qb(1420),
+       rb = Qb.n(Sb),
+       fb = Qb(1484),
+       mb = Qb(40),
+       Ab = Qb(745),
+       Fb = Qb(2304),
+       wb = Qb(1694),
+       Xb = Qb(1489);
+     const Gb = 6e5;
+     class Tb extends Error {
+       constructor() {
+         super(...arguments), this.name = Hb.discordLoginCancelledErrorName
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L14-L52` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/169.js#L26-L36) · [Before (L14-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/169.js#L14-L52)

```diff
-       static async setup() {
-         let FF;
-         let cF;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: IF => {
-             const KF = () => {
-               cF && (window.adCompleteSoResume(), cF = !1), FF && (FF(), FF = null)
-             };
-             switch (IF.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), cF = !1, FF ? (FF(), FF = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (23 more removed lines; see GitHub link above)
+     }
+     class kb {
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const bb = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (Lb => {
+           var Qb;
+           if (Lb.origin !== bb || "oauth_authentication_discord" !== (null === (Qb = Lb.data) || void 0 === Qb ? void 0 : Qb.type)) return;
+           if ("string" !== typeof Lb.data.code || !Lb.data.code) return void this.failPopup(new Tb("Discord authentication was cancelled on Discord"));
+           const Yb = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === Yb || void 0 === Yb || Yb(Lb.data.code)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L55-L56` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/169.js#L39-L40) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/169.js#L55-L56)

```diff
-       playVideoAd(FF, cF) {
-         this.setOnEndCb(FF), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L58-L59` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/169.js#L42-L45) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/169.js#L58-L59)

```diff
-       willRequestBanner() {
-         return void 0 !== window.gdsdk.AdType.Display
+       failPopup(bb) {
+         var Lb;
+         const Qb = this.popupWindowPromiseReject;
+         null === (Lb = this.popupWindow) || void 0 === Lb || Lb.close(), this.resetPopupState(), null === Qb || void 0 === Qb || Qb(bb)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L61-L64` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/169.js#L47-L49) · [Before (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/169.js#L61-L64)

```diff
-       renderBanner(FF) {
-         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(FF.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, FF.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
-           containerId: FF.divId
-         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((FF => console.info(FF)))) : console.error("window.gdsdk.AdType.Display is undefined")
+       openDiscordOAuthWindow() {
+         const bb = Xb.b.discordClientID;
+         return window.open(`https://discord.com/oauth2/authorize?response_type=code&client_id=${bb}&scope=identify%20guilds&redirect_uri=${this.discordRedirectUrl}&integration_type=0`, "oauth_authentication", `popup,width=480,height=720,top=${window.screen.height/2-360},left=${wi … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/170.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   8529: (FF, cF, IF) => {
+   8732: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Sb,
+       d: () => rb
+     });
+     var Yb = Qb(111);
+     const Vb = "AW-16469618203",
+       Hb = !(0, Yb.isMobileApp)();
+ 
+     function Sb() {
+       Hb && window.gtag("config", Vb)
+     }
+ 
+     function rb() {
+       Hb && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${Vb}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/170.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/170.js#L6)

```diff
-       CoolMathGamesSdkAdaptor: () => AF
+       BloxdFirebaseSdk: () => Xb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L8-L25` → after: `L27-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L27-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/170.js#L27-L45) · [Before (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L25)

```diff
-     var KF = IF(1579),
-       sF = IF(1373);
-     class AF extends KF.c {
-       constructor() {
-         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
-           console.error("adBreakStartCallback not set")
-         }, this.adBreakCompleteCallback = () => {
-           console.error("adBreakCompleteCallback not set")
-         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
-       }
-       doAdBreakStart() {
-         this.adBreakStartCallback();
-         const FF = document.getElementsByClassName("ads-popup");
-         for (const cF of FF) cF instanceof HTMLElement && (cF.style.position = "fixed")
-       }
-       doAdBreakComplete() {
- ... (2 more removed lines; see GitHub link above)
+     var Yb = Qb(1464),
+       Vb = Qb(5003),
+       Hb = Qb(8732),
+       Sb = Qb(116),
+       rb = Qb(111),
+       fb = Qb(2113),
+       mb = Qb(2588);
+     const Ab = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var Fb = Qb(2219),
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L40-L42` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/170.js#L48-L50) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/170.js#L40-L42)

```diff
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+           return await Xb.setupInternal()
+         } catch (bb) {
+           return console.error("Failed to setup Firebase SDK:", bb), null
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L45-L50` → after: `L53-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L53-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/170.js#L53-L120) · [Before (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/170.js#L45-L50)

```diff
-       onGameplayStop() {}
-       onGameEntered() {
-         try {
-           window.parent.cmgGameEvent("start")
-         } catch {
-           console.log("Couldn't access cmgGameEvent on parent")
+       static async setupInternal() {
+         const bb = await Promise.all([Qb.e(337), Qb.e(336)]).then((() => Qb(44693))),
+           Lb = await Promise.all([Qb.e(337), Qb.e(338)]).then((() => Qb(44720))),
+           Gb = await Promise.all([Qb.e(337), Qb.e(339)]).then((() => Qb(44728))),
+           Tb = bb.initializeApp({
+             ...Ab,
+             measurementId: Vb.bloxdGa4MeasurementId
+           });
+         (0, Vb.setUpGtag)(), window.gtag("config", Vb.bloxdGa4MeasurementId), (0, Vb.markBloxdGa4Configured)(), (0, Hb.c)();
+         const kb = Lb.getAnalytics(Tb),
+           ib = {
+             portal: Sb.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         Lb.setUserProperties(kb, ib);
+         const ab = Gb.initializeAuth(Tb, {
+ ... (52 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/171.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/171.js#L4)

```diff
-   8537: (FF, cF, IF) => {
+   8738: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/171.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/171.js#L6)

```diff
-       AdMobSdkAdaptor: () => fF
+       BloxdDiscordActivitySdk: () => zb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L26` → after: `L8-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L346) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L26)

```diff
-     var KF = IF(1579),
-       sF = IF(26),
-       AF = IF(1967),
-       uF = IF(2004),
-       iF = IF(867),
-       bF = IF(1747),
-       oF = IF(1752),
-       rF = IF(1749);
- 
-     function GF(FF, cF, IF) {
-       try {
-         (0, oF.reportClientAnalyticsEvent)({
-           type: "milestone",
-           milestone: FF,
-           durationMs: (0, rF.b)(cF, iF.T),
-           ...void 0 !== IF && {
- ... (3 more removed lines; see GitHub link above)
+     var Yb = Qb(8743),
+       Vb = Qb(427),
+       Hb = Qb(745),
+       Sb = Qb(2169),
+       rb = Qb(1676),
+       fb = Qb(23),
+       mb = Qb(1489),
+       Ab = Qb(127),
+       Fb = Qb(1477),
+       wb = Qb(1518),
+       Xb = Qb(3769);
+     const Gb = {
+         Minigames: "Playing",
+         Puzzle: "Solving",
+         Escape: "Escaping",
+         Parkour: "Parkouring",
+ ... (323 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L28-L49` → after: `L348-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L348-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/171.js#L348-L379) · [Before (L28-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/171.js#L28-L49)

```diff
-       } catch (KF) {
-         console.error("App ad milestones failed:", KF)
-       }
-     }
-     const kF = new Set(["busy", "unsupported", "notInApp"]);
-     const QF = [];
-     let YF = !1;
- 
-     function zF(FF) {
-       const cF = QF.find((cF => cF.requestName === FF));
-       void 0 === cF || cF.opened || (cF.opened = !0, GF("app_ad_opened", performance.now() - cF.requestedAtMs))
-     }
- 
-     function BF(FF, cF, IF, KF, sF) {
-       const iF = performance.now();
-       queueMicrotask((() => {
- ... (6 more removed lines; see GitHub link above)
+       }
+       getDiscordContextFromGuildId(bb) {
+         const Lb = this.guildNameCache[bb];
+         return (0, Hb.I)(Lb) ? null : Vb.h.from({
+           type: Vb.d.GUILD,
+           guildId: bb,
+           guildName: Lb
+         })
+       }
+       async getCurrentDiscordContext() {
+         const {
+           channelId: bb,
+           guildId: Lb
+         } = this.getCurrentChannelAndGuild();
+         return null !== Lb ? this.getDiscordContextFromGuildId(Lb) : null !== bb ? this.getDiscordContextFromChannelId(bb) : null
+       }
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L51-L182` → after: `L381-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L381-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/171.js#L381-L387) · [Before (L51-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/171.js#L51-L182)

```diff
-           QF.push(bF);
-           let oF = !1;
-           const rF = () => {
-             !oF && document.hidden && (oF = !0, GF("app_ad_hidden_proxy", performance.now() - IF))
-           };
-           document.addEventListener("visibilitychange", rF);
-           let BF = "error";
-           KF.then((FF => {
-             BF = iF(FF), JF(bF, rF)
-           }), (FF => {
-             BF = function(FF) {
-               return FF instanceof uF.d ? "timeout" === FF.code ? "timeout" : kF.has(FF.code) ? "refused" : "error" : "error"
-             }(FF), JF(bF, rF)
-           })), sF.finally((() => {
-             GF("app_ad_closed", performance.now() - IF, BF)
-           }))
- ... (116 more removed lines; see GitHub link above)
+         fb.c.set({
+           notchSize: {
+             top: Lb("top", window.innerHeight),
+             right: Math.max(Lb("right", window.innerWidth), 7),
+             bottom: 0,
+             left: Lb("left", window.innerWidth)
+           }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L4)

```diff
-   8541: (FF, cF, IF) => {
+   8743: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => IH,
+       f: () => RQ,
+       g: () => TS,
+       k: () => ZQ
+     });
+     var Yb = {};
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L6` → after: `L13-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L13-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L13-L32) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L6)

```diff
-       AdinPlaySdkAdaptor: () => rF
+       c: () => BY,
+       f: () => CY,
+       d: () => tY,
+       j: () => JY,
+       n: () => gY,
+       o: () => mV,
+       s: () => MY,
+       q: () => oY,
+       u: () => wV,
+       x: () => YV,
+       B: () => FV,
+       F: () => eY,
+       I: () => KY,
+       L: () => HV,
+       N: () => fV,
+       O: () => AV,
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L8-L12` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L34) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L8-L12)

```diff
-     var KF = IF(1579),
-       sF = IF(1373),
-       AF = IF(887),
-       uF = IF(4580),
-       iF = IF(4583);
+     var Vb = "undefined" !== typeof globalThis ? globalThis : "undefined" !== typeof window ? window : "undefined" !== typeof global ? global : "undefined" !== typeof self ? self : {};
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L15-L27` → after: `L37-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L37-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L37-L141) · [Before (L15-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L15-L27)

```diff
-       let cF = 0;
-       FF("addEventListener", 2, ((FF, IF) => {
-         if (!IF) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === FF.gdprApplies && (0, uF.noteNoGdprChoiceComing)();
-         const KF = function(FF) {
-           const cF = "useractioncomplete" === FF.eventStatus || "tcloaded" === FF.eventStatus && !!FF.tcString;
-           return FF.gdprApplies && cF ? iF.b.every((cF => !0 === FF.purpose.consents[cF])) : null
-         }(FF);
-         if (null === KF) return;
-         const sF = ++cF;
-         if (!KF) return void(0, uF.updateAnalyticsConsent)(!1);
-         const AF = window.__tcfapi;
-         AF ? AF("getNonIABVendorConsents", 2, ((FF, IF) => {
+       return bb && bb.__esModule && Object.prototype.hasOwnProperty.call(bb, "default") ? bb.default : bb
+     }
+     var Sb, rb = {
+       exports: {}
+     };
+     var fb, mb, Ab = (Sb || (Sb = 1, function(bb) {
+         var Lb = Object.prototype.hasOwnProperty,
+           Qb = "~";
+ 
+         function Yb() {}
+ 
+         function Vb(bb, Lb, Qb) {
+           this.AF = bb, this.context = Lb, this.once = Qb || !1
+         }
+ 
+         function Hb(bb, Lb, Yb, Hb, Sb) {
+ ... (89 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L29-L31` → after: `L143-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L143-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L143-L372) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L29-L31)

```diff
-           sF === cF && (0, uF.updateAnalyticsConsent)(IF && !0 === (null === (KF = FF.nonIabVendorConsents) || void 0 === KF ? void 0 : KF[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
-       }))
+           return bb ? (Lb = Qb ? Qb + bb : bb, this._events[Lb] && Sb(this, Lb)) : (this._events = new Yb, this._eventsCount = 0), this
+         }, rb.prototype.off = rb.prototype.removeListener, rb.prototype.addListener = rb.prototype.on, rb.prefixed = Qb, rb.EventEmitter = rb, bb.exports = rb
+       }(rb)), rb.exports),
+       Fb = Hb(Ab);
+     ! function(bb) {
+       bb.assertEqual = bb => bb, bb.assertIs = function(bb) {}, bb.assertNever = function(bb) {
+         throw new Error
+       }, bb.arrayToEnum = bb => {
+         const Lb = {};
+         for (const Qb of bb) Lb[Qb] = Qb;
+         return Lb
+       }, bb.getValidEnumValues = Lb => {
+         const Qb = bb.objectKeys(Lb).filter((bb => "number" !== typeof Lb[Lb[bb]])),
+           Yb = {};
+         for (const bb of Qb) Yb[bb] = Lb[bb];
+         return bb.objectValues(Yb)
+ ... (214 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L33-L34` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L374) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L33-L34)

```diff
-     const oF = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"];
-     class rF extends KF.c {
+     class sb {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L36-L63` → after: `L376-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L376-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L376-L379) · [Before (L36-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L36-L63)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = oF
-       }
-       static async setup() {
-         return (0, AF.canonicaliseZonesWhenIdle)(oF), (0, uF.setUpGtag)({
-             tcfCmp: !0
-           }), await (0, sF.e)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void bF(window.__tcfapi);
-             let FF = 0;
-             const cF = window.setInterval((() => {
-               FF++;
-               const IF = window.__tcfapi;
-               IF ? (window.clearInterval(cF), bF(IF)) : FF >= 150 && window.clearInterval(cF)
-             }), 200)
-           }(), new rF
-       }
- ... (12 more removed lines; see GitHub link above)
+         this.value = "valid"
+       }
+       hG() {
+         "valid" === this.value && (this.value = "hG")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L65-L68` → after: `L381-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L381-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L381-L402) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L65-L68)

```diff
-       playVideoAd(FF, cF) {
-         "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (cF ? ` (alias: ${cF})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: cF
+       abort() {
+         "aborted" !== this.value && (this.value = "aborted")
+       }
+       static mergeArray(bb, Lb) {
+         const Qb = [];
+         for (const Yb of Lb) {
+           if ("aborted" === Yb.status) return xb;
+           "hG" === Yb.status && bb.hG(), Qb.push(Yb.value)
+         }
+         return {
+           status: bb.value,
+           value: Qb
+         }
+       }
+       static async mergeObjectAsync(bb, Lb) {
+         const Qb = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L70` → after: `L404-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L404-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L404-L1136) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L70)

```diff
-         })), window.adStartSoPause(FF)) : (FF(), console.error("AIP ad lib not loaded, no ad playing"))
+         }
+         return sb.mergeObjectSync(bb, Qb)
+       }
+       static mergeObjectSync(bb, Lb) {
+         const Qb = {};
+         for (const Yb of Lb) {
+           const {
+             key: Lb,
+             value: Vb
+           } = Yb;
+           if ("aborted" === Lb.status) return xb;
+           if ("aborted" === Vb.status) return xb;
+           "hG" === Lb.status && bb.hG(), "hG" === Vb.status && bb.hG(), "__proto__" === Lb.value || "undefined" === typeof Vb.value && !Yb.alwaysSet || (Qb[Lb.value] = Vb.value)
+         }
+         return {
+           status: bb.value,
+ ... (717 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L72-L73` → after: `L1138-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1138-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L1138-L1609) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L72-L73)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
+     }
+ 
+     function YL(bb, Lb) {
+       const Qb = (bb.toString().split(".")[1] || "").length,
+         Yb = (Lb.toString().split(".")[1] || "").length,
+         Vb = Qb > Yb ? Qb : Yb;
+       return parseInt(bb.toFixed(Vb).replace(".", "")) % parseInt(Lb.toFixed(Vb).replace(".", "")) / Math.pow(10, Vb)
+     }
+     QL.create = bb => {
+       var Lb;
+       return new QL({
+         checks: [],
+         typeName: UL.ZodString,
+         coerce: null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.coerce) && void 0 !== Lb && Lb,
+         ...Bb(bb)
+       })
+ ... (456 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L75-L76` → after: `L1611-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1611-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L1611-L1663) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L75-L76)

```diff
-       renderBanner(FF) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+       _parse(bb) {
+         return Pb(bb.data)
+       }
+     }
+     FL.create = bb => new FL({
+       typeName: UL.ZodAny,
+       ...Bb(bb)
+     });
+     class wL extends hb {
+       constructor() {
+         super(...arguments), this._unknown = !0
+       }
+       _parse(bb) {
+         return Pb(bb.data)
+       }
+     }
+ ... (37 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L78-L84` → after: `L1665-L1891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1665-L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L1665-L1891) · [Before (L78-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L78-L84)

```diff
-           divId: cF,
-           alias: IF
-         } = FF;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: cF,
-             alias: IF
+           ctx: Lb,
+           status: Qb
+         } = this._processInputParams(bb), Yb = this._def;
+         if (Lb.parsedType !== wb.array) return Nb(Lb, {
+           code: Gb.invalid_type,
+           expected: wb.array,
+           received: Lb.parsedType
+         }), xb;
+         if (null !== Yb.exactLength) {
+           const bb = Lb.data.length > Yb.exactLength.value,
+             Vb = Lb.data.length < Yb.exactLength.value;
+           (bb || Vb) && (Nb(Lb, {
+             code: bb ? Gb.too_big : Gb.too_small,
+             minimum: Vb ? Yb.exactLength.value : void 0,
+             maximum: bb ? Yb.exactLength.value : void 0,
+             type: "array",
+ ... (211 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L86` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L1893) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L86)

```diff
-         })), console.log("AD: Requested aip banner", document.getElementById(FF.divId), IF ? `(alias: ${IF})` : "")
+         })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L88-L91` → after: `L1895-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1895-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L1895-L1904) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L88-L91)

```diff
-       clearBanner(FF) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(FF.divId)
-         })), console.log(`AD: Clearing aip banner ad ${FF.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       merge(bb) {
+         return new iL({
+           unknownKeys: bb._def.unknownKeys,
+           catchall: bb._def.catchall,
+           shape: () => ({
+             ...this._def.shape(),
+             ...bb._def.shape()
+           }),
+           typeName: UL.ZodObject
+         })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L93-L96` → after: `L1906-L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1906-L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L1906-L1909) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L93-L96)

```diff
-       setBannerAutoRefreshEnabled(FF, cF) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(FF.divId, cF)
-         }))
+       setKey(bb, Lb) {
+         return this.augment({
+           [bb]: Lb
+         })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L98-L103` → after: `L1911-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L1911-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/172.js#L1911-L1963) · [Before (L98-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/172.js#L98-L103)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(FF, cF) {
-             cF.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       catchall(bb) {
+         return new iL({
+           ...this._def,
+           catchall: bb
+         })
+       }
+       wX(bb) {
+         const Lb = {};
+         return fb.objectKeys(bb).forEach((Qb => {
+           bb[Qb] && this.shape[Qb] && (Lb[Qb] = this.shape[Qb])
+         })), new iL({
+           ...this._def,
+           shape: () => Lb
+         })
+       }
+       omit(bb) {
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/173.js#L4)

```diff
-   8544: (FF, cF, IF) => {
+   8751: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/173.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/173.js#L6)

```diff
-       AdsenseForGamesSdkAdaptor: () => AF
+       BloxdMsnAccountSdk: () => Fb,
+       MsnSdkAdaptor: () => Tb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L8-L10` → after: `L9-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L9-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/173.js#L9-L103) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L10)

```diff
-     var KF = IF(1579),
-       sF = IF(1373);
-     class AF extends KF.c {
+     var Yb = Qb(1669),
+       Vb = Qb(1452),
+       Hb = Qb(5567),
+       Sb = Qb(745),
+       rb = Qb(2161);
+     const fb = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
+     let mb = null;
+ 
+     function Ab() {
+       return mb ??= async function() {
+         await (0, Vb.b)(fb, {}, !1);
+         for (let bb = 0; bb < 50 && !window.$msstart; bb++) await (0, Sb.S)(100)
+       }(), mb
+     }
+     class Fb {
+       constructor() {}
+ ... (79 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L12` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/173.js#L105) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/173.js#L12)

```diff
-         super(), this.name = "adsense"
+         super(), this.name = "msn", this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L15-L21` → after: `L108-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L108-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/173.js#L108-L147) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/173.js#L15-L21)

```diff
-         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(FF) {
-           window.adsbygoogle.push(FF)
-         }, window.adConfig({
-           preloadAdBreaks: "on",
-           sound: "on",
-           onReady: () => {
-             console.log("adsense for games ready")
+         return await Ab(), new Tb
+       }
+       playVideoAd(bb, Lb) {
+         this.playVideoOrRewarded("video", bb, bb)
+       }
+       playRewarded(bb, Lb) {
+         this.playVideoOrRewarded("rewarded", bb, Lb)
+       }
+       canShowBloxdAd(bb) {
+         for (const Lb in Gb)
+           if (bb.adId in Gb[Lb]) return !1;
+         return !0
+       }
+       async renderBanner(bb) {
+         if (null !== this.currentlyShowingBannerPlacement) return void console.log(`AD ${(0,Hb.c)(bb)}: msn placement is already showing so not requesting`);
+         const Lb = Gb[bb.adType][bb.adId];
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L23-L50` → after: `L149-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L149-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/173.js#L149-L209) · [Before (L23-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/173.js#L23-L50)

```diff
-         }), await (0, sF.e)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
-           "data-ad-client": "ca-pub-5991928098122027",
-           "data-ad-frequency-hint": "120s",
-           type: "text/javascript"
-         }), console.log("Loaded adsense for games"), new AF
-       }
-       playVideoAd(FF, cF) {
-         console.log("playPreroll requested");
-         let IF = !1;
-         const KF = setTimeout((() => {
-           console.log("Calling onEnd from timeout - window.adBreak did not respond after 3 seconds"), IF = !0, FF()
-         }), 3e3);
-         window.adBreak({
-           type: "video_start" === cF ? "start" : "next",
-           name: cF,
-           beforeAd: () => {
- ... (12 more removed lines; see GitHub link above)
+         } else console.warn(`AD ${(0,Hb.c)(bb)}: couldn't find an msn unit that fit screen size`)
+       }
+       async clearBanner(bb) {
+         null !== this.currentlyShowingBannerPlacement && (0, Hb.c)(bb) === this.currentlyShowingBannerPlacement.placementId && (console.log(`AD ${(0,Hb.c)(bb)}: Attempting to clear msn banner ads for banner`, bb), await this.clearAllBannerAds())
+       }
+       async clearAllBannerAds() {
+         try {
+           if (this.isCurrentlyClearingAllBanners) return;
+           this.isCurrentlyClearingAllBanners = !0, null !== this.currentlyShowingBannerPlacement && await this.currentlyShowingBannerPlacement.renderPromise, await window.$msstart.hideDisplayAdsAsync(), console.log("AD: Successfully cleared all msn banner ads")
+         } catch (bb) {
+           console.log("AD: Error while clearing all msn banner ads", bb)
+         } finally {
+           this.currentlyShowingBannerPlacement = null, this.isCurrentlyClearingAllBanners = !1
+         }
+       }
+       playVideoOrRewarded(bb, Lb, Qb) {
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/174.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/174.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390)

#### 1. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/174.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/174.js#L4)

```diff
-   8551: (FF, cF, IF) => {
+   8760: (bb, Lb, Qb) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/174.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/174.js#L6)

```diff
-       AditudeSdkAdaptor: () => uF
+       GameDistributionSdkAdaptor: () => Hb
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L8-L16` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L12) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/174.js#L8-L16)

```diff
-     var KF = IF(1579),
-       sF = IF(1373);
-     const AF = {
-       video: "pb-slot-interstitial-video",
-       rewarded: "pb-slot-rewarded-video"
-     };
-     class uF extends KF.c {
-       constructor() {
-         super(), this.name = "aditude"
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
+     class Hb extends Yb.e {
+       constructor(bb) {
+         super(), this.setOnEndCb = bb, this.name = "gamedistribution"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L19-L21` → after: `L15-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L15-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/174.js#L15-L53) · [Before (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/174.js#L19-L21)

```diff
-         return window.tude = window.tude || {
-           cmd: []
-         }, await (0, sF.e)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new uF
+         let bb;
+         let Lb;
+         return window.GD_OPTIONS = {
+           gameId: "b35b336d21654aa5a378480d13ed7225",
+           onEvent: Qb => {
+             const Yb = () => {
+               Lb && (window.adCompleteSoResume(), Lb = !1), bb && (bb(), bb = null)
+             };
+             switch (Qb.name) {
+               case "SDK_GAME_START":
+                 console.log("Gamedis SDK_GAME_START"), Lb = !1, bb ? (bb(), bb = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
+                 break;
+               case "SDK_GAME_PAUSE":
+                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
+                   preventMovement: !0
+                 }), Lb = !0;
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L24` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/174.js#L56) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/174.js#L24)

```diff
-         this.playVideoOrRewarded("video", FF, FF)
+         this.setOnEndCb(bb), console.log("Requesting gamedis preroll"), window.gdsdk.showAd()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L26-L27` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/174.js#L58-L59) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/174.js#L26-L27)

```diff
-       playRewarded(FF, cF) {
-         this.playVideoOrRewarded("rewarded", FF, cF)
+       willRequestBanner() {
+         return void 0 !== window.gdsdk.AdType.Display
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/174.js` (Changed code · before: `L30-L78` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-6689781670312cc3a5d8a20fb102e3d1a2816ab4feb39103bf26487839077390) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/174.js#L62-L64) · [Before (L30-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/174.js#L30-L78)

```diff
-         const cF = this.getBaseDivId(FF.adId, FF.width, FF.height);
-         window.tude.cmd.push((function() {
-           window.tude.refreshAdsViaDivMappings([{
-             divId: FF.divId,
-             baseDivId: cF
-           }])
-         }))
-       }
-       getBaseDivId(FF, cF, IF) {
-         return `pb-slot-bloxdio-${cF}-${IF}${FF>1?`-${FF}`:""}`
-       }
-       playVideoOrRewarded(FF, cF, IF) {
-         var KF;
-         let sF = !1;
-         const uF = () => {
-             document.getElementById("GenericVideoWrapper").style.display = "none", sF = !0
- ... (33 more removed lines; see GitHub link above)
+         console.log("Getting new gamedis banners"), this.willRequestBanner() ? (console.log("requesting gamedis banner into", document.getElementById(bb.divId)), console.log("Params to window.gdsdk.showAd", window.gdsdk.AdType.Display, bb.divId), window.gdsdk.showAd(window.gdsdk. … [truncated]
+           containerId: bb.divId
+         }).then((() => console.info("showAd(window.gdsdk.AdType.Display) resolved."))).catch((bb => console.info(bb)))) : console.error("window.gdsdk.AdType.Display is undefined")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/175.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/175.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/175.js` (Changed code · before: `L5-L2986` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-8ac8c31fe9258b26b3ff4cf1a2aea2b8125a5b865e03ab55177f8be13842f6ff) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/175.js#L4-L54) · [Before (L5-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/175.js#L5-L2986)

```diff
-   8577: (FF, cF, IF) => {
-     var KF = IF(8583);
-     cF.e = {
-       prefix: KF.prefix,
-       iconName: KF.iconName,
-       icon: [KF.width, KF.height, KF.aliases, KF.unicode, KF.svgPathData]
-     }, cF.f = cF.e, KF.prefix, KF.iconName, KF.width, KF.height, KF.aliases, KF.unicode, KF.svgPathData, KF.aliases
-   },
-   8588: (FF, cF) => {
-     var IF = "alarm-clock",
-       KF = [9200],
-       sF = "f34e",
-       AF = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
-     cF.c = {
-       prefix: "fas",
-       iconName: IF,
- ... (2966 more removed lines; see GitHub link above)
+   8764: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       CoolMathGamesSdkAdaptor: () => Hb
+     });
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
+     class Hb extends Yb.e {
+       constructor() {
+         super(), this.name = "coolmathgames", this.adBreakStartCallback = () => {
+           console.error("adBreakStartCallback not set")
+         }, this.adBreakCompleteCallback = () => {
+           console.error("adBreakCompleteCallback not set")
+         }, document.addEventListener("adBreakStart", this.doAdBreakStart.bind(this)), document.addEventListener("adBreakComplete", this.doAdBreakComplete.bind(this))
+       }
+       doAdBreakStart() {
+         this.adBreakStartCallback();
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/176.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/176.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L4-L28` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L6) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/176.js#L4-L28)

```diff
-   10146: (FF, cF) => {
-     var IF = "youtube",
-       KF = [61802],
-       sF = "f167",
-       AF = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
-     cF.e = {
-       prefix: "fab",
-       iconName: IF,
-       icon: [576, 512, KF, sF, AF]
-     }, cF.h = cF.e
-   },
-   38846: (FF, cF) => {
-     var IF = "anchor",
-       KF = [9875],
-       sF = "f13d",
-       AF = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
- ... (9 more removed lines; see GitHub link above)
+   8768: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AdMobSdkAdaptor: () => Pb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/176.js` (Changed code · before: `L30-L281` → after: `L8-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-eb3e558f2e45a42746cf459c6b72c288884cf719bc13499a0d8c2679d5cd3a0b) · [After (L8-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/176.js#L8-L196) · [Before (L30-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/176.js#L30-L281)

```diff
-     var IF = "bolt",
-       KF = [9889, "zap"],
-       sF = "f0e7",
-       AF = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     cF.definition = {
-       prefix: "fas",
-       iconName: IF,
-       icon: [448, 512, KF, sF, AF]
-     }, cF.faBolt = cF.definition, cF.prefix = "fas", cF.iconName = IF, cF.width = 448, cF.height = 512, cF.ligatures = KF, cF.unicode = sF, cF.svgPathData = AF, cF.aliases = KF
-   },
-   8806: (FF, cF) => {
-     var IF = "circle",
-       KF = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sF = "f111",
-       AF = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     cF.d = {
- ... (236 more removed lines; see GitHub link above)
+     var Yb = Qb(1669),
+       Vb = Qb(23),
+       Hb = Qb(6271),
+       Sb = Qb(2113),
+       rb = Qb(2151),
+       fb = Qb(885),
+       mb = Qb(1854),
+       Ab = Qb(1862),
+       Fb = Qb(1858);
+ 
+     function wb(bb, Lb, Qb) {
+       try {
+         (0, Ab.reportClientAnalyticsEvent)({
+           type: "milestone",
+           milestone: bb,
+           durationMs: (0, Fb.b)(Lb, fb.R),
+ ... (173 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/177.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/177.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L5-L18` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/177.js#L4-L6) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/177.js#L5-L18)

```diff
-   38846: (FF, cF) => {
-     var IF = "anchor",
-       KF = [9875],
-       sF = "f13d",
-       AF = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     cF.c = {
-       prefix: "fas",
-       iconName: IF,
-       icon: [576, 512, KF, sF, AF]
-     }, cF.g = cF.c
-   },
-   8728: (FF, cF) => {
-     Object.defineProperty(cF, "__esModule", {
-       value: !0
+   8774: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AdsenseForGamesSdkAdaptor: () => Hb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L20-L200` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/177.js#L8-L12) · [Before (L20-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/177.js#L20-L200)

```diff
-     var IF = "bolt",
-       KF = [9889, "zap"],
-       sF = "f0e7",
-       AF = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     cF.definition = {
-       prefix: "fas",
-       iconName: IF,
-       icon: [448, 512, KF, sF, AF]
-     }, cF.faBolt = cF.definition, cF.prefix = "fas", cF.iconName = IF, cF.width = 448, cF.height = 512, cF.ligatures = KF, cF.unicode = sF, cF.svgPathData = AF, cF.aliases = KF
-   },
-   8806: (FF, cF) => {
-     var IF = "circle",
-       KF = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       sF = "f111",
-       AF = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     cF.d = {
- ... (165 more removed lines; see GitHub link above)
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
+     class Hb extends Yb.e {
+       constructor() {
+         super(), this.name = "adsense"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/177.js` (Changed code · before: `L202-L204` → after: `L14-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-906249fc997780c68a4afce2e08b6c0f133e24bf01e86c1ecf7e45711ab5d703) · [After (L14-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/177.js#L14-L50) · [Before (L202-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/177.js#L202-L204)

```diff
-       if ("number" === typeof FF) return uF[FF];
-       var IF, AF = String(FF);
-       return (IF = KF[AF.toLowerCase()]) ? IF : (IF = sF[AF.toLowerCase()]) || (1 === AF.length ? AF.charCodeAt(0) : void 0)
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(bb) {
+           window.adsbygoogle.push(bb)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, Vb.b)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+           "data-ad-client": "ca-pub-5991928098122027",
+           "data-ad-frequency-hint": "120s",
+           type: "text/javascript"
+         }), console.log("Loaded adsense for games"), new Hb
+       }
+       playVideoAd(bb, Lb) {
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/178.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/178.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L4-L87` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L6) · [Before (L4-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/178.js#L4-L87)

```diff
-   9839: (FF, cF) => {
-     var IF = "trophy",
-       KF = [127942],
-       sF = "f091",
-       AF = "M144.3 0l224 0c26.5 0 48.1 21.8 47.1 48.2-.2 5.3-.4 10.6-.7 15.8l49.6 0c26.1 0 49.1 21.6 47.1 49.8-7.5 103.7-60.5 160.7-118 190.5-15.8 8.2-31.9 14.3-47.2 18.8-20.2 28.6-41.2 43.7-57.9 51.8l0 73.1 64 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-192 0c-17.7 0-32-14.3-32-32s14 … [truncated]
-     cF.b = {
-       prefix: "fas",
-       iconName: IF,
-       icon: [512, 512, KF, sF, AF]
-     }, cF.c = cF.b
-   },
-   42798: (FF, cF, IF) => {
-     FF.exports = sF;
-     var KF = IF(462);
- 
-     function sF(FF, cF) {
- ... (68 more removed lines; see GitHub link above)
+   8777: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       AditudeSdkAdaptor: () => Sb
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L89-L255` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/178.js#L8-L12) · [Before (L89-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/178.js#L89-L255)

```diff
-     var KF = IF(3177);
-     let sF = null;
- 
-     function AF(FF) {
-       return null !== sF && FF === sF
-     }
- 
-     function uF() {
-       this.IFF = !1, this.stopPropagation = !1, this.KFF = !1, this.disabled = !1
-     }
-     class iF {
-       constructor(FF, cF) {
-         this.version = "0.7.0";
-         var IF = Object.assign({}, new uF, cF || {});
-         this.element = FF || document, this.IFF = !!IF.IFF, this.stopPropagation = !!IF.stopPropagation, this.KFF = !!IF.KFF, this.disabled = !!IF.disabled, this.filterEvents = (FF, cF) => !0, this.ignoreEvent = FF => !1, this.down = new KF.EventEmitter, this.up = new KF.EventEmi … [truncated]
-           dx: 0,
- ... (151 more removed lines; see GitHub link above)
+     var Yb = Qb(1669),
+       Vb = Qb(1452);
+     const Hb = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L257-L324` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/178.js#L14) · [Before (L257-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/178.js#L257-L324)

```diff
- 
-     function pF(FF, cF) {
-       return !!FF[RF[cF]] || ("AltRight" === cF || "ControlLeft" === cF) && "function" === typeof FF.getModifierState && !0 === FF.getModifierState("AltGraph")
-     }
- 
-     function fF(FF, cF) {
-       for (var IF in FF._modifiersHeldThroughBlur = {}, RF) FF._keyStates[IF] && (FF._modifiersHeldThroughBlur[IF] = !0);
-       cF && cF.isTrusted && function() {
-         try {
-           return window.self !== window.top
-         } catch (FF) {
-           return !0
-         }
-       }() && (clearTimeout(FF._blurRelease), FF._blurRelease = setTimeout((function() {
-         if (!document.hasFocus())
-           for (var cF in FF._modifiersHeldThroughBlur = {}, FF._keyStates) FF._keyStates[cF] && !/^Mouse\d/.test(cF) && eF(FF, cF)
- ... (52 more removed lines; see GitHub link above)
+     class Sb extends Yb.e {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L326-L386` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/178.js#L16-L64) · [Before (L326-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/178.js#L326-L386)

```diff
-         let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10;
-         this.R7 = !1, this.N7 = !1, this.KJ = 30, this.Qv = 0, this.Y1 = 100, this.VJ = !1, this.fullscreen = !1, this.YV = function(FF) {}, this.E1 = function(FF, cF, IF) {}, this.jG = function() {}, this.GV = function() {}, this.I6 = function() {}, this.onFullscreenChanged = fu … [truncated]
-           function(FF) {
-             if ("loading" === document.readyState) {
-               var cF = () => {
-                 document.removeEventListener("readystatechange", cF), FF()
-               };
-               document.addEventListener("readystatechange", cF)
-             } else setTimeout(FF, 0)
-           }((() => {
-             ! function(FF) {
-               var cF = FF._data,
-                 IF = cF.nowObject.now();
-               cF.lastTickStarted = IF, cF.lastFrameStarted = IF, cF.lastRenderStarted = IF, cF.frameCB = () => function(FF) {
-                 var cF = FF._data;
- ... (45 more removed lines; see GitHub link above)
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, Vb.b)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Sb
+       }
+       playVideoAd(bb, Lb) {
+         this.playVideoOrRewarded("video", bb, bb)
+       }
+       playRewarded(bb, Lb) {
+         this.playVideoOrRewarded("rewarded", bb, Lb)
+       }
+       renderBanner(bb) {
+         const Lb = this.getBaseDivId(bb.adId, bb.width, bb.height);
+         window.tude.cmd.push((function() {
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L388-L473` → after: `L66-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L66-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/178.js#L66-L74) · [Before (L388-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/178.js#L388-L473)

```diff
-               var uF = () => FF.GV();
-               if (window.ResizeObserver) {
-                 new ResizeObserver(uF).observe(cF)
-               } else window.addEventListener("resize", uF)
-             }(this, FF), this.jG()
-           }))
-       }
-     }
- 
-     function sF() {
-       let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 10;
-       this.nowObject = performance || Date, this.pollTime = FF, this.renderAccum = 0, this.lastTickStarted = 0, this.lastFrameStarted = 0, this.lastRenderStarted = 0, this.avgTickTime = 2, this.frameCB = null, this.intervalCB = null, this.intervalID = -1
-     }
-     var AF = 3,
-       uF = 20;
- 
- ... (70 more removed lines; see GitHub link above)
+               const Yb = bb => {
+                 setTimeout((() => {
+                   Vb || Qb.setVideoVolume(.5)
+                 }), bb)
+               };
+               Yb(500), Yb(1e3), Yb(1500), Yb(2e3)
+             })).catch((bb => {
+               rb("Error occurred while requesting instream player", bb)
+             }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L475-L517` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/178.js#L76) · [Before (L475-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/178.js#L475-L517)

```diff
-             KF.e.Warn(bF.message)
-           }
-         }
-       }
-     }
-   },
-   41742: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF,
-       g: () => AF,
-       j: () => uF,
-       m: () => iF
-     });
-     var KF = IF(40184);
-     class sF {
-       constructor(FF, cF, IF) {
- ... (27 more removed lines; see GitHub link above)
+             rb("Failed to request instream player", Qb)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/178.js` (Changed code · before: `L519-L962` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8cR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-b778fd8d9e0b9a4aa187d1116833e1ec4888a4b1b7b467d8ee637169d8d46d8c) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/178.js#L78) · [Before (L519-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/178.js#L519-L962)

```diff
-         }
-         const KF = cF.length - 1;
-         IF(cF[KF], cF[KF], 1)
-       }
-     }
-   },
-   41720: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => KF
-     });
-     class KF {
-       static _CheckLimit(FF, cF) {
-         let IF = KF._LogLimitOutputs[FF];
-         return IF ? IF.current++ : (IF = {
-           limit: cF,
-           current: 1
- ... (428 more removed lines; see GitHub link above)
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/179.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/179.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L4-L6` → after: `L5-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L5-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L5-L56) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L4-L6)

```diff
-   10872: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => iF
+   8807: (bb, Lb, Qb) => {
+     var Yb = Qb(8813);
+     Lb.c = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+     }, Lb.f = Lb.c, Yb.prefix, Yb.iconName, Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData, Yb.aliases
+   },
+   8820: (bb, Lb) => {
+     var Qb = "alarm-clock",
+       Yb = [9200],
+       Vb = "f34e",
+       Hb = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+ ... (36 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L8-L38` → after: `L58-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L58-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L58-L136) · [Before (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L8-L38)

```diff
-     var KF = IF(26),
-       sF = IF(1393),
-       AF = IF(6714),
-       uF = IF(1490);
- 
-     function iF(FF) {
-       let {
-         note: cF
-       } = FF;
-       const {
-         t: IF
-       } = (0, sF.F)(), {
-         clientEscMenuOptions: iF
-       } = (0, KF.n)(["clientEscMenuOptions"]);
-       return (0, uF.jsx)(AF.c, {
-         label: IF("touchSettings:actionButtons"),
- ... (15 more removed lines; see GitHub link above)
+     var Qb = "angles-up",
+       Yb = ["angle-double-up"],
+       Vb = "f102",
+       Hb = "M214.6 41.4c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 109.3 329.4 246.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-160-160zm160 352l-160-160c-12.5-12.5-32.8-12.5-45.3 0l-160 160c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0 … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [384, 512, Yb, Vb, Hb]
+     }, Lb.faAnglesUp = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 384, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8854: (bb, Lb) => {
+     var Qb = "archway",
+       Yb = [],
+       Vb = "f557",
+       Hb = "M32 32C14.3 32 0 46.3 0 64S14.3 96 32 96l448 0c17.7 0 32-14.3 32-32s-14.3-32-32-32L32 32zm0 384c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0 0-128c0-53 43-96 96-96s96 43 96 96l0 128 128 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l0-272-448 0 0 272z";
+     Lb.b = {
+ ... (63 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L40-L277` → after: `L138-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L138-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L138-L166) · [Before (L40-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L40-L277)

```diff
-     var KF = IF(1393),
-       sF = IF(83),
-       AF = IF(2266),
-       uF = IF(2276),
-       iF = IF(1294),
-       bF = IF.n(iF),
-       oF = IF(1714),
-       rF = IF(26),
-       GF = IF(120),
-       kF = IF(785),
-       QF = IF(6714),
-       YF = IF(3761),
-       zF = IF(934),
-       BF = IF(2280),
-       JF = IF(2286),
-       SF = IF(10863),
- ... (222 more removed lines; see GitHub link above)
+     var Qb = "arrow-up-right-from-square",
+       Yb = ["external-link"],
+       Vb = "f08e",
+       Hb = "M320 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l82.7 0-201.4 201.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L448 109.3 448 192c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160c0-17.7-14.3-32-32-32L320 0zM80 96C35.8 96 0 131.8 0 176L0 432c0 44.2 35.8 80 80 80l256 0c44.2 0 80-35. … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faArrowUpRightFromSquare = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8878: (bb, Lb, Qb) => {
+     var Yb = Qb(8882);
+     Lb.d = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+ ... (13 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L279-L3264` → after: `L168-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L168-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L168-L180) · [Before (L279-L3264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L279-L3264)

```diff
- 
-     function Kc(FF) {
-       let {
-         id: cF,
-         slot: IF,
-         icon: KF,
-         label: AF,
-         hidden: uF,
-         className: iF,
-         face: oF
-       } = FF;
-       const rF = (0, sF.useRef)(null);
-       return (0, sF.useLayoutEffect)((() => {
-         oF && rF.current && (0, cc.n)(rF.current, oF)
-       }), [oF]), (0, RF.jsxs)("div", {
-         className: bF()("TouchKeyHit", `TouchSlot${IF}`, iF, {
- ... (2970 more removed lines; see GitHub link above)
+     var Qb = "arrows-left-right",
+       Yb = ["arrows-h"],
+       Vb = "f07e",
+       Hb = "M470.6 374.6l96-96c12.5-12.5 12.5-32.8 0-45.3l-96-96c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l41.4 41.4-357.5 0 41.4-41.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-96 96c-6 6-9.4 14.1-9.4 22.6s3.4 16.6 9.4 22.6l96 96c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45. … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.faArrowsLeftRight = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 576, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8900: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3266-L3304` → after: `L182-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L182-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L182-L194) · [Before (L3266-L3304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3266-L3304)

```diff
-     var KF = IF(83),
-       sF = IF(1625),
-       AF = IF(1490);
-     const uF = (0, KF.forwardRef)((function(FF, cF) {
-       let {
-         icon: IF,
-         title: KF,
-         sub: uF,
-         expanded: iF,
-         onClick: bF
-       } = FF;
-       return (0, AF.jsxs)("button", {
-         ref: cF,
-         type: "button",
-         className: "SettingBox SettingBoxFeatured FeaturedSettingsEntry",
-         "aria-expanded": iF,
- ... (23 more removed lines; see GitHub link above)
+     var Qb = "arrows-rotate",
+       Yb = [128472, "refresh", "sync"],
+       Vb = "f021",
+       Hb = "M65.9 228.5c13.3-93 93.4-164.5 190.1-164.5 53 0 101 21.5 135.8 56.2 .2 .2 .4 .4 .6 .6l7.6 7.2-47.9 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32l0-128c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 53.4-11.3-10.7C390.5 28.6 326.5 0 256 0 127 0 20.3 95.4 2.6  … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faArrowsRotate = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8882: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3306-L3367` → after: `L196-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L196-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L196-L240) · [Before (L3306-L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3306-L3367)

```diff
-     var KF = IF(1294),
-       sF = IF.n(KF),
-       AF = IF(1490);
- 
-     function uF(FF) {
-       let {
-         label: cF,
-         value: IF,
-         swatches: KF,
-         customLabel: uF,
-         onChange: iF
-       } = FF;
-       const bF = !KF.some((FF => FF.colour === IF));
-       return (0, AF.jsxs)("div", {
-         className: "SettingBox SettingsColourRow",
-         children: [(0, AF.jsx)("div", {
- ... (46 more removed lines; see GitHub link above)
+     var Qb = "arrows-up-down-left-right",
+       Yb = ["arrows"],
+       Vb = "f047",
+       Hb = "M278.6 9.4c-12.5-12.5-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0l9.4-9.4 0 114.7-114.7 0 9.4-9.4c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-64 64c-12.5 12.5-12.5 32.8 0 45.3l64 64c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3l-9.4-9.4 114.7  … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faArrowsUpDownLeftRight = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8909: (bb, Lb) => {
+     var Qb = "award",
+       Yb = [],
+       Vb = "f559",
+       Hb = "M245.9-25.9c-13.4-8.2-30.3-8.2-43.7 0-24.4 14.9-39.5 18.9-68.1 18.3-15.7-.4-30.3 8.1-37.9 21.9-13.7 25.1-24.8 36.2-49.9 49.9-13.8 7.5-22.2 22.2-21.9 37.9 .7 28.6-3.4 43.7-18.3 68.1-8.2 13.4-8.2 30.3 0 43.7 14.9 24.4 18.9 39.5 18.3 68.1-.4 15.7 8.1 30.3 21.9 37.9 22.1  … [truncated]
+     Lb.d = {
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3369-L3385` → after: `L242-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L242-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L242-L318) · [Before (L3369-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3369-L3385)

```diff
-     var KF = IF(83);
- 
-     function sF(FF, cF) {
-       (0, KF.useEffect)((() => {
-         var IF;
-         null === (IF = FF.current) || void 0 === IF || IF.toggleAttribute("inert", cF)
-       }), [FF, cF])
-     }
-   },
-   10668: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => JF,
-       f: () => BF,
-       g: () => rF,
-       h: () => SF,
-       l: () => VF,
- ... (1 more removed lines; see GitHub link above)
+     var Qb = "bars",
+       Yb = ["navicon"],
+       Vb = "f0c9",
+       Hb = "M0 96C0 78.3 14.3 64 32 64l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 128C14.3 128 0 113.7 0 96zM0 256c0-17.7 14.3-32 32-32l384 0c17.7 0 32 14.3 32 32s-14.3 32-32 32L32 288c-17.7 0-32-14.3-32-32zM448 416c0 17.7-14.3 32-32 32L32 448c-17.7 0-32-14.3-32-32s14.3-32 32-3 … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBars = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8925: (bb, Lb) => {
+     var Qb = [128716],
+       Yb = "f236",
+       Vb = "M32 32c17.7 0 32 14.3 32 32l0 224 224 0 0-128c0-17.7 14.3-32 32-32l160 0c53 0 96 43 96 96l0 224c0 17.7-14.3 32-32 32s-32-14.3-32-32l0-64-448 0 0 64c0 17.7-14.3 32-32 32S0 465.7 0 448L0 64C0 46.3 14.3 32 32 32zm80 160a64 64 0 1 1 128 0 64 64 0 1 1 -128 0z";
+     Lb.b = {
+       prefix: "fas",
+ ... (61 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3387-L3458` → after: `L320-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L320-L328) · [Before (L3387-L3458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3387-L3458)

```diff
-     var KF = IF(1945),
-       sF = IF(2032);
-     const AF = FF => FF >= 56320 && FF <= 57343,
-       uF = FF => FF >= 55296 && FF <= 56319,
-       iF = (FF, cF) => cF >= 2 && AF(FF.charCodeAt(cF - 1)) && uF(FF.charCodeAt(cF - 2)) ? cF - 2 : Math.max(0, cF - 1),
-       bF = (FF, cF) => {
-         let IF;
-         var KF, sF;
-         return IF = FF.start !== FF.end ? cF < 0 ? FF.start : FF.end : cF < 0 ? iF(FF.value, FF.start) : (KF = FF.value, (sF = FF.start) + 1 < KF.length && uF(KF.charCodeAt(sF)) && AF(KF.charCodeAt(sF + 1)) ? sF + 2 : Math.min(KF.length, sF + 1)), {
-           value: FF.value,
-           start: IF,
-           end: IF
-         }
-       },
-       oF = ["text", "search", "url", "email", "tel", "password", "number"],
-       rF = FF => !(!(0, sF.c)(FF) || FF.isContentEditable || FF.hasAttribute("data-pad-no-osk")) && (FF instanceof HTMLTextAreaElement || FF instanceof HTMLInputElement && oF.includes(FF.type)),
- ... (56 more removed lines; see GitHub link above)
+     var Qb = "bolt",
+       Yb = [9889, "zap"],
+       Vb = "f0e7",
+       Hb = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBolt = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3460-L3462` → after: `L330-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L330-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L330-L364) · [Before (L3460-L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3460-L3462)

```diff
-   10837: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => bF
+   8970: (bb, Lb) => {
+     var Qb = "boot",
+       Yb = [129406],
+       Vb = "f782",
+       Hb = "M0 32C0 14.3 14.3 0 32 0L288 0c17.7 0 32 14.3 32 32l0 48c0 17.7-14.3 32-32 32l-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l72 0 0 48-72 0c-13.3 0-24 10.7-24 24s10.7 24 24 24l104 0c70.7 0 128 57.3 128 128L0 384 0 32zM0 432l448 0 0 28.7c0 12.4-4.5 24.4-12.7 33.8-9.7 11.1-2 … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.g = Lb.e
+   },
+   8979: (bb, Lb) => {
+     var Qb = [],
+       Yb = "f188",
+       Vb = "M192 96c0-53 43-96 96-96s96 43 96 96l0 3.6c0 15.7-12.7 28.4-28.4 28.4l-135.1 0c-15.7 0-28.4-12.7-28.4-28.4l0-3.6zm345.6 12.8c10.6 14.1 7.7 34.2-6.4 44.8l-97.8 73.3c5.3 8.9 9.3 18.7 11.8 29.1l98.8 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-96 0 0 32c0 2.6-.1 5.3-.2 7.9l83. … [truncated]
+     Lb.d = {
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3464-L3488` → after: `L366-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L366-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L366-L441) · [Before (L3464-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3464-L3488)

```diff
-     var KF = IF(26),
-       sF = IF(2618),
-       AF = IF(1590),
-       uF = IF(1649),
-       iF = IF(5523);
-     const bF = async () => {
-       if ((0, uF.h)()) {
-         if (!0 !== await AF.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
-             cancelText: "controller:menusLeaveGameStay",
-             destructive: !0
-           }).getResult() || "inGame" !== KF.c.get("gameState")) return
-       }
-       const FF = await (0, iF.d)();
-       "stay" !== FF && "inGame" === KF.c.get("gameState") && ("save" === FF && (0, iF.i)(), (0, sF.i)())
- ... (9 more removed lines; see GitHub link above)
+     var Qb = "camera",
+       Yb = [62258, "camera-alt"],
+       Vb = "f030",
+       Hb = "M149.1 64.8L138.7 96 64 96C28.7 96 0 124.7 0 160L0 416c0 35.3 28.7 64 64 64l384 0c35.3 0 64-28.7 64-64l0-256c0-35.3-28.7-64-64-64l-74.7 0-10.4-31.2C356.4 45.2 338.1 32 317.4 32L194.6 32c-20.7 0-39 13.2-45.5 32.8zM256 192a96 96 0 1 1 0 192 96 96 0 1 1 0-192z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faCamera = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   8996: (bb, Lb, Qb) => {
+     var Yb = Qb(9002);
+     Lb.d = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+ ... (60 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3490-L3500` → after: `L443-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L443-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L443-L451) · [Before (L3490-L3500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3490-L3500)

```diff
-     var KF = IF(2338);
-     const sF = "controllerPadShopOpen",
-       AF = FF => KF.n.includes(FF),
-       uF = FF => Object.values(FF).some((FF => !1 !== FF.canBuy && !FF.isRewardedAd)),
-       iF = (FF, cF, IF) => {
-         var KF, sF, uF, iF;
-         const bF = FF.filter((FF => !AF(FF))),
-           oF = null !== cF && FF.includes(cF) ? cF : null;
-         return null !== oF && !AF(oF) && IF(oF) ? oF : null !== (KF = null !== (sF = null !== (uF = null !== (iF = bF.find(IF)) && void 0 !== iF ? iF : bF[0]) && void 0 !== uF ? uF : oF) && void 0 !== sF ? sF : FF[0]) && void 0 !== KF ? KF : null
-       },
-       bF = FF => FF.userInput || FF.isRewardedAd || "boolean" === typeof FF.isSelected ? null : JSON.stringify([FF.image, FF.cost, FF.currency, FF.amount, FF.customTitle, FF.buyButtonText, FF.description, FF.canBuy])
+     var Qb = "cart-shopping",
+       Yb = [128722, "shopping-cart"],
+       Vb = "f07a",
+       Hb = "M24-16C10.7-16 0-5.3 0 8S10.7 32 24 32l45.3 0c3.9 0 7.2 2.8 7.9 6.6l52.1 286.3c6.2 34.2 36 59.1 70.8 59.1L456 384c13.3 0 24-10.7 24-24s-10.7-24-24-24l-255.9 0c-11.6 0-21.5-8.3-23.6-19.7l-5.1-28.3 303.6 0c30.8 0 57.2-21.9 62.9-52.2L568.9 69.9C572.6 50.2 557.5 32 537.4  … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [640, 512, Yb, Vb, Hb]
+     }, Lb.faCartShopping = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 640, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3502-L3505` → after: `L453-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L453-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L453-L521) · [Before (L3502-L3505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3502-L3505)

```diff
-   10863: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => oF,
-       f: () => rF
+   9034: (bb, Lb) => {
+     var Qb = "check",
+       Yb = [10003, 10004],
+       Vb = "f00c",
+       Hb = "M434.8 70.1c14.3 10.4 17.5 30.4 7.1 44.7l-256 352c-5.5 7.6-14 12.3-23.4 13.1s-18.5-2.7-25.1-9.3l-128-128c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l101.5 101.5 234-321.7c10.4-14.3 30.4-17.5 44.7-7.1z";
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.h = Lb.d
+   },
+   9042: (bb, Lb) => {
+     var Qb = "chess-knight",
+       Yb = [9822],
+       Vb = "f441",
+       Hb = "M192-32c106 0 192 86 192 192l0 133.5c0 17-6.8 33.2-18.7 45.2L320 384 370.8 434.7c8.5 8.5 13.2 20 13.2 32 0 25-20.3 45.2-45.2 45.3L45.3 512c-25 0-45.2-20.3-45.2-45.3 0-12 4.8-23.5 13.2-32L64 384 64 349.4c0-18.7 8.2-36.4 22.3-48.6l89.7-76.8-48 0-12.1 12.1c-12.7 12.7-30  … [truncated]
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3507-L3532` → after: `L523-L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L523-L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L523-L2975) · [Before (L3507-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3507-L3532)

```diff
-     var KF = IF(83),
-       sF = IF(1710),
-       AF = IF(2293),
-       uF = IF(1661),
-       iF = IF(1685),
-       bF = IF(1490);
-     const oF = () => {
-         const FF = (0, uF.r)();
-         if ((0, KF.useEffect)((() => {
-             (0, uF.k)()
-           }), []), !FF) return null;
-         const {
-           ControllerCategory: cF
-         } = FF;
-         return (0, bF.jsx)(iF.e, {
-           children: (0, bF.jsx)(cF, {})
- ... (10 more removed lines; see GitHub link above)
+     var Qb = "circle-info",
+       Yb = ["info-circle"],
+       Vb = "f05a",
+       Hb = "M256 512a256 256 0 1 0 0-512 256 256 0 1 0 0 512zM224 160a32 32 0 1 1 64 0 32 32 0 1 1 -64 0zm-8 64l48 0c13.3 0 24 10.7 24 24l0 88 8 0c13.3 0 24 10.7 24 24s-10.7 24-24 24l-80 0c-13.3 0-24-10.7-24-24s10.7-24 24-24l24 0 0-64-24 0c-13.3 0-24-10.7-24-24s10.7-24 24-24z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.faCircleInfo = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 512, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   9082: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
+     });
+     var Qb = "circle-plus",
+       Yb = ["plus-circle"],
+ ... (2437 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3534-L3549` → after: `L2977-L2978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR2977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L2977-L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L2977-L2978) · [Before (L3534-L3549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3534-L3549)

```diff
-       C: () => MF,
-       G: () => oF,
-       J: () => DF,
-       L: () => pF,
-       P: () => fF,
-       R: () => BF,
-       V: () => bF,
-       Z: () => rF,
-       c: () => JF,
-       g: () => eF,
-       k: () => RF,
-       n: () => tF,
-       p: () => YF,
-       t: () => zF,
-       w: () => kF,
-       y: () => QF
+       b: () => Vb,
+       c: () => Hb
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3551-L3669` → after: `L2980-L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR2980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L2980-L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L2980-L2983) · [Before (L3551-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3551-L3669)

```diff
-     var KF = IF(34),
-       sF = IF(1945),
-       AF = IF(10665),
-       uF = IF(10668),
-       iF = IF(3694);
-     const bF = FF => (0, uF.g)(FF),
-       oF = FF => {
-         const cF = FF.getBoundingClientRect();
-         return {
-           x: cF.left + cF.width / 2,
-           y: cF.top + cF.height / 2
-         }
-       },
-       rF = (FF, cF, IF) => ({
-         bubbles: !0,
-         cancelable: !0,
- ... (103 more removed lines; see GitHub link above)
+     var Yb = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/179.js` (Changed code · before: `L3671-L3674` → after: `L2985-L2986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3aR2985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-da068d1cdffba75f8c6ce28e021f3b5a01f16df1249155c860a87ce09d68ff3a) · [After (L2985-L2986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/179.js#L2985-L2986) · [Before (L3671-L3674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/179.js#L3671-L3674)

```diff
-       DF = FF => {
-         var cF, IF, KF, sF;
-         return null !== (cF = null !== (IF = null !== (KF = FF.getAttribute("data-pad-key")) && void 0 !== KF ? KF : FF.getAttribute("href")) && void 0 !== IF ? IF : null === (sF = FF.querySelector("a[href]")) || void 0 === sF ? void 0 : sF.getAttribute("href")) && void 0 !== cF  … [truncated]
-       }
+       Vb = Yb,
+       Hb = Yb
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/180.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/180.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L4-L313` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L13) · [Before (L4-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L4-L313)

```diff
-   10912: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => dF,
-       f: () => yF
-     });
-     var KF = IF(83),
-       sF = IF(34),
-       AF = IF(3874),
-       uF = IF(5187),
-       iF = IF(1307),
-       bF = IF(10919);
-     const oF = 6,
-       rF = 4,
-       GF = ["HudMove-inventory", "HudLocked-inventory"];
- 
-     function kF(FF) {
- ... (294 more removed lines; see GitHub link above)
+   10377: (bb, Lb) => {
+     var Qb = "youtube",
+       Yb = [61802],
+       Vb = "f167",
+       Hb = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     Lb.c = {
+       prefix: "fab",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L315-L439` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L15-L24) · [Before (L315-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L315-L439)

```diff
-   10919: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => GF,
-       d: () => zF
-     });
-     var KF = IF(83),
-       sF = IF(34),
-       AF = IF(10897),
-       uF = IF(3874),
-       iF = IF(10910),
-       bF = IF(10901),
-       oF = IF(5187);
- 
-     function rF(FF) {
-       const cF = FF.getBoundingClientRect();
-       return cF.width > 0 && cF.height > 0 ? (0, AF.i)(cF) : null
- ... (109 more removed lines; see GitHub link above)
+   39226: (bb, Lb) => {
+     var Qb = "anchor",
+       Yb = [9875],
+       Vb = "f13d",
+       Hb = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L441-L462` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L26-L28) · [Before (L441-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L441-L462)

```diff
-   10897: (FF, cF, IF) => {
-     IF.d(cF, {
-       A: () => kF,
-       C: () => oF,
-       G: () => YF,
-       J: () => AF,
-       c: () => sF,
-       e: () => iF,
-       i: () => KF,
-       k: () => zF,
-       m: () => QF,
-       n: () => rF,
-       p: () => uF,
-       s: () => BF,
-       u: () => GF,
-       x: () => bF
- ... (6 more removed lines; see GitHub link above)
+   8962: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L464-L585` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L30-L38) · [Before (L464-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L464-L585)

```diff
- 
-     function sF(FF) {
-       return {
-         x: (FF.left + FF.right) / 2,
-         y: (FF.top + FF.bottom) / 2
-       }
-     }
- 
-     function AF(FF) {
-       return 0 === FF.length ? null : FF.reduce(((FF, cF) => ({
-         left: Math.min(FF.left, cF.left),
-         top: Math.min(FF.top, cF.top),
-         right: Math.max(FF.right, cF.right),
-         bottom: Math.max(FF.bottom, cF.bottom)
-       })))
-     }
- ... (106 more removed lines; see GitHub link above)
+     var Qb = "bolt",
+       Yb = [9889, "zap"],
+       Vb = "f0e7",
+       Hb = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBolt = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L587-L685` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L40-L49) · [Before (L587-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L587-L685)

```diff
-   10890: (FF, cF, IF) => {
-     IF.d(cF, {
-       B: () => oF,
-       D: () => QF,
-       F: () => kF,
-       G: () => GF,
-       e: () => iF,
-       i: () => tF,
-       m: () => VF,
-       n: () => SF,
-       p: () => bF,
-       q: () => YF,
-       t: () => rF,
-       x: () => pF,
-       y: () => RF
-     });
- ... (83 more removed lines; see GitHub link above)
+   9065: (bb, Lb) => {
+     var Qb = "circle",
+       Yb = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Vb = "f111",
+       Hb = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.c
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L687-L788` → after: `L51-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L51-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L51-L60) · [Before (L687-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L687-L788)

```diff
-   10910: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF,
-       f: () => AF,
-       j: () => sF,
-       k: () => uF,
-       n: () => kF,
-       p: () => oF,
-       r: () => GF,
-       u: () => rF,
-       v: () => bF
-     });
-     var KF = IF(3816);
-     const sF = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
-       AF = {
-         J: "jump",
- ... (86 more removed lines; see GitHub link above)
+   39231: (bb, Lb) => {
+     var Qb = "cloud",
+       Yb = [9729],
+       Vb = "f0c2",
+       Hb = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L790-L834` → after: `L62-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L62-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L62-L71) · [Before (L790-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L790-L834)

```diff
-   10901: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF,
-       h: () => rF
-     });
-     var KF = IF(10897),
-       sF = IF(10890),
-       AF = IF(3816),
-       uF = IF(3866);
-     const iF = 2,
-       bF = new Set(["effects"]),
-       oF = (FF, cF, IF) => {
-         const KF = (0, sF.t)(cF).includes(FF) ? FF : (0, sF.t)(FF).includes(cF) ? cF : null;
-         if (null === KF || "joystick" === KF || "chat" === KF) return !1;
-         const iF = KF === FF ? cF : FF;
-         if ("menu" === KF) return (0, uF.t)(iF, IF.hudElements[iF]);
- ... (29 more removed lines; see GitHub link above)
+   39238: (bb, Lb) => {
+     var Qb = "club",
+       Yb = [9827],
+       Vb = "f327",
+       Hb = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.d
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L836-L842` → after: `L73-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L73-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L73-L82) · [Before (L836-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L836-L842)

```diff
-   10665: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => sF,
-       f: () => KF
-     });
-     const KF = "controllerOpenKeyboard",
-       sF = "controllerKeyboardVisible"
+   39242: (bb, Lb) => {
+     var Qb = "diamond",
+       Yb = [9830],
+       Vb = "f219",
+       Hb = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.c
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L844-L933` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L84-L93) · [Before (L844-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L844-L933)

```diff
-   10781: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => JF,
-       e: () => RF,
-       h: () => tF,
-       j: () => VF,
-       n: () => pF,
-       q: () => fF
-     });
-     var KF = IF(450),
-       sF = IF(83),
-       AF = IF(1710),
-       uF = IF(1393),
-       iF = IF(34),
-       bF = IF(49),
-       oF = IF(10772);
- ... (74 more removed lines; see GitHub link above)
+   9416: (bb, Lb) => {
+     var Qb = "flag",
+       Yb = [127988, 61725],
+       Vb = "f024",
+       Hb = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.e
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L935-L961` → after: `L95-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L95-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L95-L126) · [Before (L935-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L935-L961)

```diff
-   10772: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => AF,
-       d: () => KF,
-       h: () => sF
-     });
-     const KF = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
-     const sF = new class {
-         constructor() {
-           this.lastSendMs = -1 / 0
-         }
-         claim(FF) {
-           return !(FF - this.lastSendMs < 2e3) && (this.lastSendMs = FF, !0)
-         }
-         nextClaimMs() {
-           return this.lastSendMs + 2e3
- ... (11 more removed lines; see GitHub link above)
+   9551: (bb, Lb) => {
+     var Qb = "heart",
+       Yb = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Vb = "f004",
+       Hb = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
+   },
+   39251: (bb, Lb) => {
+     var Qb = "hexagon",
+       Yb = [11043],
+       Vb = "f312",
+       Hb = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L963-L966` → after: `L128-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L128-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L128-L141) · [Before (L963-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L963-L966)

```diff
-   10880: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => iF,
-       h: () => bF
+   9848: (bb, Lb) => {
+     var Qb = "person-military-pointing",
+       Yb = [],
+       Vb = "e54a",
+       Hb = "M214.9 14.1C202 15.2 192 26 192 39 192 52.8 203.2 64 217 64l151 0c8.8 0 16-7.2 16-16l0-30.6C384 8 376 .7 366.7 1.4L214.9 14.1zM208 112c0 44.2 35.8 80 80 80s80-35.8 80-80c0-5.5-.6-10.8-1.6-16L209.6 96c-1 5.2-1.6 10.5-1.6 16zM40 224c-22.1 0-40 17.9-40 40s17.9 40 40 40l1 … [truncated]
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.c
+   },
+   8813: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L968-L1041` → after: `L143-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L143-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L143-L205) · [Before (L968-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L968-L1041)

```diff
-     var KF = IF(26),
-       sF = IF(1582),
-       AF = IF(120);
-     const uF = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
-       damageTaken: {
-         pattern: [45],
- ... (58 more removed lines; see GitHub link above)
+     var Qb = "plus",
+       Yb = [10133, 61543, "add"],
+       Vb = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, "2b", Vb]
+     }, Lb.faPlus = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = "2b", Lb.svgPathData = Vb, Lb.aliases = Yb
+   },
+   9975: (bb, Lb) => {
+     var Qb = "snowflake",
+       Yb = [10052, 10054],
+       Vb = "f2dc",
+       Hb = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Lb.c = {
+       prefix: "fas",
+ ... (47 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1043-L1048` → after: `L207-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L207-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L207-L252) · [Before (L1043-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L1043-L1048)

```diff
-   10878: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => sF,
-       e: () => uF,
-       i: () => iF,
-       j: () => bF
+   39261: (bb, Lb) => {
+     var Qb = [9728],
+       Yb = "f185",
+       Vb = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
+     Lb.b = {
+       prefix: "fas",
+       iconName: "sun",
+       icon: [576, 512, Qb, Yb, Vb]
+     }, Lb.f = Lb.b
+   },
+   39270: (bb, Lb) => {
+     var Qb = "triangle",
+       Yb = [9650],
+       Vb = "f2ec",
+       Hb = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
+     Lb.c = {
+ ... (30 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1050-L1064` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L254-L273) · [Before (L1050-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L1050-L1064)

```diff
-     var KF = IF(34);
-     const sF = "touchSprintChanged";
-     let AF = !0;
- 
-     function uF() {
-       return AF
-     }
- 
-     function iF(FF) {
-       FF !== AF && (AF = FF, KF.k.YG(sF, FF))
-     }
- 
-     function bF(FF, cF) {
-       return null !== FF && null !== cF && FF > cF
-     }
+     var Qb = "wifi",
+       Yb = ["wifi-3", "wifi-strong"],
+       Vb = "f1eb",
+       Hb = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.faWifi = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 576, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
+   },
+   10254: (bb, Lb) => {
+     var Qb = "wrench",
+       Yb = [128295],
+       Vb = "f0ad",
+       Hb = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     Lb.e = {
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/180.js` (Changed code · before: `L1066-L1095` → after: `L275-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4caR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-32d9202d2ee67caa15d94c494de166ad1f5625f52caa0f4ac48df1b81e58d4ca) · [After (L275-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/180.js#L275-L281) · [Before (L1066-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/180.js#L1066-L1095)

```diff
-   10763: (FF, cF, IF) => {
-     function KF(FF, cF) {
-       return !FF.hidden && (cF || !FF.isRewardedAd)
-     }
- 
-     function sF(FF) {
-       return "object" === typeof FF ? FF.option : FF
-     }
- 
-     function AF(FF, cF) {
-       var IF;
-       if ("dropdown" === (null === (IF = FF.userInput) || void 0 === IF ? void 0 : IF.type) && "object" === typeof FF.userInput.dropdownOptions[0]) {
-         for (const IF of FF.userInput.dropdownOptions)
-           if (sF(IF) === cF) return "object" === typeof IF ? IF.cost : FF.cost;
-         console.error("Didn't find matching option for dropdown item. Item:", FF, "input:", cF)
-       }
- ... (14 more removed lines; see GitHub link above)
+   10273: (bb, Lb, Qb) => {
+     var Yb = Qb(8962);
+     Lb.b = {
+       prefix: Yb.prefix,
+       iconName: Yb.iconName,
+       icon: [Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData]
+     }, Lb.e = Lb.b, Yb.prefix, Yb.iconName, Yb.width, Yb.height, Yb.aliases, Yb.unicode, Yb.svgPathData, Yb.aliases
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/181.js` (tjvbl.ddc90569 → c6caxy.bad429cd)

- **File**: `bundles/preprod.bloxd.io/chunks/js/181.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L4-L93` → after: `L5-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L5-L14) · [Before (L4-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L4-L93)

```diff
-   39651: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => BF,
-       i: () => SF,
-       m: () => QF,
-       p: () => tF,
-       q: () => kF,
-       s: () => VF,
-       t: () => JF
-     });
-     var KF = IF(36439),
-       sF = IF(3793),
-       AF = IF(3798),
-       uF = IF(10705),
-       iF = IF(1710),
-       bF = IF(39656),
- ... (74 more removed lines; see GitHub link above)
+   39226: (bb, Lb) => {
+     var Qb = "anchor",
+       Yb = [9875],
+       Vb = "f13d",
+       Hb = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L95-L98` → after: `L16-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L16-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L16-L18) · [Before (L95-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L95-L98)

```diff
-   10705: (FF, cF, IF) => {
-     IF.d(cF, {
-       e: () => AF,
-       g: () => sF
+   8962: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L100-L113` → after: `L20-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L20-L28) · [Before (L100-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L100-L113)

```diff
-     let KF = null;
-     const sF = function(FF) {
-         const cF = {
-           cycle: FF,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return KF = cF, () => {
-           KF === cF && (KF = null)
-         }
-       },
-       AF = () => {
-         var FF;
-         return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
-       }
+     var Qb = "bolt",
+       Yb = [9889, "zap"],
+       Vb = "f0e7",
+       Hb = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.faBolt = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = Vb, Lb.svgPathData = Hb, Lb.aliases = Yb
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L115-L149` → after: `L30-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L30-L39) · [Before (L115-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L115-L149)

```diff
-   41677: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => uF
-     });
-     var KF = IF(41675),
-       sF = IF(1490);
-     const AF = 1.5;
- 
-     function uF(FF) {
-       let {
-         zoom: cF,
-         zoomInLabel: IF,
-         zoomOutLabel: uF
-       } = FF;
-       return (0, sF.jsxs)("div", {
-         className: "ClientGameMapZoomControls",
- ... (19 more removed lines; see GitHub link above)
+   9065: (bb, Lb) => {
+     var Qb = "circle",
+       Yb = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       Vb = "f111",
+       Hb = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.c
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L151-L173` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L41-L50) · [Before (L151-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L151-L173)

```diff
-   41560: (FF, cF, IF) => {
-     function KF(FF, cF, IF) {
-       var KF;
-       const {
-         width: sF,
-         height: AF
-       } = IF, uF = null !== (KF = FF.text) && void 0 !== KF ? KF : FF, iF = (uF.x / 100 - .5) * sF, bF = (uF.y / 100 - .5) * AF, oF = sF / 2 - cF.x;
-       if (null !== FF.text && Math.abs(iF) <= oF && bF >= cF.top - AF / 2 && bF <= AF / 2 - cF.bottom) return {
-         x: uF.x,
-         y: uF.y
-       };
-       const rF = Math.min(0 === iF ? 1 / 0 : oF / Math.abs(iF), bF > 0 ? (AF / 2 - cF.bottom) / bF : bF < 0 ? (cF.top - AF / 2) / bF : 1 / 0);
-       return !Number.isFinite(rF) || rF < 0 ? {
-         x: 50,
-         y: 50
-       } : {
- ... (7 more removed lines; see GitHub link above)
+   39231: (bb, Lb) => {
+     var Qb = "cloud",
+       Yb = [9729],
+       Vb = "f0c2",
+       Hb = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L175-L247` → after: `L52-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L52-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L52-L61) · [Before (L175-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L175-L247)

```diff
-   41675: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => sF,
-       f: () => KF,
-       g: () => bF,
-       j: () => rF,
-       m: () => kF,
-       p: () => GF
-     });
-     const KF = {
-         zoom: 1,
-         x: 0,
-         y: 0
-       },
-       sF = 12,
-       AF = {
- ... (57 more removed lines; see GitHub link above)
+   39238: (bb, Lb) => {
+     var Qb = "club",
+       Yb = [9827],
+       Vb = "f327",
+       Hb = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.d
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L249-L268` → after: `L63-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L63-L72) · [Before (L249-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L249-L268)

```diff
-   41584: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => uF
-     });
-     var KF = IF(83),
-       sF = IF(41563),
-       AF = IF(1490);
- 
-     function uF(FF) {
-       let {
-         icon: cF
-       } = FF;
-       const IF = (0, KF.useCallback)((FF => {
-         null === FF || void 0 === FF || FF.replaceChildren((0, sF.c)(cF))
-       }), [cF]);
-       return (0, AF.jsx)("span", {
- ... (4 more removed lines; see GitHub link above)
+   39242: (bb, Lb) => {
+     var Qb = "diamond",
+       Yb = [9830],
+       Vb = "f219",
+       Hb = "M17 215L215 17C225.9 6.1 240.6 0 256 0s30.1 6.1 41 17L495 215c10.9 10.9 17 25.6 17 41s-6.1 30.1-17 41L297 495c-10.9 10.9-25.6 17-41 17s-30.1-6.1-41-17L17 297C6.1 286.1 0 271.4 0 256s6.1-30.1 17-41z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.e = Lb.c
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L270-L419` → after: `L74-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L74-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L74-L83) · [Before (L270-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L270-L419)

```diff
-   41563: (FF, cF, IF) => {
-     IF.d(cF, {
-       c: () => fF,
-       f: () => pF
-     });
-     const KF = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAP0lEQVR4nGNgoAD8h2L8Cqz6T4IxLsVwyZwTb+CYAZ9imCI5Gx+cisEK73/7jYLRFcKtxqcIwzPE+BymgXwAABikVOyJwpyoAAAAAElFTkSuQmCC",
-       sF = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAUUlEQVR4nGNgIAP8x4FRwH8w+OqOim+LYyiGSLzQR8G/DipgKgy2Vvqfc+INmEZm4zQRphCniTA3wRXeFseuECQIwlfbmMEYxsfqc2KChyAAANDbei83hMJpAAAAAElFTkSuQmCC",
-       AF = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAVElEQVR4nGNgIAP8x4FRwH8QePfuFQq+dO44hmKwxOMHN1Hw4b3bMRW6unv/zznxBkwjs3GaCFOI00SYm2AKQWysCkGCILxm6TwwhvGx+pyY4CEIAG45h2BiJfmeAAAAAElFTkSuQmCC";
-     var uF = IF(41567);
-     const iF = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIAP8J0bs//M750GCKPg5Qgyh8OT2Vf870vxR8MntqzAVysnL/wcBmCIQAIlhVQjCMIUwPobCjAC7/+XZSSgYJIZVoZGWKlwRiI1NISwosGHSAAAPvV+9cOwRMQAAAABJRU5ErkJggg==";
-     var bF = IF(41569);
-     var oF = IF(41576);
-     var rF = IF(41581);
-     const GF = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADwAAAA8CAYAAAA6/NlyAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAf0lEQVR4nO3VsQkEIRCG0ek/MbwWbMXk4u1kOBi4bWANhA0U3oM/9zOZCAAAAAAm8lf/Nza+1+NiNym4BKfgEjxOCR6Th7ZPX9rsI2I3Q/AluAnugvOU4Fw8M6vnKnaTgkvwEFyC8/TgtniWZovdpOAS3AR3we2UYAAAAI … [truncated]
-     IF(83);
-     const kF = IF.p + "static/media/quest_search.b4f00072d5f134fdf189ecb8a48edc99.svg";
- ... (134 more removed lines; see GitHub link above)
+   9416: (bb, Lb) => {
+     var Qb = "flag",
+       Yb = [127988, 61725],
+       Vb = "f024",
+       Hb = "M64 32C64 14.3 49.7 0 32 0S0 14.3 0 32L0 480c0 17.7 14.3 32 32 32s32-14.3 32-32l0-121.6 62.7-18.8c41.9-12.6 87.1-8.7 126.2 10.9 42.7 21.4 92.5 24 137.2 7.2l37.1-13.9c12.5-4.7 20.8-16.6 20.8-30l0-247.7c0-23-24.2-38-44.8-27.7l-11.8 5.9c-44.9 22.5-97.8 22.5-142.8 0-36.4- … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.e
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L421-L429` → after: `L85-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L85-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L85-L94) · [Before (L421-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L421-L429)

```diff
-   41689: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => sF
-     });
-     var KF = IF(39344);
- 
-     function sF(FF, cF) {
-       FF.playSound(cF, (0, KF.h)("rpgHandleSmallLeather"), 1, 1), FF.playSound(cF, "chestOpen", .6, 1)
-     }
+   9551: (bb, Lb) => {
+     var Qb = "heart",
+       Yb = [128153, 128154, 128155, 128156, 128420, 129293, 129294, 129505, 9829, 10084, 61578],
+       Vb = "f004",
+       Hb = "M241 87.1l15 20.7 15-20.7C296 52.5 336.2 32 378.9 32 452.4 32 512 91.6 512 165.1l0 2.6c0 112.2-139.9 242.5-212.9 298.2-12.4 9.4-27.6 14.1-43.1 14.1s-30.8-4.6-43.1-14.1C139.9 410.2 0 279.9 0 167.7l0-2.6C0 91.6 59.6 32 133.1 32 175.8 32 216 52.5 241 87.1z";
+     Lb.b = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.b
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L431-L509` → after: `L96-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L96-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L96-L105) · [Before (L431-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L431-L509)

```diff
-   41669: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => iF
-     });
-     var KF = IF(83),
-       sF = IF(41675);
-     const AF = 4,
-       uF = .0015;
- 
-     function iF(FF, cF, IF, iF) {
-       const [bF, oF] = (0, KF.useState)(sF.f);
-       (0, KF.useEffect)((() => {
-         oF(sF.f)
-       }), [IF]), (0, KF.useEffect)((() => {
-         const IF = FF.current;
-         if (!cF || !IF) return;
- ... (63 more removed lines; see GitHub link above)
+   39251: (bb, Lb) => {
+     var Qb = "hexagon",
+       Yb = [11043],
+       Vb = "f312",
+       Hb = "M33.5 220.3c-12.7 22.2-12.7 49.4 0 71.5l96.2 168.1c12.8 22.4 36.7 36.2 62.5 36.2l191.6 0c25.8 0 49.7-13.8 62.5-36.2l96.2-168.1c12.7-22.2 12.7-49.4 0-71.5L446.3 52.2C433.5 29.8 409.6 16 383.8 16L192.2 16c-25.8 0-49.7 13.8-62.5 36.2L33.5 220.3z";
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [576, 512, Yb, Vb, Hb]
+     }, Lb.d = Lb.c
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L511-L547` → after: `L107-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L107-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L107-L116) · [Before (L511-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L511-L547)

```diff
-   39656: (FF, cF, IF) => {
-     IF.d(cF, {
-       b: () => sF,
-       f: () => AF
-     });
-     var KF = IF(83);
-     class sF {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(FF) {
-         if (FF !== this.value) {
-           this.value = FF;
-           for (const FF of this.listeners) FF()
-         }
-       }
- ... (21 more removed lines; see GitHub link above)
+   9768: (bb, Lb) => {
+     var Qb = "moon",
+       Yb = [127769, 9214],
+       Vb = "f186",
+       Hb = "M256 0C114.6 0 0 114.6 0 256S114.6 512 256 512c68.8 0 131.3-27.2 177.3-71.4 7.3-7 9.4-17.9 5.3-27.1s-13.7-14.9-23.8-14.1c-4.9 .4-9.8 .6-14.8 .6-101.6 0-184-82.4-184-184 0-72.1 41.5-134.6 102.1-164.8 9.1-4.5 14.3-14.3 13.1-24.4S322.6 8.5 312.7 6.3C294.4 2.2 275.4 0 256 … [truncated]
+     Lb.e = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.i = Lb.e
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L549-L552` → after: `L118-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L118-L120) · [Before (L549-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L549-L552)

```diff
-   36521: (FF, cF, IF) => {
-     IF.d(cF, {
-       d: () => sF,
-       e: () => uF
+   8813: (bb, Lb) => {
+     Object.defineProperty(Lb, "__esModule", {
+       value: !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L554-L798` → after: `L122-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L122-L129) · [Before (L554-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L554-L798)

```diff
-     const KF = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
-       threshold: 10n ** 171n,
-       suffix: "SQig"
-     }, {
-       threshold: 10n ** 168n,
-       suffix: "QiQig"
-     }, {
- ... (229 more removed lines; see GitHub link above)
+     var Qb = "plus",
+       Yb = [10133, 61543, "add"],
+       Vb = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Lb.definition = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [448, 512, Yb, "2b", Vb]
+     }, Lb.faPlus = Lb.definition, Lb.prefix = "fas", Lb.iconName = Qb, Lb.width = 448, Lb.height = 512, Lb.ligatures = Yb, Lb.unicode = "2b", Lb.svgPathData = Vb, Lb.aliases = Yb
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L800-L801` → after: `L131-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L131-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L131-L140) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L800-L801)

```diff
-   22373: FF => {
-     FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   9975: (bb, Lb) => {
+     var Qb = "snowflake",
+       Yb = [10052, 10054],
+       Vb = "f2dc",
+       Hb = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Lb.c = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.c
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/181.js` (Changed code · before: `L803-L804` → after: `L142-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7e18a5efb5aab1e87a9d05668966121c9104c45e...build/preprod.bloxd.io/c6caxy.bad429cd#diff-a24e276282600ded4dbdd2ef5bd8c5e683eebf4dba3494557c368667a1be2bb8) · [After (L142-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/c6caxy.bad429cd/bundles/preprod.bloxd.io/chunks/js/181.js#L142-L151) · [Before (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7e18a5efb5aab1e87a9d05668966121c9104c45e/bundles/preprod.bloxd.io/chunks/js/181.js#L803-L804)

```diff
-   24807: FF => {
-     FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   39253: (bb, Lb) => {
+     var Qb = "spade",
+       Yb = [9824],
+       Vb = "f2f4",
+       Hb = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     Lb.d = {
+       prefix: "fas",
+       iconName: Qb,
+       icon: [512, 512, Yb, Vb, Hb]
+     }, Lb.f = Lb.d
```
