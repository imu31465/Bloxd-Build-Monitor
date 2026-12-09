# Changed — Bundle Modifications Report (Part 061 / 133)

- **Updated at**: `2026-12-10T00:50 JST`
- **Part**: `61 / 133` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 060](part-060.md) · [Part 062 →](part-062.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/246.js` (i61msn.7a9e44af → 8wx45.6e265ffb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/246.js` (34 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768)

#### 9. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L78-L82` → after: `L36-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L36-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L36-L62) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L78-L82)

```diff
-     const pP = vP("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       xP = vP("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,D&#%$+##$#4+#+##$ … [truncated]
-       LP = new Map,
-       HP = new Map;
-     let ZP = -1;
+   },
+   39658: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Bt,
+       h: () => Ct,
+       k: () => jt,
+       n: () => Dt
+     });
+     var Lt = ht(39680),
+       Rt = ht(3042),
+       At = ht(39708),
+       bt = ht(3050),
+       Ut = ht(37208),
+       Gt = ht(2230),
+       et = ht(5371),
+       kt = ht(5624),
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L84-L101` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L64-L66) · [Before (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L84-L101)

```diff
-     function nP(PP, JP, RP) {
-       ZP !== (0, wP.g)() && (ZP = (0, wP.g)(), LP.clear(), HP.clear());
-       let AP = PP.get(JP);
-       return void 0 === AP && (AP = RP(), void 0 !== AP && PP.set(JP, AP)), AP
-     }
-     const DP = vP("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
-       TP = vP("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
-       hP = vP(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
-       aP = vP("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
-       YP = vP(">O`+#%#)$)%9$", "none|sniper", yP),
-       iP = vP("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", yP),
-       WP = jP("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
-       mP = jP("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
-       OP = vP("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (PP => "" === PP ? null : Number(PP))),
-       rP = vP("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
-       XP = vP(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
- ... (2 more removed lines; see GitHub link above)
+     function Yt() {
+       return "undefined" === typeof WebAssembly
+     }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L103-L107` → after: `L68-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L68-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L68-L83) · [Before (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L103-L107)

```diff
-     function cP(PP) {
-       const JP = pP(PP);
-       return null !== JP ? JP : nP(LP, PP, (() => {
-         const JP = (0, wP.f)(PP);
-         return void 0 === JP ? void 0 : (0, IP.J)(JP)
+     function Bt() {
+       return (0, Lt.e)()
+     }
+ 
+     function Dt() {
+       if (Yt()) return "this browser has no WebAssembly";
+       const tt = (0, Rt.k)();
+       return "compile" === tt || "instantiate" === tt ? `the core wasm didn't load here (${(0,Rt.h)()})` : null
+     }
+     async function Mt(tt) {
+       return await (0, ot.j)(), await (0, At.f)(At.e, void 0, tt)
+     }
+ 
+     function Ct() {
+       Yt() || (0, It.g)((() => {
+         Mt()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L111-L113` → after: `L87-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L87-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L87-L92) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L111-L113)

```diff
-     function FP(PP) {
-       const JP = xP(PP);
-       return null !== JP ? JP : nP(HP, PP, (() => {
+     function jt() {
+       if (Yt()) return async () => ((0, et.f)("unsupported", 0), lt("unsupported", "This browser has no WebAssembly"), !1);
+       const tt = {
+         reloadFailedDownload: !0
+       };
+       return Mt(tt), async () => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L115-L116` → after: `L94-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L94-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L94-L119) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L115-L116)

```diff
-         return null !== (JP = (0, IP.F)(cP(PP))) && void 0 !== JP ? JP : void 0
-       }))
+         const ht = performance.now();
+         await Mt(tt);
+         const Lt = (performance.now() - ht) / 1e3;
+         if ((0, Rt.R)()) return (0, et.f)("ready", Lt), it || (it = !0, (0, Rt.V)((() => {
+           if ("call" !== (0, Rt.k)()) return;
+           const tt = (0, Rt.j)(),
+             pt = (0, Tt.o)(tt, Rt.A, Rt._),
+             ht = (0, Rt.o)().buffer.byteLength,
+             Lt = (0, Tt.h)(pt.kind, pt.refusedBytes),
+             At = Lt ? "alloc_failed" : pt.kind,
+             bt = (0, rt.h)(ht),
+             Ut = Lt ? `_r${Math.floor(Math.log2(pt.refusedBytes))}` : "",
+             Gt = (0, Kt.c)();
+           null === Gt && console.warn("A JS client wasm call turned wasm off without naming its site: call markWasmFailedAt, not markBloxdWasmFailed");
+           const et = new Error((0, ft.b)(tt, ht, pt));
+           if (tt instanceof Error && void 0 !== tt.stack) {
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L119-L120` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L122-L123) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L119-L120)

```diff
-     function kP(PP) {
-       return DP(PP)
+     function lt(tt, pt) {
+       (0, mt.f)(Qt, `Bloxd wasm ${tt}, so the game can't start: ${pt}`, pt, tt)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L124` → after: `L138-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L138-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L138-L140) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L124)

```diff
-       return TP(PP)
+       if (tt instanceof WebAssembly.RuntimeError) return !0;
+       const pt = tt instanceof Error ? tt.stack : void 0;
+       return "string" === typeof pt && At.test(pt)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L127-L128` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L143-L150) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L127-L128)

```diff
-     function eP(PP) {
-       return hP(PP)
+     function Ut(tt, pt, ht) {
+       var Rt;
+       const bt = tt instanceof Error ? tt.name : "thrown",
+         Ut = (tt instanceof Error && null !== (Rt = tt.stack) && void 0 !== Rt ? Rt : "").split("\n").filter((tt => At.test(tt))).slice(0, 8).map((tt => tt.trim())),
+         Gt = null === pt ? "wasm memory unknown" : `wasm memory ${Math.round(pt/2**20)} MB`,
+         et = null === ht.panic ? "" : `, panic: ${(0,Lt.l)(ht.panic)}`,
+         kt = `${bt}: ${tt instanceof Error?tt.message:String(tt)}`;
+       return `${(0,Lt.q)(ht.kind,ht.refusedBytes)} ${kt} (${Gt})${et}${Ut.length>0?` | ${Ut.join(" < ")}`:""}`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L132` → after: `L155-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L155-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L155-L163) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L132)

```diff
-       return aP(PP)
+       var pt;
+       let ht = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(tt instanceof Error) || !Gt.test(tt.message)) return {};
+       if (!("detached" in ht)) return {
+         arrayBufferDetached: "absent"
+       };
+       return {
+         arrayBufferDetached: (0, Rt.R)(null === (pt = (0, Rt.N)(ht, "detached")) || void 0 === pt ? void 0 : pt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L136` → after: `L168-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L168-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L168-L901) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L136)

```diff
-       return YP(PP)
+       let pt = "[object Object]";
+       try {
+         pt = String(tt)
+       } catch {}
+       if ("[object Object]" !== pt) return pt;
+       try {
+         var ht, Lt;
+         return null !== (ht = null === (Lt = JSON.stringify(tt)) || void 0 === Lt ? void 0 : Lt.slice(0, kt)) && void 0 !== ht ? ht : pt
+       } catch {
+         return pt
+       }
+     }
+   },
+   39739: (tt, pt, ht) => {
+     tt.exports = ht.p + "static/media/bloxd_wasm_bg.4d33b17341ed45975e7b.wasm"
+   },
+ ... (718 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L139-L140` → after: `L904-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L904-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L904-L927) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L139-L140)

```diff
-     function BP(PP) {
-       return iP(PP)
+     function Tt() {
+       const tt = Ip.zRyR();
+       var pt = Ht(tt[0], tt[1]).slice();
+       return Ip.y7pL(tt[0], 4 * tt[1], 4), pt
+     }
+ 
+     function Ot(tt, pt) {
+       let ht, Lt;
+       try {
+         const Rt = Gp(tt, Ip.PgOQ),
+           At = Qp,
+           bt = Tp(pt, Ip.PgOQ, Ip.hHSO),
+           Ut = Qp,
+           Gt = Ip.ihW5(Rt, At, bt, Ut);
+         return ht = Gt[0], Lt = Gt[1], St(Gt[0], Gt[1])
+       } finally {
+ ... (8 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L144` → after: `L931-L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L931-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L931-L946) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L144)

```diff
-       return 0 !== mP(PP)
+       return 0 !== Ip.QcyN(tt)
+     }
+ 
+     function Kt(tt, pt) {
+       const ht = Tp(tt, Ip.PgOQ, Ip.hHSO),
+         Lt = Qp,
+         Rt = Ip.FVmG(ht, Lt, pt);
+       if (Rt[1]) throw Op(Rt[0])
+     }
+ 
+     function it() {
+       Ip.JrCG()
+     }
+ 
+     function qt() {
+       return Ip.JdEM() >>> 0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L148` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L950) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L148)

```diff
-       return OP(PP)
+       return 0 !== Ip.Ahrv(tt)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L152` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L954) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L152)

```diff
-       return 0 !== WP(PP)
+       return 0 !== Ip.BE8v(tt)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L156-L159` → after: `L958-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L958-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L958-L1006) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L156-L159)

```diff
-       const JP = rP(PP);
-       if (void 0 === JP || JP.startsWith(IP.p)) return null === JP || void 0 === JP ? void 0 : JP.slice(IP.p.length);
-       const RP = (0, wP.f)(PP);
-       return void 0 === RP ? void 0 : `${RP}${IP.t}${JP}`
+       Ip.rQvs(tt)
+     }
+ 
+     function Yt() {
+       return Ip.oHlO() >>> 0
+     }
+ 
+     function Bt() {
+       return Ip.aTgO() >>> 0
+     }
+ 
+     function Dt() {
+       return 0 !== Ip.mXzr()
+     }
+ 
+     function Mt() {
+ ... (33 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L163-L164` → after: `L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1010) · [Before (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L163-L164)

```diff
-       var JP;
-       return null !== (JP = XP(PP)) && void 0 !== JP ? JP : gP
+       Ip.zjhA(Nt(tt))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L169-L174` → after: `L1014-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1014-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1014-L1036) · [Before (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L169-L174)

```diff
-       if (null === bP) {
-         const PP = [],
-           JP = new IP.w(fP);
-         let RP = 0;
-         for (; !JP.done;) RP += (0, IP.L)(JP.next()), PP.push(RP);
-         bP = Object.freeze(PP)
+       return {
+         __proto__: null,
+         OOG2: {
+           __proto__: null,
+           fPuz: function(tt, pt) {
+             return Nt(Error(St(tt, pt)))
+           },
+           xeu2: function(tt, pt) {
+             throw new Error(St(tt, pt))
+           },
+           ZpQA: function(tt) {
+             Rp(tt).call()
+           },
+           aow8: function(tt, pt) {
+             console.error(St(tt, pt))
+           },
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L180` → after: `L1074-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1074-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1074-L1076) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L180)

```diff
-       return oP(PP)
+       bp === Ap.length && Ap.push(Ap.length + 1);
+       const pt = bp;
+       return bp = Ap[pt], Ap[pt] = tt, pt
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L184-L185` → after: `L1080-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1080-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1080-L1119) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L184-L185)

```diff
-       var RP;
-       return 0 !== ((null !== (RP = NP(PP)) && void 0 !== RP ? RP : 0) & JP)
+       if (!(tt instanceof pt)) throw new Error(`expected instance of ${pt.name}`)
+     }
+ 
+     function xt(tt, pt) {
+       return tt >>>= 0, zt().subarray(tt / 8, tt / 8 + pt)
+     }
+ 
+     function Ht(tt, pt) {
+       return tt >>>= 0, pp().subarray(tt / 4, tt / 4 + pt)
+     }
+ 
+     function Vt(tt, pt) {
+       return tt >>>= 0, Lp().subarray(tt / 1, tt / 1 + pt)
+     }
+     let ct = null;
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L189` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1123) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L189)

```diff
-       return uP(PP, IP.b.OnlyInSearch)
+       return Ap[tt]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L193` → after: `L1130-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1130-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1130-L1173) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L193)

```diff
-       return uP(PP, IP.b.OnlyInCategory)
+       return void 0 === tt || null === tt
+     }
+ 
+     function Gp(tt, pt) {
+       const ht = pt(2 * tt.length, 2) >>> 0;
+       return (null !== Jt && 0 !== Jt.byteLength || (Jt = new Uint16Array(Ip.memory.buffer)), Jt).set(tt, ht / 2), Qp = tt.length, ht
+     }
+ 
+     function ep(tt, pt) {
+       const ht = pt(4 * tt.length, 4) >>> 0;
+       return pp().set(tt, ht / 4), Qp = tt.length, ht
+     }
+ 
+     function kp(tt, pt) {
+       const ht = pt(1 * tt.length, 1) >>> 0;
+       return Lp().set(tt, ht / 1), Qp = tt.length, ht
+ ... (28 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L197` → after: `L1177-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1177-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1177-L1200) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L197)

```diff
-       return uP(PP, IP.b.DevOnly)
+       const pt = Rp(tt);
+       return function(tt) {
+         tt < 1028 || (Ap[tt] = bp, bp = tt)
+       }(tt), pt
+     }
+     let rp = new TextDecoder("utf-8", {
+       ignoreBOM: !0,
+       fatal: !0
+     });
+     rp.decode();
+     const fp = 2146435072;
+     let Kp = 0;
+     const ip = new TextEncoder;
+     "encodeInto" in ip || (ip.encodeInto = function(tt, pt) {
+       const ht = ip.encode(tt);
+       return pt.set(ht), {
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L201` → after: `L1204-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1204-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1204-L1210) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L201)

```diff
-       return !uP(PP, IP.b.HiddenByDefault) && void 0
+       if (void 0 !== Ip) return Ip;
+       void 0 !== tt && (Object.getPrototypeOf(tt) === Object.prototype ? ({
+         module: tt
+       } = tt) : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
+       const pt = Wt();
+       tt instanceof WebAssembly.Module || (tt = new WebAssembly.Module(tt));
+       return Yp(new WebAssembly.Instance(tt, pt), tt)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L204-L207` → after: `L1268-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1268-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1268-L1300) · [Before (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L204-L207)

```diff
-     function fJ(PP, JP, RP, AP) {
-       var fP;
-       const sP = null !== (fP = NP(PP)) && void 0 !== fP ? fP : 0;
-       return 0 !== (sP & IP.b.DisabledInPublicLobbies) && JP || 0 !== (sP & IP.b.DisabledInProduction) && !0 || !RP || !AP && 0 !== (sP & IP.b.DevOnly)
+     function Ut() {
+       let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt,
+         pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bt,
+         ht = arguments.length > 2 ? arguments[2] : void 0;
+       return (0, At.n)(tt, pt, ht)
+     }
+ 
+     function Gt(tt) {
+       return (0, Rt.I)((() => tt), Lt, bt)
+     }
+   },
+   39690: (tt, pt, ht) => {
+     function Lt(tt, pt) {
+       return new Error(`${tt}: ${pt instanceof Error?`${pt.name}: ${pt.message}`:String(pt)}`, {
+         cause: pt
+       })
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L212-L223` → after: `L1305-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1305-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1305-L1342) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L212-L223)

```diff
-       if (null === sJ) {
-         const PP = SP.split(IP.t),
-           JP = new Map,
-           RP = new IP.w(sP);
-         let AP = 0,
-           fP = 0;
-         for (; !RP.done;) {
-           AP += (0, IP.L)(RP.next());
-           const sP = RP.next();
-           JP.set(AP, Object.freeze(PP.slice(fP, fP + sP))), fP += sP
-         }
-         sJ = JP
+       return Gt ??= (async () => (0, Rt.b)((() => (0, Lt.H)(new URL(Ut()), (0, At.c)("bloxd_wasm_textures", "optional")))))().catch((tt => {
+         throw (0, bt.c)((0, Lt.L)(tt), tt)
+       })), Gt
+     }
+   },
+   39662: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => Lt,
+       h: () => At,
+       l: () => Gt,
+       o: () => bt,
+       q: () => Rt
+     });
+     const Lt = /^alloc_failed (\d+) bytes$/;
+ 
+     function Rt(tt, pt) {
+ ... (22 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/246.js` (Changed code · before: `L225` → after: `L1344-L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-394d82c12e7b0e0af967c746cb618a67fb9b9c196c4158efc203329cad7c9768) · [After (L1344-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/246.js#L1344-L1348) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/246.js#L225)

```diff
-       return sJ
+     }
+     const Ut = 300;
+ 
+     function Gt(tt) {
+       return tt.replace(/\s*\n\s*/g, " / ").slice(0, Ut)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/247.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/247.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L71` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L4) · [Before (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L4-L71)

```diff
-   43463: (PP, JP, RP) => {
-     var AP = {
-       "./breach-zero-uncaught.webp": 43472,
-       "./breach-zero.webp": 43474,
-       "./brood-father-uncaught.webp": 43478,
-       "./brood-father.webp": 43487,
-       "./carousel-uncaught.webp": 43489,
-       "./carousel.webp": 43494,
-       "./deadlock-uncaught.webp": 43498,
-       "./deadlock.webp": 43502,
-       "./doom-warlord-uncaught.webp": 43509,
-       "./doom-warlord.webp": 43515,
-       "./frost-revenant-uncaught.webp": 43524,
-       "./frost-revenant.webp": 43528,
-       "./hollow-choir-uncaught.webp": 43533,
-       "./hollow-choir.webp": 43542,
- ... (52 more removed lines; see GitHub link above)
+   37269: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L73` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L6-L8) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L73)

```diff
-       default: () => IR
+       ALL_DEV_TOOLS: () => bt,
+       coreDevTools: () => et,
+       devTools: () => Gt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L75-L238` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L10-L22) · [Before (L75-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L75-L238)

```diff
-     var AP = RP(71);
-     var fP = RP(16),
-       sP = RP(2532),
-       SP = RP(23),
-       GP = RP(3902),
-       lP = RP(1337),
-       wP = RP.n(lP),
-       IP = RP(1781),
-       gP = RP(1442),
-       jP = RP(6166),
-       vP = RP(1800),
-       yP = RP(1784),
-       zP = RP(2537),
-       pP = RP(1673),
-       xP = RP(2359),
-       LP = RP(2460),
- ... (148 more removed lines; see GitHub link above)
+     var Lt = ht(1026),
+       Rt = ht(1526),
+       At = ht(37272);
+     const bt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function Ut() {
+       const {
+         noaDevTools: tt
+       } = await ht.e(309).then((() => ht(45848)));
+       return tt
+     }
+     const Gt = new class {
+         constructor() {
+           this.loadHost = Ut, this.tools = bt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L240-L361` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L24-L25) · [Before (L240-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L240-L361)

```diff
-       }(null === SP || void 0 === SP ? void 0 : SP.description);
-       return (0, hP.jsxs)("div", {
-         className: "BoardChipTooltip",
-         children: [(0, hP.jsxs)("div", {
-           className: "BoardChipTooltipHeader",
-           children: [(0, hP.jsx)("span", {
-             className: "BoardChipTooltipIcon",
-             children: (0, hP.jsx)(WP, {
-               itemName: RP
-             })
-           }), (0, hP.jsx)(xP.d, {
-             text: null !== (JP = null === SP || void 0 === SP ? void 0 : SP.displayName) && void 0 !== JP ? JP : RP,
-             className: "BoardChipTooltipName"
-           })]
-         }), (void 0 !== GP || null !== lP) && (0, hP.jsxs)("div", {
-           className: "BoardChipTooltipBody",
- ... (106 more removed lines; see GitHub link above)
+         setHost(tt) {
+           this.tools = null === tt ? bt : tt.tools, this.loadHost = null === tt ? Ut : async () => tt
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L363-L371` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L27-L28) · [Before (L363-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L363-L371)

```diff
-       }
-       Xg(PP) {
-         this.entries = PP.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           entries: this.entries,
-           selectedId: this.selectedId
+         supports(tt) {
+           return this.tools.has(tt)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L373-L682` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L30-L32) · [Before (L373-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L373-L682)

```diff
-       }
-     }
-     const eP = {
-         codexAnyDifficulty: `${aP}:codexNeedsAny`,
-         codexNormalOnly: `${aP}:codexNeedsNormal`,
-         codexHardOnly: `${aP}:codexNeedsHard`
-       },
-       dP = {
-         codexContained: "Contained",
-         codexEncountered: "Sighted",
-         codexUnidentified: "Unknown"
-       },
-       KP = {
-         codexContained: `${aP}:codexContainedBadge`,
-         codexEncountered: `${aP}:codexEncounteredBadge`,
-         codexUnidentified: `${aP}:codexUnidentifiedBadge`
- ... (294 more removed lines; see GitHub link above)
+         async downloadScene(tt, pt) {
+           const ht = await this.loadHost();
+           await ht.downloadScene(tt, pt)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L684-L690` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L34-L36) · [Before (L684-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L684-L690)

```diff
-         if ("loadoutUpgrade" === RP || !AP || "loadoutEquip" === RP === fP || !fP && SP) return null;
-         return {
-           board: IJ(PP, {
-             ...JP,
-             loadoutPerkEquipped: !fP
-           }),
-           notice: jJ(fP ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", sP)
+         async setAmbientLightIntensity(tt) {
+           const pt = await this.loadHost();
+           await pt.setAmbientLightIntensity(tt)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L692-L785` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L38-L39) · [Before (L692-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L692-L785)

```diff
-       }(PP, AP, JP) : null
-     }
- 
-     function GJ(PP, JP, RP, AP) {
-       const fP = RP.loadoutOptionOwnedTier,
-         sP = RP.loadoutOptionName;
-       if ("loadoutEquip" === AP) return 0 === fP ? null : {
-         board: wJ(PP, JP, RP.loadoutOptionId, null),
-         notice: jJ("loadoutNoticeEquipped", sP)
-       };
-       const SP = "loadoutUnlock" === AP;
-       if (SP && 0 !== fP || "loadoutUpgrade" === AP && (0 === fP || fP >= RP.loadoutOptionTiers.length) || "loadoutUnequip" === AP) return null;
-       const GP = RP.loadoutOptionTiers[fP].loadoutTierCost;
-       if (!RJ(PP, GP)) return null;
-       const lP = {
-           ...RP,
- ... (78 more removed lines; see GitHub link above)
+         async capturePhoto(tt, pt, ht) {
+           return (await this.loadHost()).capturePhoto(tt, pt, ht)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L787-L804` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L41-L42) · [Before (L787-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L787-L804)

```diff
-       }
-       messageOpens(PP) {
-         return PP.loadoutMessageOpens
-       }
-       messageNotice(PP) {
-         return PP.loadoutNotice
-       }
-       openingSelection(PP) {
-         return zJ(PP, this.slot)
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           loadout: this.board,
-           slot: this.slot,
-           selectedId: this.selectedId,
- ... (2 more removed lines; see GitHub link above)
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L829-L926` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L46-L48) · [Before (L829-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L829-L926)

```diff
-         section: "right",
-         pv: "bottom",
-         act: "top"
-       },
-       nJ = (0, AP.createContext)({
-         step: null,
-         targetRef: () => {}
-       });
- 
-     function DJ() {
-       const {
-         step: PP,
-         targetRef: JP
-       } = (0, AP.useContext)(nJ);
-       return (RP, AP) => (null === PP || void 0 === PP ? void 0 : PP.kind) === RP && PP.id === AP ? JP : void 0
-     }
- ... (82 more removed lines; see GitHub link above)
+         tools: At.b,
+         downloadScene: async () => {
+           throw new Error("This client can't download the scene")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L928-L1309` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L50-L51) · [Before (L928-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L928-L1309)

```diff
-         children: [fP, null !== lP && null !== zP && (0, hP.jsx)(YJ, {
-           target: zP,
-           placement: ZJ[lP.kind],
-           onDismiss: RP,
-           children: wP
-         }, IP)]
-       })
-     }
- 
-     function YJ(PP) {
-       let {
-         target: JP,
-         placement: RP,
-         onDismiss: fP,
-         children: sP
-       } = PP;
- ... (366 more removed lines; see GitHub link above)
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1311-L1510` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L53-L54) · [Before (L1311-L1510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L1311-L1510)

```diff
-         children: [(0, hP.jsxs)("span", {
-           className: "LoadoutKitTop",
-           children: [(0, hP.jsx)("span", {
-             className: "LoadoutKitLabel",
-             children: AP(HJ.loadoutPerks)
-           }), (0, hP.jsx)("span", {
-             className: "LoadoutPerkCount",
-             children: AP(`${aP}:loadoutPerkCount`, {
-               equipped: String(sP.length),
-               max: String(fP.loadoutMaxPerks)
-             })
-           })]
-         }), (0, hP.jsx)("span", {
-           className: "LoadoutSockets",
-           children: Array.from({
-             length: fP.loadoutMaxPerks
- ... (184 more removed lines; see GitHub link above)
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1512-L1564` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L56-L57) · [Before (L1512-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L1512-L1564)

```diff
-         notice: CJ("locatorNoticeBought", fP)
-       }
-     }
- 
-     function QJ(PP, JP) {
-       return {
-         ...PP,
-         locatorEntries: PP.locatorEntries.map((PP => {
-           const RP = PP.locatorEntryId === JP;
-           return PP.locatorEntryArmed === RP ? PP : {
-             ...PP,
-             locatorEntryArmed: RP
-           }
-         }))
-       }
-     }
- ... (37 more removed lines; see GitHub link above)
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/247.js` (Changed code · before: `L1578-L1957` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-6e0b9eb69e94328949cf1f2d1085ec3f624352927ac93d09f61a49bcb62215d0) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/247.js#L60-L62) · [Before (L1578-L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/247.js#L1578-L1957)

```diff
- 
-     function VJ() {
-       return (0, hP.jsx)(hP.Fragment, {
-         children: Array.from({
-           length: 5
-         }, ((PP, JP) => (0, hP.jsx)("span", {
-           className: "LocatorFly",
-           children: (0, hP.jsx)("img", {
-             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
-             alt: "",
-             draggable: !1
-           })
-         }, JP)))
-       })
-     }
- 
- ... (364 more removed lines; see GitHub link above)
+     Lt.A && Gt.setHost(et), (0, Rt.H)((() => {
+       Gt.setHost(et)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/248.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/248.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016)

#### 1. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L2)

```diff
- export const ids = [248];
+ export const ids = [247, 248];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L4)

```diff
-   37164: (PP, JP, RP) => {
+   37272: (tt, pt, ht) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L6-L78` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L6) · [Before (L6-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L6-L78)

```diff
-       d: () => fP,
-       h: () => SP,
-       k: () => sP
-     });
-     var AP = RP(71);
-     const fP = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(PP) {
-         var JP;
-         return null !== (JP = this.inFlight.get(PP)) && void 0 !== JP ? JP : 0
-       }
-       setInFlight(PP, JP) {
-         this.getInFlight(PP) !== JP && (this.inFlight.set(PP, JP), this.notify())
-       }
- ... (57 more removed lines; see GitHub link above)
+       b: () => Lt
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L80-L184` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L8) · [Before (L80-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L80-L184)

```diff
-     var AP = RP(40554),
-       fP = RP(1442),
-       sP = RP(1486),
-       SP = RP(42437),
-       GP = RP(42497);
-     class lP {
-       constructor(PP, JP) {
-         var RP;
-         this.classes = PP, this.distanceKey = JP, this.markers = new Map, this.refs = new Map, this.viewport = {
-           width: window.innerWidth,
-           height: window.innerHeight
-         }, this.render = null, this.Yy = !1, this.ZH = () => {
-           this.viewport = {
-             width: window.innerWidth,
-             height: window.innerHeight
-           }
- ... (89 more removed lines; see GitHub link above)
+     const Lt = new Set(["chunkBorders"])
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L186` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L10) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L186)

```diff
-   43637: (PP, JP, RP) => {
+   37269: (tt, pt, ht) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L188` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L12-L14) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L188)

```diff
-       default: () => ES
+       ALL_DEV_TOOLS: () => bt,
+       coreDevTools: () => et,
+       devTools: () => Gt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L190-L6157` → after: `L16-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L16-L20) · [Before (L190-L6157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L190-L6157)

```diff
-     const AP = ["market", "demolition", "mining", "woodcutting", "farming"];
-     var fP = RP(71),
-       sP = RP(23),
-       SP = RP(42657),
-       GP = RP(3904),
-       lP = RP(3902),
-       wP = RP(43627),
-       IP = RP(4500);
-     const gP = "greenvilleBackpackView";
-     class jP {
-       constructor(PP, JP) {
-         this.lg = PP, this.onCentredBurst = JP, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
-       }
-       getView() {
-         return this.view
-       }
- ... (5952 more removed lines; see GitHub link above)
+     var Lt = ht(1026),
+       Rt = ht(1526),
+       At = ht(37272);
+     const bt = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function Ut() {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L6159-L6280` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L22-L24) · [Before (L6159-L6280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L6159-L6280)

```diff
-         t: fP
-       } = (0, XP.A)(), sP = JP.selected, SP = JP.deals[sP], [GP, , lP, wP] = SP, IP = Qs(JP, sP), gP = lP > RP;
-       return (0, nP.jsxs)(XJ, {
-         icon: (0, nP.jsx)(iJ, {
-           item: GP
-         }),
-         name: (0, nP.jsx)(Bs, {
-           deal: SP
-         }),
-         badges: (0, nP.jsx)(Ms, {
-           state: IP,
-           deal: SP
-         }),
-         children: [(0, nP.jsx)("dl", {
-           className: "GreenvilleBoardFacts",
-           children: (0, nP.jsxs)("div", {
- ... (106 more removed lines; see GitHub link above)
+         noaDevTools: tt
+       } = await ht.e(309).then((() => ht(45848)));
+       return tt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L6282-L6498` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L26-L28) · [Before (L6282-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L6282-L6498)

```diff
- 
-     function JS(PP) {
-       let {
-         address: JP,
-         large: RP,
-         rootRef: AP
-       } = PP;
-       const sP = function(PP) {
-           switch (PP.kind) {
-             case "junction":
-               return [{
-                 street: PP.along,
-                 number: null
-               }, {
-                 street: PP.cross,
-                 number: null
- ... (201 more removed lines; see GitHub link above)
+     const Gt = new class {
+         constructor() {
+           this.loadHost = Ut, this.tools = bt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L6500-L6853` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L30-L31) · [Before (L6500-L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L6500-L6853)

```diff
-       }(sP, hP, aP, YP, yP), WP = iP ? iP.key : null;
-       (0, fP.useLayoutEffect)((() => {
-         var PP, JP, RP, AP;
-         if (null === WP) return null === (RP = gP.current) || void 0 === RP || RP.cancel(), void(null === (AP = jP.current) || void 0 === AP || AP.cancel());
-         if (GP.current === WP) return;
-         if (GP.current = WP, SP) return;
-         const fP = (0, IP.b)();
-         null === (PP = gP.current) || void 0 === PP || PP.cancel(), gP.current = lP.current.animate(fP ? SS : sS, {
-           duration: fP ? 400 : 2200
-         }), null === (JP = jP.current) || void 0 === JP || JP.cancel(), !fP && wP.current && (jP.current = wP.current.animate(function(PP) {
-           const JP = `0 calc(${AS} + ${(1.4-1)*PP}px)`;
-           return [{
-             translate: "0 0",
-             easing: "ease-out"
-           }, {
-             translate: JP,
- ... (338 more removed lines; see GitHub link above)
+         setHost(tt) {
+           this.tools = null === tt ? bt : tt.tools, this.loadHost = null === tt ? Ut : async () => tt
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L6855-L7059` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L33-L34) · [Before (L6855-L7059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L6855-L7059)

```diff
-       }
-       getTarget() {
-         const PP = this.view.card;
-         return "step" === (null === PP || void 0 === PP ? void 0 : PP.kind) ? PP.target : null
-       }
-       getShownHome() {
-         if (!this.view.homeMarker) return null;
-         const PP = this.nav.getHomeGate(),
-           JP = this.getTarget();
-         return null === PP || JP && Math.hypot(JP.x - PP[0], JP.z - PP[1]) < 12 ? null : PP
-       }
-       frame(PP, JP) {
-         if (this.markers.setRender(PP), !this.markers.hasMarkers()) return;
-         const RP = this.getTarget();
-         RP && this.markers.update(vS, RP.x, RP.y + 1, RP.z, JP);
-         const AP = JP && this.getShownHome();
- ... (189 more removed lines; see GitHub link above)
+         supports(tt) {
+           return this.tools.has(tt)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7061-L7315` → after: `L36-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L36-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L36-L38) · [Before (L7061-L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7061-L7315)

```diff
-       }), [SP, GP]);
-       const lP = JP.getView().card;
-       return SP && (0, mP.createPortal)((0, nP.jsxs)(nP.Fragment, {
-         children: ["step" === (null === lP || void 0 === lP ? void 0 : lP.kind) && (0, nP.jsx)(oS, {
-           card: lP,
-           controller: JP,
-           wide: !RP
-         }), "jobs" === (null === lP || void 0 === lP ? void 0 : lP.kind) && (0, nP.jsx)(NS, {
-           card: lP,
-           controller: JP,
-           wide: !RP
-         })]
-       }), GP)
-     }
- 
-     function oS(PP) {
- ... (239 more removed lines; see GitHub link above)
+         async downloadScene(tt, pt) {
+           const ht = await this.loadHost();
+           await ht.downloadScene(tt, pt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7317-L7348` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L40-L42) · [Before (L7317-L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7317-L7348)

```diff
-         const SP = setTimeout((() => {
-           this.thunders.delete(SP), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - fP / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
-         }), fP / 60 * 1e3);
-         this.thunders.add(SP)
-       }
-       dispose() {
-         var PP;
-         null === (PP = this.flashAnimation) || void 0 === PP || PP.cancel(), this.flash.remove();
-         for (const JP of this.thunders) clearTimeout(JP);
-         this.thunders.clear()
-       }
-     }
-     const BS = {
-         rain: {
-           style: dS.d,
-           rate: .6
- ... (16 more removed lines; see GitHub link above)
+         async setAmbientLightIntensity(tt) {
+           const pt = await this.loadHost();
+           await pt.setAmbientLightIntensity(tt)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7350-L7387` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L44-L45) · [Before (L7350-L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7350-L7387)

```diff
-       },
-       QS = "greenvilleWeatherView";
-     class CS {
-       constructor(PP, JP, RP) {
-         this.api = PP, this.localPlayerId = JP, this.name = RP, this.sound = null, PP.preloadSounds([RP])
-       }
-       set(PP, JP) {
-         0 === PP ? this.stop() : this.sound ? this.sound.setRelativeVolume(PP).setMuffle(JP) : this.sound = this.api.playSound(this.localPlayerId, this.name, PP, 1, void 0, !0).setMuffle(JP)
-       }
-       stop() {
-         var PP;
-         null === (PP = this.sound) || void 0 === PP || PP.stop(), this.sound = null
-       }
-     }
-     class MS {
-       constructor(PP, JP, RP) {
- ... (22 more removed lines; see GitHub link above)
+         async capturePhoto(tt, pt, ht) {
+           return (await this.loadHost()).capturePhoto(tt, pt, ht)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7389-L7430` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L47-L48) · [Before (L7389-L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7389-L7430)

```diff
-         const GP = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
-         this.strength = GP > this.strength ? Math.min(GP, this.strength + AP / 2e4) : Math.max(GP, this.strength - AP / 2e4);
-         const lP = BS[this.shown];
-         lP && this.precipitation.onAfterRender(PP, this.strength * lP.rate);
-         const wP = (null === lP || void 0 === lP ? void 0 : lP.style) === dS.d ? this.strength * lP.rate : 0;
-         this.rain.set(.35 * wP, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * wP : 0, null)
-       }
-       dispose() {
-         var PP;
-         null === (PP = this.precipitation) || void 0 === PP || PP.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
-       }
-       muffle() {
-         return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
-       }
-     }
-     const US = {
- ... (26 more removed lines; see GitHub link above)
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7434-L7439` → after: `L52-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L52-L54) · [Before (L7434-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7434-L7439)

```diff
-         rain: {
-           modifier: "Rain",
-           icon: "cloud-rain",
-           nameKey: "greenvilleGame:weatherRain",
-           perkKey: "greenvilleGame:weatherPerkRain",
-           perk: "farmGold"
+         tools: At.b,
+         downloadScene: async () => {
+           throw new Error("This client can't download the scene")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7441-L7446` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L56-L57) · [Before (L7441-L7446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7441-L7446)

```diff
-         storm: {
-           modifier: "Storm",
-           icon: "cloud-bolt",
-           nameKey: "greenvilleGame:weatherStorm",
-           perkKey: "greenvilleGame:weatherPerkStorm",
-           perk: "deliveryGold"
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7448-L7453` → after: `L59-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L59-L60) · [Before (L7448-L7453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7448-L7453)

```diff
-         snow: {
-           modifier: "Snow",
-           icon: "cloud-snow",
-           nameKey: "greenvilleGame:weatherSnow",
-           perkKey: "greenvilleGame:weatherPerkSnow",
-           perk: "oreGold"
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7455-L7460` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L62-L63) · [Before (L7455-L7460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7455-L7460)

```diff
-         fog: {
-           modifier: "Fog",
-           icon: "cloud-fog",
-           nameKey: "greenvilleGame:weatherFog",
-           perkKey: "greenvilleGame:weatherPerkFog",
-           perk: "smugglerPrice"
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/248.js` (Changed code · before: `L7463-L7890` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-93d54e0c6618e0f72b74ac95702bd123d684c926d443bd9879c32ff86f91d016) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/248.js#L66-L68) · [Before (L7463-L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/248.js#L7463-L7890)

```diff
- 
-     function VS(PP) {
-       let {
-         controller: JP
-       } = PP;
-       (0, LP.l)(QS, null);
-       const {
-         t: RP
-       } = (0, XP.A)(), AP = JP ? JP.getWeather() : "clear";
-       if ("clear" === AP) return null;
-       const {
-         modifier: fP,
-         icon: sP,
-         nameKey: SP,
-         perkKey: GP,
-         perk: lP
- ... (412 more removed lines; see GitHub link above)
+     Lt.A && Gt.setHost(et), (0, Rt.H)((() => {
+       Gt.setHost(et)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/249.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/249.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L2)

```diff
- export const ids = [249, 273];
+ export const ids = [249];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L7` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L8) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L4-L7)

```diff
-   39503: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => wP,
-       h: () => lP
+   40286: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       isMoreOptionsInFooter: () => Vt,
+       isOnboardingShort: () => ct,
+       showOnboardingPopup: () => zt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L9-L13` → after: `L10-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L10-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L10-L31) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L9-L13)

```diff
-     var AP = RP(39491),
-       fP = RP(39487);
-     const sP = 16,
-       SP = 40;
-     let GP = null;
+     var Lt = ht(64),
+       Rt = ht(1330),
+       At = ht.n(Rt),
+       bt = ht(1418),
+       Ut = ht(1492),
+       Gt = ht(1631),
+       et = ht(2623),
+       kt = ht(1762),
+       mt = ht(1188),
+       Tt = ht(6106),
+       Ot = ht(1901),
+       rt = ht(432),
+       ft = ht(1894),
+       Kt = ht(2945),
+       it = ht(1348),
+       qt = ht(37536),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L16-L28` → after: `L34-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L34-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L34-L52) · [Before (L16-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L16-L28)

```diff
-       const JP = IP({
-         canvas: PP,
-         x: 0,
-         width: PP.width
-       }, SP);
-       if (null === JP || !(0, AP.b)(JP.pixels)) return null;
-       const RP = new Uint8Array(JP.cols * JP.rows);
-       for (let AP = 0; AP < RP.length; AP++) RP[AP] = 0 !== JP.pixels[4 * AP + 3] ? 1 : 0;
-       return {
-         cols: JP.cols,
-         rows: JP.rows,
-         drawn: RP
-       }
+       let {
+         open: pt,
+         onToggle: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": pt,
+         "aria-controls": pt ? Dt : void 0,
+         onClick: () => {
+           pt || (0, Tt.l)("more"), ht()
+         },
+         children: [Lt("homePage:onboardingMoreOptions"), (0, Bt.jsx)(Yt.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L32-L33` → after: `L60-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L60-L70) · [Before (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L32-L33)

```diff
-       const JP = IP((0, fP.b)(PP), sP);
-       return null !== JP && (0, AP.b)(JP.pixels)
+       return ft.c.default.colourGroups[tt].colours.map(((tt, pt) => {
+         let {
+           rbg: ht,
+           order: Lt
+         } = tt;
+         return {
+           rbg: ht,
+           order: Lt,
+           index: pt
+         }
+       })).sort(((tt, pt) => tt.order - pt.order))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L91-L112` → after: `L77-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L77-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L77-L79) · [Before (L91-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L91-L112)

```diff
-       await sP.l.load();
-       const RP = {
-           name: PP.name,
-           info: null,
-           colour: null !== (JP = PP.nameColour) && void 0 !== JP ? JP : "default",
-           ranks: PP.ranks,
-           effects: [],
-           health: null,
-           qS: null,
-           hideNameSeed: null,
-           player: !PP.isYou && void 0 === PP.relation
-         },
-         SP = document.createElement("canvas");
-       SP.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (6 more removed lines; see GitHub link above)
+       if (void 0 === pt || "default" !== (null === (ht = (0, Kt.j)(tt, pt)) || void 0 === ht ? void 0 : ht.cosmeticPack)) return null;
+       const Lt = (0, Kt.f)(pt);
+       return Lt && [Lt[0], Number(Lt[1])]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L140-L141` → after: `L82-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L82-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L82-L83) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L140-L141)

```diff
-     function xP() {
-       return !vP && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, wP.isWebKit)()
+     function dt(tt, pt, ht) {
+       return `${tt}_${pt}_${ht}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L145-L159` → after: `L87-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L87-L105) · [Before (L145-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L145-L159)

```diff
-       var JP;
-       vP || console.warn(`[loading-character] pictures are taken on the page, as their worker ${PP}`), vP = !0, null === (JP = jP) || void 0 === JP || JP.then((PP => {
-         PP.terminate()
-       }), (() => {})), jP = null;
-       for (const RP of zP.values()) RP("failed");
-       zP.clear()
-     }
- 
-     function HP() {
-       return jP ??= (async () => {
-         const PP = await async function() {
-           return await GP.ready(), GP.start()
-         }(), JP = new Promise(((JP, RP) => {
-           PP.onmessage = RP => {
-             var AP;
+       let {
+         label: pt,
+         colours: ht,
+         picked: Lt,
+         onPick: Rt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Bt.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: pt
+         }), (0, Bt.jsx)("div", {
+           className: "OnboardingSwatches",
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L161` → after: `L107-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L107-L108) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L161)

```diff
-               data: fP
+               rbg: ht,
+               index: bt
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L163-L189` → after: `L110-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L110-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L110-L129) · [Before (L163-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L163-L189)

```diff
-             "started" !== fP.type ? "failed" !== fP.type ? (null === (AP = zP.get(fP.id)) || void 0 === AP || AP(fP.url), zP.delete(fP.id)) : LP(`failed a picture (${fP.message})`) : JP(PP)
-           }, PP.onerror = PP => {
-             PP.preventDefault();
-             const JP = PP.message || "its script did not load or run";
-             LP(`stopped (${JP})`), RP(new Error(JP))
-           }
-         }));
-         return (0, lP.k)(JP, IP, `did not start in ${IP/1e3} s`).catch((JP => {
-           throw PP.terminate(), JP
-         }))
-       })(), jP
-     }
-     const ZP = 480,
-       nP = {
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
- ... (11 more removed lines; see GitHub link above)
+             return (0, Bt.jsx)("button", {
+               type: "button",
+               className: At()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: bt === Lt
+               }),
+               style: {
+                 backgroundColor: `rgb(${ht.join(",")})`
+               },
+               role: "radio",
+               "aria-checked": bt === Lt,
+               "aria-label": Ut("homePage:onboardingColour", {
+                 number: pt + 1
+               }),
+               onClick: () => {
+                 Rt(bt)
+               }
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L193-L220` → after: `L133-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L133-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L133-L213) · [Before (L193-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L193-L220)

```diff
-       const JP = Math.min(PP.width, Math.round(PP.height * fP.i));
-       return {
-         canvas: PP,
-         x: Math.round((PP.width - JP) / 2),
-         width: JP
-       }
-     }
- 
-     function hP(PP, JP, RP, fP) {
-       return new Promise((sP => {
-         let GP = !1;
-         const IP = fP => {
-           (0, AP.e)((() => {
-             if (!JP() || !PP.isConnected) return void sP();
-             const AP = TP(PP),
-               jP = aP(AP);
- ... (12 more removed lines; see GitHub link above)
+       let {
+         moreOptions: pt,
+         onToggleMoreOptions: ht,
+         moreOptionsBelowPresets: Rt
+       } = tt;
+       const {
+         t: Ut
+       } = (0, bt.A)(), {
+         userContext: Gt,
+         isUserContextUpdating: et
+       } = (0, Qt.d)(), [, kt] = (0, Lt.useReducer)((tt => tt + 1), 0), mt = (0, Lt.useRef)({}), Ot = (0, Lt.useRef)(null), ft = (0, Lt.useRef)({}), Kt = (0, It.d)(), Yt = {
+         ...Gt.getPlayerCosmetics(),
+         ...Ot.current
+       }, jt = (0, Lt.useRef)(null);
+       (0, Lt.useEffect)((() => {
+         var tt;
+ ... (65 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L222-L239` → after: `L215-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L215-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L215-L224) · [Before (L222-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L222-L239)

```diff
-                   canvas: RP,
-                   x: AP,
-                   width: fP
-                 } = PP;
-                 try {
-                   if ((0, wP.isBlink)()) {
-                     const PP = {
-                       resizeWidth: JP.width,
-                       resizeHeight: JP.height,
-                       resizeQuality: "low"
-                     };
-                     return createImageBitmap(RP, AP, 0, fP, RP.height, PP).then((PP => ({
-                       bitmap: PP,
-                       crop: {
-                         x: 0,
-                         width: PP.width
- ... (2 more removed lines; see GitHub link above)
+                   eyes: tt,
+                   skin: pt
+                 } = mt.current;
+                 Pt({
+                   ...Lt,
+                   ...void 0 !== tt && {
+                     eyes: dt("eyes", st("eyes", Lt.eyes)[0], tt)
+                   },
+                   ...void 0 !== pt && {
+                     skin: dt("skin", "0", pt)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L241-L287` → after: `L226-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L226-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L226-L231) · [Before (L241-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L241-L287)

```diff
-                   return createImageBitmap(RP).then((PP => ({
-                     bitmap: PP,
-                     crop: {
-                       x: AP,
-                       width: fP
-                     }
-                   })))
-                 } catch {
-                   return null
-                 }
-               }(AP, jP) : null;
-             if (null === mP) {
-               const PP = YP(AP);
-               return DP(nP.page, WP), null === PP ? void hP() : (iP(PP), void sP())
-             }
-             DP(nP.snapshot, WP);
- ... (31 more removed lines; see GitHub link above)
+                 })
+               },
+               children: (0, Bt.jsx)("div", {
+                 className: "OnboardingPresetImage",
+                 style: {
+                   backgroundImage: `url(/textures/charSkins/previews/character_${ht}_preview.png)`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L289-L293` → after: `L233-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L233-L234) · [Before (L289-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L289-L293)

```diff
-                 const wP = `did not answer in ${gP/1e3} s`;
-                 return (0, lP.k)(SP, gP, wP).catch((() => (LP(wP), "failed")))
-               }(PP.bitmap, PP.crop, jP.width, jP.height).catch((() => "failed"));
-               DP(nP.worker, WP), null !== JP && "failed" !== JP ? (iP(JP), sP()) : hP()
-             })()
+               })
+             }, ht)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L295-L297` → after: `L236-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L236-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L236-L272) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L295-L297)

```diff
-         };
-         IP(fP)
-       }))
+         }), Rt && (0, Bt.jsx)(Mt, {
+           open: pt,
+           onToggle: ht
+         }), pt && (0, Bt.jsxs)("div", {
+           ref: jt,
+           id: Dt,
+           className: "OnboardingMore",
+           children: [(0, Bt.jsx)("div", {
+             className: "OnboardingMorePreview",
+             children: (0, Bt.jsx)(ot.d, {
+               cosmetics: Yt
+             })
+           }), (0, Bt.jsxs)("div", {
+             className: "OnboardingMoreColours",
+             children: [(0, Bt.jsx)(Wt, {
+               label: Ut("homePage:onboardingEyeColour"),
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L302-L303` → after: `L280-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L280-L283) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L302-L303)

```diff
-         canvas: JP,
-         width: RP
+         disabled: pt,
+         loading: ht,
+         onPress: Lt,
+         withIcon: Rt
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L305-L310` → after: `L285-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L285-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L285-L296) · [Before (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L305-L310)

```diff
-       if (0 === RP || 0 === JP.height) return null;
-       const AP = Math.min(1, ZP / JP.height);
-       return {
-         width: Math.max(1, Math.round(RP * AP)),
-         height: Math.max(1, Math.round(JP.height * AP))
-       }
+       const {
+         t: At
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)(kt.e, {
+         className: "OnboardingSignInButton",
+         disabled: pt,
+         loading: ht,
+         onClick: Lt,
+         children: [Rt && (0, Bt.jsx)(Yt.e, {
+           name: "user"
+         }), At("appPrompts:signInAction")]
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L317-L356` → after: `L301-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L301-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L301-L316) · [Before (L317-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L317-L356)

```diff
-         canvas: RP,
-         x: AP,
-         width: fP
-       } = PP, SP = document.createElement("canvas");
-       SP.width = JP.width, SP.height = JP.height;
-       const GP = SP.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return GP ? (GP.drawImage(RP, AP, 0, fP, RP.height, 0, 0, SP.width, SP.height), (0, sP.b)(GP.getImageData(0, 0, SP.width, SP.height).data) ? SP.toDataURL("image/webp", .85) : null) : null
-     }
-   },
-   39491: (PP, JP, RP) => {
-     function AP(PP) {
-       for (let JP = 3; JP < PP.length; JP += 4)
-         if (0 !== PP[JP]) return !0;
-       return !1
- ... (24 more removed lines; see GitHub link above)
+         t: pt
+       } = (0, bt.A)();
+       return (0, Bt.jsxs)("div", {
+         className: "OnboardingSignIn",
+         children: [(0, Bt.jsx)(Yt.e, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, Bt.jsxs)("div", {
+           className: "OnboardingSignInText",
+           children: [(0, Bt.jsx)("span", {
+             children: pt("appPrompts:signInTitle")
+           }), (0, Bt.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: pt("appPrompts:optional")
+           })]
+         }), (0, Bt.jsx)(nt, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L358-L368` → after: `L318-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L318-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L318-L326) · [Before (L358-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L358-L368)

```diff
-           target: [0, 1.9, 0]
-         }
-       }
-   },
-   37188: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => sP,
-       e: () => wP
-     });
-     var AP = RP(1918),
-       fP = RP(37190);
+           withIcon: !1
+         })]
+       })
+     }
+     var Zt = ht(1479),
+       yt = ht(22),
+       Nt = ht(37277),
+       wt = ht(1771),
+       xt = ht(2084);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L371` → after: `L329-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L329-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L329-L407) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L371)

```diff
-       var JP;
+       const {
+         t: pt
+       } = (0, bt.A)(), {
+         userContext: ht,
+         isUserContextUpdating: Rt
+       } = (0, Qt.d)(), At = Rt ? null : ht.getPlayerName(), Ut = (0, Lt.useRef)(null), [Gt, et] = (0, Lt.useState)((() => null === At ? (0, Zt.c)() : null)), [mt, Ot] = (0, Lt.useState)(null), [rt, ft] = (0, Lt.useState)(!1), [Kt, it] = (0, Lt.useState)(!1), qt = (0, Lt.useRef)(" … [truncated]
+         Ut.current && (Ut.current.value = tt), et(tt)
+       }, st = (0, Lt.useRef)(!1);
+       (0, Lt.useEffect)((() => {
+         var tt, pt;
+         !Kt && st.current && (st.current = !1, null === (tt = Ut.current) || void 0 === tt || tt.focus(), null === (pt = Ut.current) || void 0 === pt || pt.select())
+       }), [Kt]);
+       const dt = (0, Lt.useRef)(null);
+       (0, Lt.useEffect)((() => {
+         var tt;
+         null !== mt && (null === (tt = dt.current) || void 0 === tt || tt.scrollIntoView({
+ ... (63 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L373-L374` → after: `L409-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L409-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L409-L484) · [Before (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L373-L374)

```diff
-         ...fP.d.store,
-         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
+         field: (0, Bt.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: dt,
+           onFocus: tt => {
+             tt.target === Ut.current && ft(!0)
+           },
+           children: [(0, Bt.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: pt("general:name")
+           }), null === jt && (0, Bt.jsx)(wt.b, {}), null !== jt && (0, Bt.jsxs)("div", {
+             className: "OnboardingNameRow",
+             children: [(0, Bt.jsx)(xt.b, {
+               className: "OnboardingNameInput",
+               ariaLabel: pt("general:name"),
+               maxLength: Zt.d,
+               defaultValue: jt,
+ ... (60 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L378-L403` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L488-L489) · [Before (L378-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L378-L403)

```diff
-     function SP(PP, JP) {
-       PP instanceof Promise ? PP.then(JP).catch((PP => {
-         console.error("Couldn't open the preview", PP)
-       })) : JP(PP)
-     }
-     class GP {
-       constructor(PP) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
-           this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
-         }))
-       }
-       show(PP) {
-         var JP;
-         this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
-       }
-       resize(PP, JP) {
- ... (10 more removed lines; see GitHub link above)
+     function Vt(tt) {
+       return tt < 500
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L405-L466` → after: `L491-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L491-L493) · [Before (L405-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L405-L466)

```diff
-     class lP {
-       constructor(PP) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
-           if (this.closed) PP.close();
-           else {
-             this.opened = PP, null !== this.size && PP.resize(...this.size);
-             for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
-             null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var PP, JP;
- ... (46 more removed lines; see GitHub link above)
+ 
+     function ct(tt) {
+       return tt < 320
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L468-L481` → after: `L495-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L495-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L495-L520) · [Before (L468-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L468-L481)

```diff
-     const wP = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(PP) {
-         this.host = PP
-       }
-       setDefaultHost(PP) {
-         this.makeDefault = PP
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+ 
+     function zt() {
+       const tt = {
+           finished: !1,
+           signIn: !1
+         },
+         pt = {
+           press: null
+         };
+       return Gt.NotificationProvider.showCustomPopup({
+         body: ht => (0, Bt.jsx)(Et, {
+           onFinish: pt => {
+             tt.finished || ((0, Tt.i)(), pt && (0, Tt.w)(), tt.finished = !0, tt.signIn = pt, ht())
+           },
+           doneRef: pt
+         }),
+ ... (10 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L483-L502` → after: `L522-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L522-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L522-L633) · [Before (L483-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L483-L502)

```diff
-         return this.host
-       }
-       openMob(PP) {
-         return new GP(this.current().openMob(PP))
-       }
-       openPet(PP) {
-         return new GP(this.current().openPet(PP))
-       }
-       openMobLineup(PP) {
-         return new GP(this.current().openMobLineup(PP))
-       }
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
- ... (4 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function Et(tt) {
+       let {
+         onFinish: pt,
+         doneRef: ht
+       } = tt;
+       const {
+         t: Rt
+       } = (0, bt.A)(), [Gt, et] = (0, Lt.useState)(!1), Ot = (0, Lt.useRef)(!1), rt = Ht((() => {
+         pt(Ot.current)
+       })), ft = tt => {
+         Ot.current = tt, et(tt), rt.submit()
+       };
+       (0, Lt.useEffect)((() => {
+ ... (96 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L505` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L636) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L505)

```diff
-   37184: (PP, JP, RP) => {
+   37536: (tt, pt, ht) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L507-L508` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L638) · [Before (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L507-L508)

```diff
-       e: () => AP.d,
-       i: () => AP.e
+       c: () => bt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L510-L521` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L640-L642) · [Before (L510-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L510-L521)

```diff
-     var AP = RP(37188);
-     class fP {
-       constructor(PP) {
-         this.load = PP, this.loaded = null, this.loading = null
-       }
-       run(PP) {
-         return null !== this.loaded ? PP(this.loaded) : (this.loading ??= this.load().then((PP => (this.loaded = PP, PP)), (PP => {
-           throw this.loading = null, PP
-         })), this.loading.then(PP))
-       }
-     }
-     class sP {
+     var Lt = ht(2391),
+       Rt = ht(1823);
+     const At = new class {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L523-L535` → after: `L644-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L644-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L644-L670) · [Before (L523-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L523-L535)

```diff
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), R … [truncated]
-       }
-       openMob(PP) {
-         return this.mobScene.run((JP => JP.openMobPreview(PP)))
-       }
-       openPet(PP) {
-         return this.mobScene.run((JP => JP.openPetPreview(PP)))
-       }
-       openMobLineup(PP) {
-         return this.mobScene.run((JP => JP.openMobLineupPreview(PP)))
-       }
-       openCharacter(PP, JP) {
-         return this.characterScene.run((RP => RP.openCharacterPreview(PP, JP)))
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(tt, pt) {
+         tt !== this.userContext && this.sendHeld(), this.userContext = tt;
+         for (const [Lt, Rt] of pt) this.pending.set(Lt, Rt);
+         if (null !== this.timer) return;
+         const ht = this.lastSentAt + 1100 - Date.now();
+         ht <= 0 ? this.send(tt) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), ht), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L540` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L684) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L540)

```diff
-   39476: (PP, JP, RP) => {
+   37277: (tt, pt, ht) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L543-L550` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L689) · [Before (L543-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L543-L550)

```diff
-       i: () => gP,
-       j: () => zP,
-       k: () => vP,
-       l: () => jP,
-       o: () => HP,
-       p: () => pP,
-       q: () => xP,
-       s: () => yP
+       f: () => rt
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L552-L579` → after: `L691-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L691-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L691-L701) · [Before (L552-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L552-L579)

```diff
-     const AP = 30,
-       fP = 4;
-     let sP = 0,
-       SP = [],
-       GP = !1,
-       lP = !1,
-       wP = Number.NEGATIVE_INFINITY,
-       IP = [];
- 
-     function gP() {
-       0 === sP && (GP = !1, lP = !1), sP++;
-       let PP = !1;
-       return () => {
-         PP || (PP = !0, sP--)
-       }
-     }
- ... (12 more removed lines; see GitHub link above)
+     var Lt = ht(707),
+       Rt = ht(1479),
+       At = ht(1429),
+       bt = ht(1348),
+       Ut = ht(2165);
+     const Gt = {
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L582-L586` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L704) · [Before (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L582-L586)

```diff
-       PP && (lP = !0)
-     }
- 
-     function yP() {
-       return lP
+       return Gt[tt]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L590` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L708) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L590)

```diff
-       GP = PP
+       return (0, Ut.d)(tt) ? "outdated" : tt instanceof Lt.b ? 429 === tt.httpCode ? "busy" : "server" : "offline"
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L593-L594` → after: `L711-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L711-L717) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L593-L594)

```diff
-     function pP() {
-       return sP > 0
+     function mt(tt, pt, ht) {
+       return (0, bt.postJsonWithMetricsCookiesAndJsonResponse)(`${At.clientSideServerUrls.indexUrl}${pt}`, ht, {
+         retries: 3
+       }, tt.getMetricsCookies()).catch((tt => (console.error("Bad response from the server when trying to change name:", pt, tt), {
+         outcome: "failed",
+         failure: kt(tt)
+       })))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L598` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L721) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L598)

```diff
-       return !(sP + SP.length > 0 && (GP || PP - wP < 1e3 / Math.min(sP > 0 ? AP : 1 / 0, ...SP.map((PP => PP.fps))) - fP)) && (wP = PP, !0)
+       return "outcome" in tt && "failed" === tt.outcome
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L602-L603` → after: `L725-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L725-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L725-L727) · [Before (L602-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L602-L603)

```diff
-       return IP.push(PP), () => {
-         IP = IP.filter((JP => JP !== PP))
+       return console.error("Error when trying to get with new name from DB", tt), {
+         outcome: "refused",
+         message: tt
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L607-L615` → after: `L749-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L749-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L749-L753) · [Before (L607-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L607-L615)

```diff
-     function HP() {
-       if (0 === IP.length) return;
-       const PP = IP;
-       IP = [];
-       for (const RP of PP) try {
-         RP()
-       } catch (JP) {
-         console.warn("[bloxd-previews] an after-draw callback threw", JP)
-       }
+     function Kt(tt, pt) {
+       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Lt = 1 === pt ? 1 : 10 ** (pt - 1),
+         At = String(Lt + Math.floor(ht() * (10 ** pt - Lt)));
+       return `${tt.slice(0,Rt.d-pt)}${At}`
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L617-L653` → after: `L755-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L755-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L755-L762) · [Before (L617-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L617-L653)

```diff
-   },
-   39496: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => fP
-     });
-     const AP = {
-       wait: function(PP) {
-         return new Promise((JP => {
-           setTimeout(JP, PP)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class fP {
-       constructor(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (21 more removed lines; see GitHub link above)
+     const it = [1, 2, 3, 4];
+     async function qt(tt, pt) {
+       const ht = await ft(tt, pt);
+       if ("taken" !== ht.outcome) return ht;
+       for (const Lt of it) {
+         const ht = Kt(pt, Lt),
+           Rt = await ft(tt, ht);
+         if ("taken" !== Rt.outcome) return Rt
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/249.js` (Changed code · before: `L655-L696` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559bR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-5c6ca3590b5bef51d9de752ebd24f76dc7ce7c1a6a19d6e616e0bed431a1559b) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/249.js#L764-L765) · [Before (L655-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/249.js#L655-L696)

```diff
-       async fetchWithRetries(PP) {
-         for (let JP = 0;; JP++) {
-           const RP = new URL(this.url);
-           if (JP > 0 && RP.searchParams.set("cache-bust", `${Date.now()}-${JP}`), await this.fetchWhole(RP, PP)) return this.scriptUrl = RP, !0;
-           if (JP >= 3 || PP.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** JP), PP.aborted) return !1
-         }
-       }
-       async fetchWhole(PP, JP) {
-         const RP = new AbortController;
-         let AP;
-         const fP = () => {
-             clearTimeout(AP), AP = setTimeout((() => {
-               RP.abort()
-             }), this.timing.stallMs)
-           },
- ... (26 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/250.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/250.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L4)

```diff
-   57209: (PP, JP, RP) => {
+   37345: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L6` → after: `L6-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L6-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L6)

```diff
-       e: () => sP
+       d: () => hp,
+       e: () => Dp,
+       i: () => vp,
+       m: () => np,
+       p: () => yp,
+       t: () => op,
+       x: () => Yp,
+       A: () => Bp,
+       C: () => Cp,
+       D: () => Zp,
+       G: () => Mp
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L8-L9` → after: `L18-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L18-L54) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L8-L9)

```diff
-     var AP = RP(71),
-       fP = RP(4940);
+     var Lt = ht(900),
+       Rt = ht(22),
+       At = ht(97),
+       bt = ht(1982),
+       Ut = ht(6304),
+       Gt = ht(5336),
+       et = ht(5341),
+       kt = ht(5438),
+       mt = ht(5435),
+       Tt = ht(39);
+     const {
+       windows: Ot,
+       target: rt,
+       stepDown: ft,
+       stepUp: Kt,
+       noGain: it,
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L12-L76` → after: `L57-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L57-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L57-L213) · [Before (L12-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L12-L76)

```diff
-       const sP = (0, AP.useRef)(null),
-         {
-           width: SP,
-           height: GP
-         } = (0, fP.b)(PP);
-       (0, AP.useEffect)((() => {
-         const RP = JP(PP.current);
-         return sP.current = RP, () => {
-           RP.close(), sP.current = null
-         }
-       }), [PP, JP]), (0, AP.useEffect)((() => {
-         SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
-       }), [SP, GP]), (0, AP.useEffect)((() => {
-         sP.current.show(RP)
-       }), [RP])
-     }
- ... (49 more removed lines; see GitHub link above)
+       const {
+         fast: Lt,
+         masked: Rt,
+         longFrame: At,
+         paced: bt
+       } = tt;
+       return !At && (Lt && !bt || pt) ? Rt && !ht ? "hold" : "rise" : Rt ? tt.dropping ? "break" : "hold" : (At ? Lt || pt : Lt && !ht) ? "hold" : "break"
+     }
+     const Ct = Ot.windowMs,
+       jt = Ot.settleMs,
+       lt = Ot.graceMs,
+       Xt = Ot.minIntervals,
+       st = 1e3 * Xt / Ct,
+       dt = Math.floor(1e4 / Ct),
+       Wt = it.backoffMs,
+       ut = it.maxMs;
+ ... (141 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L80-L86` → after: `L217-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L217-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L217-L651) · [Before (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L80-L86)

```diff
-     }
-     const GP = SP([0, 0, 0], [0, 0, 0], .07),
-       lP = (0, fP.d)((0, AP.g)(GP), "mobIdle"),
-       wP = SP([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       IP = SP([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       gP = (0, fP.d)((0, AP.g)(wP), "gunReady"),
-       jP = (0, fP.d)((0, AP.g)(IP), "gunAimed")
+       watch(tt, pt, ht, Lt, Rt, At) {
+         const bt = this.climbed;
+         null !== bt && !Lt && !Rt && ++bt.heldWindows >= Kt.heldWindows && (this.climbed = null, this.record(At, tt, "held"), this.hooks.held(this.step)), Lt ? (this.dropRun += pt, this.dropRunFpsSum += tt * pt, this.dropRunMasked ||= Rt, Rt || (this.dropRunClean += pt, this.drop … [truncated]
+         const Ut = null !== this.climbed ? Kt : ft;
+         if (this.dropRun >= (this.dropRunMasked ? Ut.maskedWindows : Ut.dropWindows)) {
+           const pt = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             ht = this.dropRunClean >= ft.dropWindows && pt < this.noGainFps[this.step] * it.heavierShare;
+           this.resetDropRun();
+           const Lt = this.climbed;
+           return void(null !== Lt ? (this.failUp(this.step, Lt.from, tt, At), this.climbed = Lt.below) : this.step < this.lowest && (ht || this.waitOver(At)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+             fromFps: pt,
+             early: !this.waitOver(At),
+             judged: 0,
+             fpsSum: 0,
+ ... (419 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L88` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L653) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L88)

```diff
-   37190: (PP, JP, RP) => {
+   37353: (tt, pt, ht) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L90` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L655) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L90)

```diff
-       d: () => sP
+       b: () => At
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L92-L108` → after: `L657-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L657-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L657-L678) · [Before (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L92-L108)

```diff
-     const AP = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       fP = {
-         ...AP,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       sP = {
-         player: AP,
-         store: fP,
-         showcase: {
-           ...fP,
- ... (1 more removed lines; see GitHub link above)
+     var Lt = ht(97),
+       Rt = ht(776);
+ 
+     function At(tt, pt, ht) {
+       if ("webgpu" === tt) return ht ? ((0, Lt.seedGpuVendor)(ht), {
+         vendor: ht,
+         renderer: ""
+       }) : null;
+       try {
+         const ht = function(tt, pt) {
+           if ("transferControlToOffscreen" in pt) return "webgl" === tt ? pt.getContext("webgl2") : pt.getContext("webgl");
+           return pt.getContext("webgl2")
+         }(tt, pt);
+         "webgl" === tt && ht && (0, Rt.D)(ht);
+         const At = null === ht || void 0 === ht ? void 0 : ht.getExtension("WEBGL_debug_renderer_info");
+         if (ht && At) {
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/250.js` (Changed code · before: `L110-L365` → after: `L680-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437bR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-0b10e580fbf118a7214b99104d15778e3dea3c1750188120a90d4153ff01437b) · [After (L680-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/250.js#L680-L683) · [Before (L110-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/250.js#L110-L365)

```diff
-       }
-   },
-   42643: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => fP,
-       e: () => sP
-     });
-     const AP = new WeakMap;
- 
-     function fP(PP, JP) {
-       return AP.set(PP, JP), PP
-     }
- 
-     function sP(PP) {
-       var JP;
-       return null !== (JP = AP.get(PP)) && void 0 !== JP ? JP : null
- ... (240 more removed lines; see GitHub link above)
+         ht && (0, Rt.H)(String(ht.getParameter(ht.VENDOR)), String(ht.getParameter(ht.RENDERER)))
+       } catch {}
+       return null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/251.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/251.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L4)

```diff
-   57586: (PP, JP, RP) => {
+   37457: (tt, pt, ht) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L6-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L6)

```diff
-       MobPreview: () => gP
+       MAX_BLOCK_ID: () => Lt,
+       armourReductionOf: () => yt,
+       clipSizeOf: () => Zt,
+       creativeAltNames: () => Up,
+       creativeCategoryOf: () => Jt,
+       creativeItemCategories: () => Ut,
+       creativeItemCategoryIcons: () => Gt,
+       creativeItemIds: () => St,
+       descriptionOf: () => Ft,
+       displayNameOf: () => gt,
+       dropsNothing: () => xt,
+       enchantmentPerksOf: () => zt,
+       gunTypeOf: () => wt,
+       harvestsNullLevelOf: () => Ht,
+       isDevOnlyItem: () => Lp,
+       itemIsDisabled: () => Ap,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L8-L14` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L31-L51) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L8-L14)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
-       sP = RP.n(fP),
-       SP = RP(57209),
-       GP = RP(37184),
-       lP = RP(57206),
-       wP = RP(1536);
+     const Lt = 8646,
+       Rt = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       At = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       bt = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       Ut = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       Gt = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L17` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L54-L58) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L17)

```diff
-       return GP.i.openMob(PP)
+       let pt = null;
+       return ht => {
+         var Lt;
+         return pt ??= (0, kt.q)(tt, 10218), null !== (Lt = pt[ht]) && void 0 !== Lt ? Lt : 0
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L46-L60` → after: `L62-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L62-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L62-L68) · [Before (L46-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L46-L60)

```diff
-       const sP = (0, AP.useRef)(null),
-         {
-           width: SP,
-           height: GP
-         } = (0, fP.b)(PP);
-       (0, AP.useEffect)((() => {
-         const RP = JP(PP.current);
-         return sP.current = RP, () => {
-           RP.close(), sP.current = null
-         }
-       }), [PP, JP]), (0, AP.useEffect)((() => {
-         SP <= 0 || GP <= 0 || sP.current.resize(SP, GP)
-       }), [SP, GP]), (0, AP.useEffect)((() => {
-         sP.current.show(RP)
-       }), [RP])
+       const Lt = Tt(tt);
+       let Rt = null,
+         At = [];
+       return tt => {
+         const bt = Lt(tt);
+         if (0 !== bt) return null === Rt && (Rt = pt.split(kt.m), At = new Array(Rt.length)), At[bt - 1] ??= ht(Rt[bt - 1])
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L72-L80` → after: `L71-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L71-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L71-L76) · [Before (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L72-L80)

```diff
-     function sP(PP, JP) {
-       let [RP, AP, fP] = PP;
-       return [0, .5, 1].map((PP => ({
-         timeFraction: PP,
-         rotation: {
-           aP: "catmull-rom-spline",
-           point: [RP, AP, fP + (.5 === PP ? JP : 0)]
-         }
-       })))
+     function rt(tt) {
+       return tt
+     }
+ 
+     function ft(tt) {
+       return tt === kt.c ? null : (0, kt.s)(tt)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L84-L113` → after: `L85-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L85-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L85-L159) · [Before (L84-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L84-L113)

```diff
-       return {
-         ZP: 3200,
-         loop: !0,
-         DP: {
-           Root: {
-             timeline: [0, .5, 1].map((PP => ({
-               timeFraction: PP,
-               position: {
-                 aP: "catmull-rom-spline",
-                 point: [0, .5 === PP ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((PP => ({
-               timeFraction: PP,
- ... (14 more removed lines; see GitHub link above)
+       It !== (0, et.h)() && (It = (0, et.h)(), qt.clear(), ot.clear());
+       let Lt = tt.get(pt);
+       return void 0 === Lt && (Lt = ht(), void 0 !== Lt && tt.set(pt, Lt)), Lt
+     }
+     const Yt = Ot("_$IQ+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Bt = Ot("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Dt = Ot(".O`+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Mt = Ot("&HR+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       Ct = Ot(">O`+#%#)$)%9$", "none|sniper", rt),
+       jt = Ot("*O`+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", rt),
+       lt = Tt("]%DY+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       Xt = Tt("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       st = Ot("$]Q+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (tt => "" === tt ? null : Number(tt))),
+       dt = Ot("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       Wt = Ot(",IQ+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       ut = Ot(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+ ... (59 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L156-L159` → after: `L164-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L164-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L164-L180) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L156-L159)

```diff
-       return {
-         ...fP.d.store,
-         yaw: fP.d.store.yaw + (null !== (JP = AP.c[PP].previewYaw) && void 0 !== JP ? JP : 0)
-       }
+       return null !== (pt = Wt(tt)) && void 0 !== pt ? pt : mt
+     }
+     let Et = null;
+ 
+     function St() {
+       if (null === Et) {
+         const tt = [],
+           pt = new kt.n(Rt);
+         let ht = 0;
+         for (; !pt.done;) ht += (0, kt.w)(pt.next()), tt.push(ht);
+         Et = Object.freeze(tt)
+       }
+       return Et
+     }
+ 
+     function Jt(tt) {
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L163-L165` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L184-L185) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L163-L165)

```diff
-       PP instanceof Promise ? PP.then(JP).catch((PP => {
-         console.error("Couldn't open the preview", PP)
-       })) : JP(PP)
+       var ht;
+       return 0 !== ((null !== (ht = Pt(tt)) && void 0 !== ht ? ht : 0) & pt)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L167-L187` → after: `L187-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L187-L189) · [Before (L167-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L167-L187)

```diff
-     class GP {
-       constructor(PP) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, SP(PP, (PP => {
-           this.closed ? PP.close() : (this.opened = PP, null !== this.size && PP.resize(this.size.width, this.size.height), null !== this.view && PP.show(this.view))
-         }))
-       }
-       show(PP) {
-         var JP;
-         this.view = PP, null === (JP = this.opened) || void 0 === JP || JP.show(PP)
-       }
-       resize(PP, JP) {
-         var RP;
-         this.size = {
-           width: PP,
-           height: JP
-         }, null === (RP = this.opened) || void 0 === RP || RP.resize(PP, JP)
- ... (5 more removed lines; see GitHub link above)
+ 
+     function pp(tt) {
+       return tp(tt, kt.b.OnlyInSearch)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L189-L250` → after: `L191-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L191-L193) · [Before (L189-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L189-L250)

```diff
-     class lP {
-       constructor(PP) {
-         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(PP).then((PP => PP.ready)), SP(PP, (PP => {
-           if (this.closed) PP.close();
-           else {
-             this.opened = PP, null !== this.size && PP.resize(...this.size);
-             for (const [JP, RP] of this.cosmetics) PP.setCosmetic(JP, RP);
-             null !== this.armour && PP.setArmour(this.armour), this.still && PP.setStill(!0), this.parked && PP.setParked(!0)
-           }
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var PP, JP;
- ... (46 more removed lines; see GitHub link above)
+ 
+     function hp(tt) {
+       return tp(tt, kt.b.OnlyInCategory)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L252-L286` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L195-L197) · [Before (L252-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L252-L286)

```diff
-     const wP = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(PP) {
-         this.host = PP
-       }
-       setDefaultHost(PP) {
-         this.makeDefault = PP
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
- ... (19 more removed lines; see GitHub link above)
+ 
+     function Lp(tt) {
+       return tp(tt, kt.b.DevOnly)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L288-L303` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L199-L201) · [Before (L288-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L288-L303)

```diff
-   },
-   37184: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => AP.d,
-       i: () => AP.e
-     });
-     var AP = RP(37188);
-     class fP {
-       constructor(PP) {
-         this.load = PP, this.loaded = null, this.loading = null
-       }
-       run(PP) {
-         return null !== this.loaded ? PP(this.loaded) : (this.loading ??= this.load().then((PP => (this.loaded = PP, PP)), (PP => {
-           throw this.loading = null, PP
-         })), this.loading.then(PP))
-       }
+ 
+     function Rp(tt) {
+       return !tp(tt, kt.b.HiddenByDefault) && void 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/251.js` (Changed code · before: `L305-L319` → after: `L203-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900eR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-211f421a1a54dc688790bec4bfc4fdc50c77af69175681ff1d1fc8c3c6cf900e) · [After (L203-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/251.js#L203-L223) · [Before (L305-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/251.js#L305-L319)

```diff
-     class sP {
-       constructor() {
-         this.client = "js", this.sharesCharacter = !0, this.mobScene = new fP((() => Promise.all([RP.e(94), RP.e(127), RP.e(299), RP.e(298), RP.e(324), RP.e(325), RP.e(98), RP.e(95), RP.e(99), RP.e(322), RP.e(96), RP.e(97), RP.e(332), RP.e(326), RP.e(331), RP.e(329), RP.e(321), R … [truncated]
-       }
-       openMob(PP) {
-         return this.mobScene.run((JP => JP.openMobPreview(PP)))
-       }
-       openPet(PP) {
-         return this.mobScene.run((JP => JP.openPetPreview(PP)))
-       }
-       openMobLineup(PP) {
-         return this.mobScene.run((JP => JP.openMobLineupPreview(PP)))
-       }
-       openCharacter(PP, JP) {
-         return this.characterScene.run((RP => RP.openCharacterPreview(PP, JP)))
+ 
+     function Ap(tt, pt, ht, Lt) {
+       var Rt;
+       const At = null !== (Rt = Pt(tt)) && void 0 !== Rt ? Rt : 0;
+       return 0 !== (At & kt.b.DisabledInPublicLobbies) && pt || 0 !== (At & kt.b.DisabledInProduction) && !0 || !ht || !Lt && 0 !== (At & kt.b.DevOnly)
+     }
+     let bp = null;
+ 
+     function Up() {
+       if (null === bp) {
+         const tt = bt.split(kt.m),
+           pt = new Map,
+           ht = new kt.n(At);
+         let Lt = 0,
+           Rt = 0;
+         for (; !ht.done;) {
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (82 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L4-L71) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L4)

```diff
-   39994: (PP, JP, RP) => {
+   43776: (tt, pt, ht) => {
+     var Lt = {
+       "./breach-zero-uncaught.webp": 43782,
+       "./breach-zero.webp": 43787,
+       "./brood-father-uncaught.webp": 43796,
+       "./brood-father.webp": 43804,
+       "./carousel-uncaught.webp": 43808,
+       "./carousel.webp": 43816,
+       "./deadlock-uncaught.webp": 43825,
+       "./deadlock.webp": 43830,
+       "./doom-warlord-uncaught.webp": 43833,
+       "./doom-warlord.webp": 43838,
+       "./frost-revenant-uncaught.webp": 43844,
+       "./frost-revenant.webp": 43851,
+       "./hollow-choir-uncaught.webp": 43858,
+       "./hollow-choir.webp": 43862,
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L6` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L73) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L6)

```diff
-       GiftOpening: () => SJ
+       default: () => Th
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L9` → after: `L75-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L75-L80) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L8-L9)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
+     var Lt = ht(64);
+     var Rt = ht(22),
+       At = ht(2504),
+       bt = ht(26),
+       Ut = ht(3981),
+       Gt = ht(1330),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L11-L27` → after: `L82-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L82-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L82-L103) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L11-L27)

```diff
-       SP = RP(1442),
-       GP = RP(16),
-       lP = RP(1826),
-       wP = RP(37190),
-       IP = RP(6166),
-       gP = RP(1784),
-       jP = RP(1706),
-       vP = RP(3825),
-       yP = RP(4400),
-       zP = RP(3816),
-       pP = RP(1357),
-       xP = RP(5290),
-       LP = RP(1536);
-     const HP = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       kt = ht(1760),
+       mt = ht(1418),
+       Tt = ht(6434),
+       Ot = ht(1780),
+       rt = ht(1762),
+       ft = ht(2509),
+       Kt = ht(1646),
+       it = ht(2353),
+       qt = ht(2444),
+       ot = ht(131);
+     const It = ht(43776),
+       Qt = Object.fromEntries(It.keys().map((tt => [tt.replace(/^\.\/(.*)\.webp$/, "$1"), It(tt)]))),
+       Yt = new Set;
+ 
+     function Bt(tt, pt) {
+       const ht = pt ? tt : `${tt}-uncaught`,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L31` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L107-L109) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L31)

```diff
-         wrap: JP,
+         open: pt,
+         onDismiss: ht,
+         title: Lt,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L33-L36` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L111-L115) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L33-L36)

```diff
-         rootRef: AP,
-         bodyRef: fP,
-         lidRef: SP,
-         seamRef: GP
+         decor: At,
+         headerExtra: bt,
+         status: Ut,
+         statusRefused: Gt = !1,
+         children: kt
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L38-L86` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L117-L139) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L38-L86)

```diff
-       const lP = HP[JP];
-       return (0, LP.jsxs)("div", {
-         className: sP()("GiftBox", `GiftBoxWrap_${JP}`, RP),
-         ref: AP,
-         children: [(0, LP.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, LP.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: fP,
-           children: [(0, LP.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, LP.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [lP && (0, LP.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: lP
- ... (33 more removed lines; see GitHub link above)
+       const mt = `${Rt}Title`;
+       return (0, Dt.jsx)(Tt.b, {
+         show: pt,
+         close: ht,
+         togglePointerLock: !1,
+         className: "ContainmentBoardOverlay",
+         children: (0, Dt.jsxs)("section", {
+           className: et()("ContainmentBoardPanel", Rt),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": mt,
+           children: [At && (0, Dt.jsx)("div", {
+             className: "BoardDecor",
+             "aria-hidden": "true",
+             children: At
+           }), (0, Dt.jsxs)("header", {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L89-L90` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L142-L148) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L89-L90)

```diff
-             className: "GiftBoxSeam",
-             ref: GP
+             className: "BoardBody",
+             children: kt
+           }), void 0 !== Ut && (0, Dt.jsx)("footer", {
+             className: et()("BoardStatus", {
+               Refused: Gt
+             }),
+             children: Ut
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L92` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L150) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L92)

```diff
-         })]
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L99-L108` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L154-L160) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L99-L108)

```diff
-     function hP(PP, JP) {
-       const [RP] = JP.cosmeticPacks;
-       return void 0 !== RP ? (0, TP.f)(RP) : JP.superDays > 0 ? PP("paymentHistory:superRankDays", {
-         count: JP.superDays
-       }) : JP.hyperDays > 0 ? PP("paymentHistory:hyperRankDays", {
-         count: JP.hyperDays
-       }) : void 0 !== JP.seasonPassLevel ? PP("paymentHistory:seasonPassLevel", {
-         level: JP.seasonPassLevel
-       }) : PP("paymentHistory:premiumCurrency", {
-         count: JP.premiumCurrency
+     function lt(tt) {
+       let {
+         itemName: pt
+       } = tt;
+       return (0, Dt.jsx)(ft.e, {
+         itemName: pt,
+         amount: 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L113-L119` → after: `L165-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L165-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L165-L210) · [Before (L113-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L113-L119)

```diff
-       var JP, RP;
-       const {
-         t: AP
-       } = (0, SP.A)(), fP = (0, DP.e)(null !== (JP = PP.message) && void 0 !== JP ? JP : "");
-       return null === fP ? null : AP(fP.key, {
-         name: PP.recipientName,
-         tier: null !== (RP = PP.tierLabel) && void 0 !== RP ? RP : ""
+       let {
+         anomalyId: pt,
+         caught: ht
+       } = tt;
+       const Rt = (0, Lt.useRef)(null);
+       return (0, Ot.c)(Rt, !ht), (0, Dt.jsx)("span", {
+         ref: Rt,
+         className: et()("BoardMugshot", {
+           Uncaught: !ht
+         }),
+         children: (0, Dt.jsx)("img", {
+           src: Bt(pt, ht),
+           alt: "",
+           draggable: !1
+         })
+       })
+ ... (30 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L125-L126` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L218-L220) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L125-L126)

```diff
-         gift: JP,
-         shown: RP
+         itemName: ht,
+         amount: Lt,
+         held: Rt
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L130` → after: `L224-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L224-L240) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L130)

```diff
-       } = (0, SP.A)(), fP = aP(JP);
+       } = (0, mt.A)(), bt = (0, qt.h)("itemInfo", (tt => tt[ht])), {
+         lore: Ut,
+         droppedBy: Gt
+       } = function(tt) {
+         if ("string" !== typeof tt) return {
+           lore: tt,
+           droppedBy: null
+         };
+         const pt = dt.exec(tt);
+         return null === pt ? {
+           lore: tt,
+           droppedBy: null
+         } : {
+           lore: "" === pt[1] ? void 0 : pt[1],
+           droppedBy: pt[2]
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L132-L143` → after: `L242-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L242-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L242-L286) · [Before (L132-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L132-L143)

```diff
-         className: sP()("GiftOpeningCard", {
-           GiftOpeningCardShown: RP
-         }),
-         children: [(0, LP.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: hP(AP, JP.items)
-         }), null !== fP && (0, LP.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: fP
-         }), (0, LP.jsx)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: JP.senderName
+         className: "BoardChipTooltip",
+         children: [(0, Dt.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, Dt.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, Dt.jsx)(lt, {
+               itemName: ht
+             })
+           }), (0, Dt.jsx)(it.c, {
+             text: null !== (pt = null === bt || void 0 === bt ? void 0 : bt.displayName) && void 0 !== pt ? pt : ht,
+             className: "BoardChipTooltipName"
+           })]
+         }), (void 0 !== Ut || null !== Gt) && (0, Dt.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+           children: [void 0 !== Ut && (0, Dt.jsx)(it.c, {
+             text: Ut,
+ ... (29 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L150` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L293-L300) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L150)

```diff
-         gift: JP
+         icon: pt,
+         name: ht,
+         selected: Lt,
+         locked: Rt,
+         className: At,
+         buttonRef: bt,
+         onSelect: Ut,
+         children: Gt
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L152-L155` → after: `L302-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L302-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L302-L316) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L152-L155)

```diff
-       const RP = aP(JP);
-       return null === RP ? null : (0, LP.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${RP}"`
+       return (0, Dt.jsxs)("button", {
+         ref: bt,
+         type: "button",
+         className: et()("BoardTile", At, {
+           Selected: Lt,
+           Locked: Rt
+         }),
+         onClick: Ut,
+         children: [(0, Dt.jsx)("span", {
+           className: "BoardTileIcon",
+           children: pt
+         }), (0, Dt.jsx)("span", {
+           className: "BoardTileName",
+           children: ht
+         }), Gt]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L161-L165` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L322-L324) · [Before (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L161-L165)

```diff
-         gift: JP,
-         preview: RP,
-         analyticsValue: AP,
-         onReplay: fP,
-         onClose: sP
+         icon: pt,
+         name: ht,
+         children: Lt
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L167-L197` → after: `L326-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L326-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L326-L338) · [Before (L167-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L167-L197)

```diff
-       const {
-         t: wP
-       } = (0, SP.A)(), {
-         gameState: IP
-       } = (0, GP.q)(["gameState"]), vP = !RP && JP.items.cosmeticPacks.length > 0 && !(0, GP.i)(IP);
-       return (0, LP.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [RP && (0, LP.jsxs)(gP.c, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: fP,
-           children: [(0, LP.jsx)(jP.b, {
-             name: "rotate-right"
-           }), " ", wP("giftOpening:replay")]
-         }), vP && (0, LP.jsx)(gP.c, {
-           className: "GiftOpeningButton",
- ... (15 more removed lines; see GitHub link above)
+       return (0, Dt.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, Dt.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: pt
+         }), (0, Dt.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, Dt.jsx)("h3", {
+             children: ht
+           }), (0, Dt.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: Lt
+           })]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L223-L229` → after: `L343-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L343-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L343-L354) · [Before (L223-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L223-L229)

```diff
-     function NP(PP, JP) {
-       let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         mP.d.play(oP(PP, JP), XP[PP]).rate(Math.pow(2, 2 * RP / 12))
-       } catch (AP) {
-         console.warn("[gift-opening] a sound failed to play", AP)
-       }
+     function gt(tt) {
+       let {
+         coins: pt,
+         children: ht
+       } = tt;
+       return (0, Dt.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, Dt.jsx)(st, {
+           itemName: Ct,
+           amount: pt
+         }), ht]
+       })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L231-L288` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L356-L361) · [Before (L231-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L231-L288)

```diff
-     const cP = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class FP {
-       constructor(PP, JP) {
-         this.parts = PP, this.options = JP, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(PP) {
-         this.phase = PP, this.options.onPhase(PP)
-       }
-       at(PP, JP) {
-         this.timers.push(setTimeout(JP, PP))
-       }
-       animate(PP, JP, RP) {
-         this.animations.push(PP.animate(JP, {
-           fill: "forwards",
-           ...RP
-         }))
- ... (42 more removed lines; see GitHub link above)
+     var Ft = ht(42763);
+     const nt = "containmentCodexView";
+     class vt extends Ft.d {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = tt => {
+           this.selectedId = tt, this.emit()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L291-L383` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L364-L365) · [Before (L291-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L291-L383)

```diff
-       openQuietly() {
-         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
-           opacity: 1
-         }, {
-           opacity: 0
-         }], {
-           duration: 300
-         }), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "scale(0.95)"
-         }, {
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 300
-         }), NP("sting", this.options.tier), this.at(300, (() => {
- ... (77 more removed lines; see GitHub link above)
+       dm(tt) {
+         this.entries = tt.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L385-L386` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L367) · [Before (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L385-L386)

```diff
-       boxCentre() {
-         const PP = this.parts.box.getBoundingClientRect();
+       buildSnapshot() {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L388-L489` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L369-L371) · [Before (L388-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L388-L489)

```diff
-           x: PP.left + PP.width / 2,
-           y: PP.top + .45 * PP.height,
-           floorY: PP.bottom
-         }
-       }
-       burst(PP) {
-         const {
-           timeline: JP,
-           tier: RP,
-           fx: AP
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const fP = JP => Math.max(0, JP - PP),
-           sP = {
-             duration: 620,
- ... (86 more removed lines; see GitHub link above)
+           open: this.open,
+           entries: this.entries,
+           selectedId: this.selectedId
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L559-L570` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L376-L378) · [Before (L559-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L559-L570)

```diff
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
-         kickPx: 0,
-         rain: !1
+         codexAnyDifficulty: `${Mt}:codexNeedsAny`,
+         codexNormalOnly: `${Mt}:codexNeedsNormal`,
+         codexHardOnly: `${Mt}:codexNeedsHard`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L572-L583` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L380-L383) · [Before (L572-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L572-L583)

```diff
-       2: {
-         arriveMs: 450,
-         wobbles: [4, 7, 11],
-         chargeMs: 720,
-         hitStopMs: 100,
-         revealAt: 950,
-         cardAt: 1300,
-         buttonsAt: 3e3,
-         burstParticles: 90,
-         flashAlpha: .35,
-         kickPx: 0,
-         rain: !1
+       yt = {
+         codexContained: "Contained",
+         codexEncountered: "Sighted",
+         codexUnidentified: "Unknown"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L585-L598` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L385-L390) · [Before (L585-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L585-L598)

```diff
-       3: {
-         arriveMs: 450,
-         wobbles: [4, 8, 13],
-         chargeMs: 780,
-         hitStopMs: 140,
-         revealAt: 1050,
-         cardAt: 1450,
-         buttonsAt: 3400,
-         burstParticles: 140,
-         flashAlpha: .4,
-         kickPx: 4,
-         rain: !0
-       }
-     };
+       Nt = {
+         codexContained: `${Mt}:codexContainedBadge`,
+         codexEncountered: `${Mt}:codexEncounteredBadge`,
+         codexUnidentified: `${Mt}:codexUnidentifiedBadge`
+       },
+       wt = ["94%", "81%", "88%", "46%", "72%"];
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L601-L605` → after: `L393-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L393-L402) · [Before (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L601-L605)

```diff
-       const JP = eP[PP];
-       return {
-         ...JP,
-         burstAt: JP.chargeMs + JP.hitStopMs
-       }
+       let {
+         entry: pt
+       } = tt;
+       const {
+         t: ht
+       } = (0, mt.A)();
+       return (0, Dt.jsx)("span", {
+         className: et()("BoardBadge", yt[pt.codexEntryState]),
+         children: ht(Nt[pt.codexEntryState])
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L613-L620` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L405-L409) · [Before (L613-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L613-L620)

```diff
-     function BP(PP, JP, RP) {
-       const AP = document.createElement("canvas"),
-         fP = Math.ceil(PP * JP);
-       AP.width = fP, AP.height = fP;
-       const sP = AP.getContext("2d");
-       return sP && RP(sP, fP), {
-         image: AP
-       }
+     function Ht(tt) {
+       const {
+         t: pt
+       } = (0, mt.A)();
+       return "codexUnidentified" === tt.codexEntryState ? pt(`${Mt}:codexUnidentifiedName`) : tt.codexEntryName
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L623-L626` → after: `L412-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L412-L429) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L623-L626)

```diff
-     function QP(PP, JP) {
-       return BP(16, JP, ((JP, RP) => {
-         JP.fillStyle = PP, JP.fillRect(.3 * RP, 0, .4 * RP, RP)
-       }))
+     function Vt(tt) {
+       let {
+         entry: pt
+       } = tt;
+       return "codexUnidentified" === pt.codexEntryState ? (0, Dt.jsx)(lt, {
+         itemName: "Book"
+       }) : (0, Dt.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, Dt.jsx)(Xt, {
+           anomalyId: pt.codexEntryId,
+           caught: "codexContained" === pt.codexEntryState
+         }), (0, Dt.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L629-L632` → after: `L432-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L432-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L432-L458) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L629-L632)

```diff
-     function CP(PP, JP, RP) {
-       return BP(14, RP, ((RP, AP) => {
-         RP.fillStyle = JP, RP.fillRect(0, 0, AP, AP), RP.fillStyle = PP, RP.fillRect(0, 0, AP, .35 * AP)
-       }))
+     function ct(tt) {
+       let {
+         entry: pt,
+         selected: ht,
+         onSelect: Lt
+       } = tt;
+       const Rt = "codexUnidentified" === pt.codexEntryState;
+       return (0, Dt.jsxs)(ut, {
+         icon: (0, Dt.jsx)(Vt, {
+           entry: pt
+         }),
+         name: Ht(pt),
+         selected: ht,
+         locked: Rt,
+         className: et()("CodexFolder", yt[pt.codexEntryState]),
+         onSelect: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L635-L645` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L461-L480) · [Before (L635-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L635-L645)

```diff
-     function MP(PP, JP) {
-       return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, JP, ((JP, RP) => {
-         const AP = RP / 2;
-         JP.fillStyle = PP, JP.beginPath();
-         for (let PP = 0; PP < 10; PP++) {
-           const RP = PP % 2 === 0 ? AP : .45 * AP,
-             fP = -Math.PI / 2 + PP * Math.PI / 5;
-           JP.lineTo(AP + Math.cos(fP) * RP, AP + Math.sin(fP) * RP)
-         }
-         JP.closePath(), JP.fill()
-       }))
+     function zt(tt) {
+       let {
+         count: pt
+       } = tt;
+       const ht = [];
+       for (let Lt = Math.min(pt, 25); Lt > 0; Lt -= 5) ht.push(Math.min(Lt, 5));
+       return (0, Dt.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: ht.map(((tt, pt) => (0, Dt.jsx)("span", {
+           className: et()("CodexTallyGroup", {
+             Gate: 5 === tt
+           }),
+           children: Array.from({
+             length: Math.min(tt, 4)
+           }, ((tt, pt) => (0, Dt.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L648-L652` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L483-L504) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L648-L652)

```diff
-     function UP(PP, JP) {
-       return BP(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, JP, ((JP, RP) => {
-         const AP = JP.createRadialGradient(RP / 2, RP / 2, 0, RP / 2, RP / 2, RP / 2);
-         AP.addColorStop(0, "rgba(255,255,255,1)"), AP.addColorStop(.25, PP), AP.addColorStop(1, "rgba(0,0,0,0)"), JP.fillStyle = AP, JP.fillRect(0, 0, RP, RP)
-       }))
+     function Et(tt) {
+       let {
+         contained: pt,
+         total: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)();
+       return (0, Dt.jsxs)("div", {
+         className: "CodexProgress",
+         children: [Lt(`${Mt}:codexProgress`, {
+           contained: String(pt),
+           total: String(ht)
+         }), (0, Dt.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, Dt.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L700-L701` → after: `L508-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L508-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L508-L573) · [Before (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L700-L701)

```diff
-       let [JP, RP] = PP;
-       return JP + Math.random() * (RP - JP)
+       let {
+         entry: pt,
+         fileNumber: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = "codexContained" === pt.codexEntryState;
+       return (0, Dt.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, Dt.jsxs)("article", {
+           className: et()("CodexDossier", yt[pt.codexEntryState]),
+           children: [(0, Dt.jsx)("span", {
+             className: "CodexFileNumber",
+             children: Lt(`${Mt}:codexFileNumber`, {
+               number: String(ht).padStart(3, "0")
+             })
+ ... (50 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L705` → after: `L577-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L577-L608) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L705)

```diff
-       return PP[Math.floor(Math.random() * PP.length)]
+       let {
+         controller: pt
+       } = tt;
+       const ht = (0, kt.i)(nt, pt.getSnapshot()),
+         {
+           t: Lt
+         } = (0, mt.A)();
+       if (0 === ht.entries.length) return null;
+       const Rt = ht.entries.find((tt => tt.codexEntryId === ht.selectedId)),
+         At = ht.entries.filter((tt => "codexContained" === tt.codexEntryState)).length,
+         bt = ht.entries.map((tt => tt.codexEntryId)).sort().indexOf(Rt.codexEntryId) + 1;
+       return (0, Dt.jsxs)(jt, {
+         open: ht.open,
+         onDismiss: pt.dismiss,
+         title: Lt(`${Mt}:codexTitle`),
+         className: "ContainmentCodexPanel",
+ ... (16 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L707-L719` → after: `L610-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L610-L624) · [Before (L707-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L707-L719)

```diff
-     class uP {
-       constructor(PP, JP) {
-         var RP, AP, fP;
-         this.canvas = PP, this.options = JP, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const JP = Math.min(PP - this.lastAt, 50);
-           this.lastAt = PP, this.spawnLingering(JP), this.step(JP), this.draw();
-           const RP = PP < this.embersUntil || PP < this.rainUntil;
-           this.frame = this.particles.length > 0 || RP ? requestAnimationFrame(this.cg) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = PP.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, JP.phone ? 1.5 : 2), this.sprites = (RP = JP.wrap, AP = KP[JP.tier], fP = this.scale, {
-           burst: tP[RP](fP),
-           spark: UP(AP, fP),
-           rain: [MP("#ffc83d", fP, 16), QP("#ffc83d", fP), QP("#fff1b8", fP)]
-         }), this.resize()
+     var tp = ht(432),
+       pp = ht(37479);
+     class hp extends Ft.d {
+       constructor(tt, pt, ht, Lt, Rt, At) {
+         super(tt, pt, ht), this.requests = Lt, this.toRequest = Rt, this.predict = At, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = tt => {
+           this.selectedId = tt, this.emit()
+         }, this.act = (tt, pt) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(tt, pt), this.rollBack)) return;
+           const ht = this.predict(this.board, tt, pt);
+           null !== ht && (this.board = ht.board, this.notice = ht.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = Lt.subscribe((() => {
+           this.emit()
+         }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L721-L726` → after: `L626-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L626-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L626-L633) · [Before (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L721-L726)

```diff
-       resize() {
-         const {
-           clientWidth: PP,
-           clientHeight: JP
-         } = this.canvas;
-         this.canvas.width = Math.round(PP * this.scale), this.canvas.height = Math.round(JP * this.scale)
+       dm(tt) {
+         const pt = this.messageOpens(tt);
+         if (pt && this.open) return this.board === this.confirmed && (this.board = tt), this.confirmed = tt, void this.emit();
+         this.board = tt, this.confirmed = tt;
+         const ht = this.requests.settle();
+         if (pt) return this.notice = null, this.selectedId = this.openingSelection(tt), void this.show();
+         const Lt = this.messageNotice(tt);
+         (null !== Lt || ht) && (this.notice = Lt), this.emit()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L728-L729` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L635-L636) · [Before (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L728-L729)

```diff
-       count(PP) {
-         return Math.round(this.options.phone ? PP / 2 : PP)
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L731-L750` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L638-L639) · [Before (L731-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L731-L750)

```diff
-       add(PP) {
-         this.particles.push({
-           motion: "fall",
-           vx: 0,
-           vy: 0,
-           gravity: 0,
-           drag: 0,
-           rotation: Math.random() * Math.PI * 2,
-           spin: 0,
-           flutterSpeed: 0,
-           fromX: PP.x,
-           fromY: PP.y,
-           toX: PP.x,
-           toY: PP.y,
-           floorY: 1 / 0,
-           additive: !1,
- ... (4 more removed lines; see GitHub link above)
+       onClosed() {
+         this.notice = null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L752-L767` → after: `L641-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L641-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L641-L664) · [Before (L752-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L752-L767)

```diff
-       charge(PP, JP, RP) {
-         for (let AP = 0; AP < this.count(18 + 8 * this.options.tier); AP++) {
-           const AP = Math.random() * Math.PI * 2,
-             fP = VP([120, 240]);
-           this.add({
-             sprite: this.sprites.spark,
-             motion: "converge",
-             x: PP,
-             y: JP,
-             fromX: PP + Math.cos(AP) * fP,
-             fromY: JP + Math.sin(AP) * fP,
-             size: VP([.5, 1]),
-             lifeMs: RP * VP([.55, 1]),
-             additive: !0
-           })
-         }
+     }
+ 
+     function Lp(tt, pt) {
+       return tt.loadoutCoins >= pt.loadoutCostCoins && pt.loadoutCostParts.every((pt => function(tt, pt) {
+         return Rp(tt, pt).loadoutHeldPartAmount
+       }(tt, pt.loadoutPartCurrency) >= pt.loadoutPartAmount))
+     }
+ 
+     function Rp(tt, pt) {
+       return tt.loadoutHeldParts.find((tt => tt.loadoutHeldPartCurrency === pt))
+     }
+ 
+     function Ap(tt, pt) {
+       return tt.loadoutSlots.find((tt => tt.loadoutSlotKind === pt))
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L769-L787` → after: `L666-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L666-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L666-L682) · [Before (L769-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L769-L787)

```diff
-       burst(PP, JP, RP, AP) {
-         const fP = bP[this.options.wrap];
-         for (let sP = 0; sP < this.count(RP); sP++) {
-           const RP = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
-             sP = VP(fP.speed);
-           this.add({
-             sprite: EP(this.sprites.burst),
-             x: PP + 30 * (Math.random() - .5),
-             y: JP,
-             vx: Math.cos(RP) * sP,
-             vy: Math.sin(RP) * sP,
-             gravity: fP.gravity,
-             drag: fP.drag,
-             spin: 14 * (Math.random() - .5),
-             flutterSpeed: fP.flutter ? VP([8, 16]) : 0,
-             size: VP([.7, 1.15]),
- ... (3 more removed lines; see GitHub link above)
+       const Lt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === ht));
+       return Lt ? function(tt, pt, ht) {
+         const Lt = pt.loadoutPerkOwned,
+           Rt = pt.loadoutPerkEquipped,
+           At = pt.loadoutPerkName,
+           bt = bp(tt);
+         if ("loadoutUnlock" === ht) {
+           if (Lt || !Lp(tt, pt.loadoutPerkCost)) return null;
+           const ht = {
+             ...pt,
+             loadoutPerkOwned: !0,
+             loadoutPerkEquipped: !bt
+           };
+           return {
+             board: mp(Tp(tt, pt.loadoutPerkCost), ht),
+             notice: Op(bt ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", At)
+ ... (1 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L789-L803` → after: `L684-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L684-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L684-L690) · [Before (L789-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L789-L803)

```diff
-         for (let sP = 0; sP < this.count(16 + 8 * this.options.tier); sP++) {
-           const RP = Math.random() * Math.PI * 2,
-             AP = VP([300, 900]);
-           this.add({
-             sprite: this.sprites.spark,
-             x: PP,
-             y: JP,
-             vx: Math.cos(RP) * AP,
-             vy: Math.sin(RP) * AP,
-             gravity: 200,
-             drag: .05,
-             size: VP([.4, .9]),
-             lifeMs: VP([350, 700]),
-             additive: !0
-           })
+         if ("loadoutUpgrade" === ht || !Lt || "loadoutEquip" === ht === Rt || !Rt && bt) return null;
+         return {
+           board: mp(tt, {
+             ...pt,
+             loadoutPerkEquipped: !Rt
+           }),
+           notice: Op(Rt ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", At)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L806-L808` → after: `L715-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L715-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L715-L730) · [Before (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L806-L808)

```diff
-       linger(PP, JP, RP) {
-         const AP = performance.now();
-         this.embersX = PP, this.embersUntil = AP + JP, this.rainUntil = RP ? AP + Math.min(JP, 1800) : 0, this.wake()
+     }
+ 
+     function ep(tt, pt, ht, Lt) {
+       const Rt = ht.loadoutOptionOwnedTier > 0,
+         At = ht.loadoutOptionName;
+       if ("loadoutEquip" === Lt && Rt) return {
+         board: kp(tt, pt, ht.loadoutOptionId, null),
+         notice: Op("loadoutNoticeEquipped", At)
+       };
+       const bt = ht.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== Lt || Rt || !Lp(tt, bt) ? null : {
+         board: kp(Tp(tt, bt), pt, ht.loadoutOptionId, {
+           ...ht,
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: Op("loadoutNoticeUnlocked", At)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L810-L842` → after: `L732-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L732-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L732-L742) · [Before (L810-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L810-L842)

```diff
-       spawnLingering(PP) {
-         const {
-           clientWidth: JP,
-           clientHeight: RP
-         } = this.canvas, AP = performance.now(), fP = (AP < this.embersUntil ? this.count(14) : 0) + (AP < this.rainUntil ? this.count(50) : 0);
-         for (this.spawnCarry += fP * PP / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, AP < this.rainUntil && Math.random() < .75 ? this.add({
-           sprite: EP(this.sprites.rain),
-           x: Math.random() * JP,
-           y: -20,
-           vx: 60 * (Math.random() - .5),
-           vy: VP([160, 320]),
-           gravity: 500,
-           drag: .2,
-           spin: 8 * (Math.random() - .5),
-           flutterSpeed: VP([6, 12]),
-           size: VP([.6, 1]),
- ... (17 more removed lines; see GitHub link above)
+     }
+ 
+     function kp(tt, pt, ht, Lt) {
+       const Rt = {
+         ...pt,
+         loadoutSlotEquippedId: ht,
+         loadoutSlotOptions: pt.loadoutSlotOptions.map((tt => null !== Lt && tt.loadoutOptionId === Lt.loadoutOptionId ? Lt : tt))
+       };
+       return {
+         ...tt,
+         loadoutSlots: tt.loadoutSlots.map((tt => tt === pt ? Rt : tt))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L844-L845` → after: `L744-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L744-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L744-L749) · [Before (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L844-L845)

```diff
-       stop() {
-         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+     }
+ 
+     function mp(tt, pt) {
+       return {
+         ...tt,
+         loadoutPerks: tt.loadoutPerks.map((tt => tt.loadoutPerkId === pt.loadoutPerkId ? pt : tt))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L847-L848` → after: `L751-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L751-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L751-L763) · [Before (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L847-L848)

```diff
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.cg), this.canvas.style.visibility = "visible")
+     }
+ 
+     function Tp(tt, pt) {
+       return {
+         ...tt,
+         loadoutCoins: tt.loadoutCoins - pt.loadoutCostCoins,
+         loadoutHeldParts: tt.loadoutHeldParts.map((tt => {
+           const ht = pt.loadoutCostParts.find((pt => pt.loadoutPartCurrency === tt.loadoutHeldPartCurrency));
+           return ht ? {
+             ...tt,
+             loadoutHeldPartAmount: tt.loadoutHeldPartAmount - ht.loadoutPartAmount
+           } : tt
+         }))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L850-L864` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L765-L772) · [Before (L850-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L850-L864)

```diff
-       step(PP) {
-         const JP = PP / 1e3;
-         let RP = 0;
-         for (const AP of this.particles)
-           if (AP.ageMs += PP, !(AP.ageMs >= AP.lifeMs)) {
-             if ("converge" === AP.motion) {
-               const PP = AP.ageMs / AP.lifeMs,
-                 JP = PP * PP * PP;
-               AP.x = AP.fromX + (AP.toX - AP.fromX) * JP, AP.y = AP.fromY + (AP.toY - AP.fromY) * JP
-             } else {
-               const PP = Math.pow(1 - AP.drag, JP);
-               AP.vx *= PP, AP.vy = AP.vy * PP + AP.gravity * JP, AP.x += AP.vx * JP, AP.y += AP.vy * JP, AP.y > AP.floorY && AP.vy > 0 && (AP.y = AP.floorY, AP.vy *= -.35, AP.vx *= .6, AP.floorY = 1 / 0)
-             }
-             AP.rotation += AP.spin * JP, AP.flutter += AP.flutterSpeed * JP, this.particles[RP++] = AP
-           } this.particles.length = RP
+     }
+ 
+     function Op(tt, pt) {
+       return {
+         loadoutNoticeKey: tt,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: pt,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L866-L881` → after: `L774-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L774-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L774-L782) · [Before (L866-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L866-L881)

```diff
-       draw() {
-         const PP = this.context;
-         if (PP) {
-           PP.setTransform(1, 0, 0, 1, 0, 0), PP.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const JP of this.particles) {
-             const RP = JP.ageMs / JP.lifeMs,
-               AP = "converge" === JP.motion ? .35 + .65 * RP : Math.min(1, 4 * (1 - RP)),
-               fP = JP.size,
-               sP = Math.cos(JP.rotation) * fP,
-               SP = Math.sin(JP.rotation) * fP,
-               GP = 0 === JP.flutterSpeed ? 1 : Math.cos(JP.flutter);
-             PP.globalAlpha = AP, PP.globalCompositeOperation = JP.additive ? "lighter" : "source-over", PP.setTransform(sP * GP, SP * GP, -SP, sP, JP.x * this.scale, JP.y * this.scale);
-             const {
-               image: lP
-             } = JP.sprite;
-             PP.drawImage(lP, -lP.width / 2, -lP.height / 2)
+     }
+     const rp = "containmentLoadoutView";
+     class fp extends hp {
+       constructor(tt, pt, ht, Lt) {
+         super(tt, pt, ht, Lt, ((tt, pt) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: tt,
+             loadoutOptionId: pt
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L883` → after: `L784-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L784-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L784-L804) · [Before (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L883)

```diff
-           PP.globalAlpha = 1, PP.globalCompositeOperation = "source-over"
+         })), Up), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = tt => {
+           this.slot = tt, this.selectedId = Kp(this.board, tt), this.emit()
+         }
+       }
+       messageOpens(tt) {
+         return tt.loadoutMessageOpens
+       }
+       messageNotice(tt) {
+         return tt.loadoutNotice
+       }
+       openingSelection(tt) {
+         return Kp(tt, this.slot)
+       }
+       buildSnapshot() {
+         return {
+           open: this.open,
+ ... (5 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L887-L892` → after: `L808-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L808-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L808-L935) · [Before (L887-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L887-L892)

```diff
-     var PJ = RP(3787),
-       JJ = RP(1909),
-       RJ = RP(1918),
-       AJ = RP(2942);
-     var fJ = RP(4500);
-     const sJ = 5e3;
+ 
+     function Kp(tt, pt) {
+       if ("loadoutPerks" === pt) {
+         var ht;
+         const pt = tt.loadoutPerks;
+         return (null !== (ht = pt.find((tt => tt.loadoutPerkEquipped))) && void 0 !== ht ? ht : pt[0]).loadoutPerkId
+       }
+       return Ap(tt, pt).loadoutSlotEquippedId
+     }
+     const ip = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var qp = ht(41020),
+       op = ht(1490);
+     const Ip = {
+         loadoutPrimary: `${Mt}:loadoutSlotPrimary`,
+         loadoutSecondary: `${Mt}:loadoutSlotSecondary`,
+         loadoutOffensive: `${Mt}:loadoutSlotOffensive`,
+ ... (112 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L896` → after: `L939-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L939-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L939-L942) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L896)

```diff
-         request: JP
+         target: pt,
+         placement: ht,
+         onDismiss: Rt,
+         children: At
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L900-L911` → after: `L946-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L946-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L946-L1012) · [Before (L900-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L900-L911)

```diff
-       } = (0, SP.A)(), {
-         userContext: fP
-       } = (0, pP.e)(), {
-         gift: HP,
-         preview: DP
-       } = JP, {
-         isTouchScreen: TP
-       } = (0, GP.q)(["isTouchScreen"]), hP = function(PP) {
-         var JP;
-         const RP = kP.j.find((JP => JP.id === PP));
-         return null !== (JP = null === RP || void 0 === RP ? void 0 : RP.id) && void 0 !== JP ? JP : "classic"
-       }(HP.wrap), aP = (OP = HP.gems) >= qP[3] ? 3 : OP >= qP[2] ? 2 : 1;
+       } = (0, mt.A)(), Ut = (0, Lt.useRef)(pt);
+       return Ut.current = pt, (0, op.q)("popup", Ut, Rt), (0, Dt.jsxs)(qp.f, {
+         target: pt,
+         placement: ht,
+         className: "LoadoutWalkthroughStep",
+         spotlightMargin: 10,
+         children: [(0, Dt.jsxs)("div", {
+           className: "LoadoutWalkthroughHeader",
+           children: [(0, Dt.jsx)("img", {
+             className: "LoadoutWalkthroughPortrait",
+             src: ip,
+             alt: "",
+             draggable: !1
+           }), (0, Dt.jsx)("span", {
+             className: "LoadoutWalkthroughSpeaker",
+             children: bt(`${Mt}:operatorName`)
+ ... (51 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L913-L1023` → after: `L1014-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1014-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1014-L1022) · [Before (L913-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L913-L1023)

```diff
-       const rP = `${hP}:t${aP}`,
-         [XP] = (0, AP.useState)((() => function(PP, JP) {
-           const [RP] = PP.cosmeticPacks;
-           let AP = null;
-           if ((0, PJ.h)(PP) ? AP = "rank" : void 0 === RP && PP.premiumCurrency > 0 && (AP = "gems"), void 0 === RP) return {
-             cosmetics: JP,
-             badge: AP
-           };
-           const fP = (0, JJ.i)(RP),
-             sP = void 0 === fP ? void 0 : RJ.c[fP];
-           if (void 0 !== sP) return {
-             cosmetics: sP.cosmetics,
-             badge: AP
-           };
-           const SP = {
-               ...JP
- ... (95 more removed lines; see GitHub link above)
+       let {
+         option: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = ht.loadoutOptionTiers, At = null === (pt = Rt[0]) || void 0 === pt ? void 0 : pt.loadoutTierStats.map((tt => tt.loadoutStatKind));
+       if (!At || 0 === At.length) return null;
+       const bt = ht.loadoutOptionOwnedTier,
+         Ut = (tt, pt) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1025-L1034` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1024) · [Before (L1025-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1025-L1034)

```diff
-           DP || (0, lP.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${rP}:${NP}`
-           }), null === (PP = EP.current) || void 0 === PP || PP.skip()
-         },
-         wJ = QP || MP || tP,
-         IJ = "arrive" === NP || "wait" === NP || "charge" === NP,
-         gJ = "charge" === NP || "reveal" === NP || "card" === NP || "wait" === NP && wJ,
-         jJ = {
-           "--gift-tier": KP[aP]
+           return null === (ht = Rt[tt]) || void 0 === ht ? void 0 : ht.loadoutTierStats.find((tt => tt.loadoutStatKind === pt))
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1036-L1093` → after: `L1026-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1026-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1026-L1033) · [Before (L1036-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1036-L1093)

```diff
-       return (0, LP.jsx)(IP.e, {
-         className: "GiftOpeningScreen",
-         close: "done" === NP ? GJ : gJ ? lJ : () => {},
-         togglePointerLock: !0,
-         forcePointerUnlock: !0,
-         globallyUniqueKey: "giftOpening",
-         closeOnPressBackground: !1,
-         children: (0, LP.jsxs)("div", {
-           className: sP()("GiftOpening", `GiftOpeningTier${aP}`, `GiftOpeningPhase_${NP}`, {
-             GiftOpeningDrawn: QP
-           }),
-           style: jJ,
-           ref: SJ.shake,
-           children: [(0, LP.jsx)("div", {
-             className: "GiftOpeningBackdrop"
-           }), (0, LP.jsx)("div", {
- ... (42 more removed lines; see GitHub link above)
+       return (0, Dt.jsxs)("table", {
+         className: "LoadoutTierTable",
+         children: [(0, Dt.jsx)("thead", {
+           children: (0, Dt.jsxs)("tr", {
+             children: [(0, Dt.jsx)("th", {}), Rt.map(((tt, pt) => (0, Dt.jsx)("th", {
+               className: et()({
+                 Current: pt + 1 === bt,
+                 Next: pt === bt
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1095-L1114` → after: `L1035-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1035-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1035-L1114) · [Before (L1095-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1095-L1114)

```diff
-               rootRef: SJ.box,
-               bodyRef: SJ.body,
-               lidRef: SJ.lid,
-               seamRef: SJ.seam
-             }), (0, LP.jsx)("div", {
-               className: "GiftOpeningRing",
-               ref: SJ.ring
-             })]
-           }), (0, LP.jsx)("canvas", {
-             className: "GiftOpeningFx",
-             ref: SJ.canvas
-           }), (0, LP.jsx)("div", {
-             className: "GiftOpeningFlash",
-             ref: SJ.flash
-           }), IJ && (0, LP.jsxs)("div", {
-             className: "GiftOpeningTitle",
- ... (4 more removed lines; see GitHub link above)
+               children: Lt(`${Mt}:loadoutTier`, {
+                 tier: (0, tp.P)(pt + 1)
+               })
+             }, pt)))]
+           })
+         }), (0, Dt.jsx)("tbody", {
+           children: At.map((tt => {
+             const pt = sp[tt];
+             return (0, Dt.jsxs)("tr", {
+               children: [(0, Dt.jsxs)("th", {
+                 scope: "row",
+                 children: [Lt(`${Mt}:${tt}`), pt && (0, Dt.jsx)("span", {
+                   className: "LoadoutStatUnit",
+                   children: Lt(pt)
+                 })]
+               }), Rt.map(((pt, ht) => {
+ ... (64 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1119-L1129` → after: `L1117-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1117-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1117-L1121) · [Before (L1119-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1119-L1129)

```diff
-           }), "wait" === NP && wJ && (0, LP.jsx)("div", {
-             className: "GiftOpeningHint SmallTextBold",
-             children: RP("giftOpening:tapToOpen")
-           }), (0, LP.jsx)(YP, {
-             gift: HP,
-             shown: "card" === NP || "done" === NP
-           }), "done" !== NP && (0, LP.jsx)("button", {
-             type: "button",
-             className: "GiftOpeningTap",
-             "data-pad-default-focus": !0,
-             "aria-label": RP("giftOpening:tapToOpen"),
+           }), null === kt && Gt > 1 && (0, Dt.jsx)("span", {
+             className: "BoardHint",
+             children: At(`${Mt}:loadoutMaxed`)
+           }), Ut > 0 && !et && (0, Dt.jsx)(rt.e, {
+             disabled: pt.pending,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1131-L1138` → after: `L1123-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1123-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1123-L1163) · [Before (L1131-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1131-L1138)

```diff
-               var PP;
-               ("wait" !== NP || wJ) && (null === (PP = EP.current) || void 0 === PP || PP.tap())
-             }
-           }), gJ && (0, LP.jsxs)(gP.f, {
-             className: "GiftOpeningSkip",
-             onClick: lJ,
-             children: [RP("giftOpening:skip"), " ", (0, LP.jsx)(jP.b, {
-               name: "arrow-right"
+               ht.act("loadoutEquip", Ot)
+             },
+             children: At(`${Mt}:loadoutEquip`)
+           })]
+         })]
+       })
+     }
+ 
+     function gp(tt) {
+       let {
+         view: pt,
+         controller: ht,
+         perk: Lt
+       } = tt;
+       const {
+         t: Rt
+ ... (25 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1140-L1145` → after: `L1165-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1165-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1165-L1168) · [Before (L1140-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1140-L1145)

```diff
-           }), "done" === NP && (0, LP.jsx)(WP, {
-             gift: HP,
-             preview: DP,
-             analyticsValue: rP,
-             onReplay: () => {
-               BP(eP + 1)
+           }), Lt.loadoutPerkOwned && !Lt.loadoutPerkEquipped && (0, Dt.jsx)(rt.e, {
+             disabled: bt || pt.pending,
+             onClick: () => {
+               ht.act("loadoutEquip", Ut)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1147` → after: `L1170-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1170-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1170-L1179) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1147)

```diff
-             onClose: GJ
+             children: Rt(`${Mt}:loadoutEquip`)
+           }), Lt.loadoutPerkOwned && !Lt.loadoutPerkEquipped && bt && (0, Dt.jsx)("span", {
+             className: "BoardHint",
+             children: Rt(`${Mt}:loadoutSocketsFullHint`)
+           }), Lt.loadoutPerkEquipped && (0, Dt.jsx)(rt.S, {
+             disabled: pt.pending,
+             onClick: () => {
+               ht.act("loadoutUnequip", Ut)
+             },
+             children: Rt(`${Mt}:loadoutUnequip`)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1149` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1181) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1149)

```diff
-         })
+         })]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1152-L1174` → after: `L1184-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1184-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1184-L1228) · [Before (L1152-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1152-L1174)

```diff
-   },
-   37190: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => sP
-     });
-     const AP = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       fP = {
-         ...AP,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Fp(tt) {
+       let {
+         icon: pt,
+         name: ht,
+         status: Lt,
+         locked: Rt,
+         equipped: At
+       } = tt;
+       const {
+         t: bt
+       } = (0, mt.A)();
+       return (0, Dt.jsxs)(Pt, {
+         icon: (0, Dt.jsx)(lt, {
+           itemName: pt
+         }),
+ ... (29 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1176-L1185` → after: `L1230-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1230-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1230-L1241) · [Before (L1176-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1176-L1185)

```diff
-   },
-   40022: (PP, JP, RP) => {
-     RP.d(JP, {
-       b: () => sP,
-       d: () => wP,
-       e: () => SP,
-       i: () => GP
-     });
-     var AP = RP(766),
-       fP = RP(3016);
+       const Rt = Ap(Lt, pt.slot),
+         At = Rt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === pt.selectedId));
+       return (0, Dt.jsx)("section", {
+         className: "BoardDetail",
+         children: At && (0, Dt.jsx)(Pp, {
+           view: pt,
+           controller: ht,
+           slot: Rt,
+           option: At
+         })
+       })
+     }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1188` → after: `L1244-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1244-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1244-L1291) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1188)

```diff
-       return PP === (0, fP.h)().uC ? (0, fP.h)().gM : PP
+       let {
+         view: pt,
+         controller: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = pt.loadout, At = Bp();
+       return (0, Dt.jsxs)("nav", {
+         className: "LoadoutKit",
+         "aria-label": Lt(`${Mt}:loadoutKit`),
+         children: [Rt.loadoutSlots.map((tt => {
+           const Rt = tt.loadoutSlotOptions.find((pt => pt.loadoutOptionId === tt.loadoutSlotEquippedId));
+           return (0, Dt.jsxs)("button", {
+             ref: At("section", tt.loadoutSlotKind),
+             type: "button",
+             className: et()("LoadoutKitSlot", {
+ ... (32 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1191-L1193` → after: `L1294-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1294-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1294-L1346) · [Before (L1191-L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1191-L1193)

```diff
-     function SP(PP, JP) {
-       const RP = sP(JP);
-       return String(RP) === String(PP.gM) ? PP.gM : RP
+     function Zp(tt) {
+       let {
+         view: pt,
+         controller: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, mt.A)(), Rt = pt.loadout, At = Rt.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)), bt = Bp();
+       return (0, Dt.jsxs)("button", {
+         ref: bt("section", "loadoutPerks"),
+         type: "button",
+         className: et()("LoadoutKitSlot", "LoadoutPerks", {
+           Selected: "loadoutPerks" === pt.slot
+         }),
+         onClick: () => {
+           ht.selectSlot("loadoutPerks")
+ ... (37 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1197` → after: `L1350-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1350-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1350-L1383) · [Before (L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1197)

```diff
-       return !(0, AP.J)(PP) && sP(PP) === (0, fP.h)().gM
+       let {
+         icon: pt,
+         name: ht,
+         selected: Lt,
+         equipped: Rt,
+         locked: At,
+         ownedTier: bt,
+         tiers: Ut,
+         buttonRef: Gt,
+         onSelect: et
+       } = tt;
+       const {
+         t: kt
+       } = (0, mt.A)();
+       return (0, Dt.jsxs)(ut, {
+         icon: (0, Dt.jsx)(lt, {
+ ... (18 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1201-L1202` → after: `L1386-L1425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1386-L1425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1386-L1425) · [Before (L1201-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1201-L1202)

```diff
-     function wP() {
-       return (0, fP.h)().physics[lP][1]
+     function Np(tt) {
+       let {
+         view: pt,
+         controller: ht
+       } = tt;
+       const Lt = pt.loadout,
+         Rt = Bp();
+       if ("loadoutPerks" === pt.slot) return (0, Dt.jsx)("div", {
+         className: "BoardTiles",
+         children: Lt.loadoutPerks.map((tt => (0, Dt.jsx)(yp, {
+           icon: tt.loadoutPerkIcon,
+           name: tt.loadoutPerkName,
+           selected: pt.selectedId === tt.loadoutPerkId,
+           equipped: tt.loadoutPerkEquipped,
+           locked: !tt.loadoutPerkOwned,
+           ownedTier: 0,
+ ... (24 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1204-L1251` → after: `L1427-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1427-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1427-L1512) · [Before (L1204-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1204-L1251)

```diff
-   },
-   4e4: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => YP
-     });
-     var AP = RP(40004),
-       fP = RP(898),
-       sP = RP(6921),
-       SP = RP(40009),
-       GP = RP(40015),
-       lP = RP(40080),
-       wP = RP(40022),
-       IP = RP(467),
-       gP = RP.n(IP),
-       jP = RP(3016),
-       vP = RP(40074),
- ... (32 more removed lines; see GitHub link above)
+ 
+     function wp(tt) {
+       let {
+         loadout: pt
+       } = tt;
+       return (0, Dt.jsx)(gt, {
+         coins: pt.loadoutCoins,
+         children: pt.loadoutHeldParts.filter((tt => tt.loadoutHeldPartAmount > 0)).map((tt => (0, Dt.jsx)(st, {
+           itemName: tt.loadoutHeldPartItem,
+           amount: tt.loadoutHeldPartAmount
+         }, tt.loadoutHeldPartCurrency)))
+       })
+     }
+ 
+     function xp(tt) {
+       let {
+ ... (70 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1253-L1314` → after: `L1514-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1514-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1514-L1523) · [Before (L1253-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1253-L1314)

```diff
-       play() {
-         let PP = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const JP = this._howl.play(SP.c);
-         PP && this._howl.loop(!0, JP);
-         let RP = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), JP);
-         const AP = {
-           stop: () => {
-             var PP;
-             return null === (PP = this.liveHowl()) || void 0 === PP || PP.stop(JP), AP
-           },
-           fade: (PP, RP, fP) => {
-             var sP;
-             return null === (sP = this.liveHowl()) || void 0 === sP || sP.fade(PP, RP, fP, JP), AP
-           },
-           rate: PP => {
- ... (46 more removed lines; see GitHub link above)
+     }
+ 
+     function Vp(tt, pt) {
+       return {
+         ...tt,
+         locatorEntries: tt.locatorEntries.map((tt => {
+           const ht = tt.locatorEntryId === pt;
+           return tt.locatorEntryArmed === ht ? tt : {
+             ...tt,
+             locatorEntryArmed: ht
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1316-L1317` → after: `L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1525) · [Before (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1316-L1317)

```diff
-         };
-         return AP
+         }))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1319-L1320` → after: `L1527-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1527-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1527-L1533) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1319-L1320)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+     }
+ 
+     function cp(tt, pt) {
+       return {
+         locatorNoticeKey: tt,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: pt
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1322-L1323` → after: `L1535-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1535-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1535-L1545) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1322-L1323)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+     }
+     const zp = "containmentLocatorView";
+     class ap extends hp {
+       constructor(tt, pt, ht, Lt) {
+         super(tt, pt, ht, Lt, ((tt, pt) => ({
+           messageType: "containmentLocatorAction",
+           data: {
+             locatorAction: tt,
+             locatorAnomalyId: pt
+           }
+         })), Hp), this.snapshot = this.buildSnapshot()
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1325-L1328` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1547-L1548) · [Before (L1325-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1325-L1328)

```diff
-       unloadOnceIdle() {
-         (0, SP.e)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+       messageOpens(tt) {
+         return tt.locatorMessageOpens
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1330-L1331` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1550-L1551) · [Before (L1330-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1330-L1331)

```diff
-       setGlobalVolume(PP) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", PP), this._howl.volume(PP)
+       messageNotice(tt) {
+         return tt.locatorNotice
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1333-L1360` → after: `L1553-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1553-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1553-L1565) · [Before (L1333-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1333-L1360)

```diff
-       _setPannerAttr(PP) {
-         let {
-           id: JP,
-           coneInnerAngle: RP = 360,
-           coneOuterAngle: AP = 360,
-           coneOuterGain: fP = 0,
-           distanceModel: sP = "inverse",
-           maxDistance: SP = 1e3,
-           panningModel: GP = "HRTF",
-           refDistance: lP = vP.f,
-           rolloffFactor: wP = 1
-         } = PP;
-         const IP = this.liveHowl();
-         if (null === IP) return;
-         IP.pannerAttr({
-           coneOuterAngle: AP
- ... (12 more removed lines; see GitHub link above)
+       openingSelection(tt) {
+         var pt;
+         const ht = tt.locatorEntries;
+         return (null !== (pt = ht.find((tt => tt.locatorEntryArmed))) && void 0 !== pt ? pt : ht[0]).locatorEntryId
+       }
+       buildSnapshot() {
+         return {
+           open: this.open,
+           locators: this.board,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1363-L1368` → after: `L1568-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1568-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1568-L1803) · [Before (L1363-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1363-L1368)

```diff
-     const YP = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new pP.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, yP.m.subscribe("appManagerUpdated|soundVolume", (PP => {
-           const JP = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const RP of JP) RP.setGlobalVolume(PP)
-         }))
+     const Ep = {
+         locatorContained: `${Mt}:locatorFlavourContained`,
+         locatorEncountered: `${Mt}:locatorFlavourEncountered`,
+         locatorUnseen: `${Mt}:locatorFlavourUnseen`
+       },
+       Sp = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${Mt}:locatorAttunedNormal`,
+         codexHardOnly: `${Mt}:locatorAttunedHard`
+       };
+ 
+     function Jp() {
+       return (0, Dt.jsx)(Dt.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((tt, pt) => (0, Dt.jsx)("span", {
+ ... (220 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1370-L1414` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1805-L1806) · [Before (L1370-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1370-L1414)

```diff
-       play(PP, JP) {
-         var RP;
-         let sP, SP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (RP = (0, jP.h)()) || void 0 === RP ? void 0 : RP.gM,
-           GP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : vP.c,
-           lP = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : vP.f,
-           IP = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var yP;
-         (0, jP.h)() ? sP = !!Array.isArray(SP) || (0, wP.b)(SP) !== (null === (yP = (0, jP.h)()) || void 0 === yP ? void 0 : yP.gM): sP = !1;
-         const zP = (0, AP.n)(PP),
-           xP = this.loadSound(sP ? this.spatialSounds : this.stereoSounds, PP);
-         if (!sP) {
-           const PP = xP.play(IP);
-           return PP.setRelativeVolume(JP), PP
-         }
-         const LP = (0, jP.h)(),
-           HP = Array.isArray(SP) ? SP : LP.pY.YH(SP),
- ... (29 more removed lines; see GitHub link above)
+       isPending() {
+         return null !== this.replyTimer
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1416-L1419` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1808-L1811) · [Before (L1416-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1416-L1419)

```diff
-       preload(PP) {
-         const JP = (0, AP.q)(PP) ? [PP] : (0, AP.y)(PP);
-         if (0 === JP.length) throw new Error(`Invalid sound name ${PP} (no sound has it or starts with it)`);
-         for (const RP of JP) this.loadSound(this.stereoSounds, RP)
+       send(tt, pt) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, pt(), this.notify()
+         }), Uh.b), this.sendMessageToServer(tt), this.notify(), !0)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1421-L1437` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1813-L1814) · [Before (L1421-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1421-L1437)

```diff
-       preloadAtIdle(PP) {
-         let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HP.b;
-         const RP = PP.filter((PP => !this.idlePreloads.has(PP)));
-         for (const fP of RP) this.idlePreloads.add(fP);
-         const AP = this.idlePreloadGeneration;
-         (0, LP.d)(RP, {
-           ...JP,
-           NR: () => AP !== this.idlePreloadGeneration,
-           fetchFile: PP => {
-             this.idlePreloads.delete(PP);
-             try {
-               return this.preload(PP), Promise.resolve()
-             } catch (JP) {
-               return Promise.reject(JP)
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1439-L1445` → after: `L1816-L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1816-L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1816-L1818) · [Before (L1439-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1439-L1445)

```diff
-       loadSound(PP, JP) {
-         const RP = PP[JP];
-         if (RP) return RP;
-         const fP = this.makeSound(PP, JP);
-         for (const SP of null !== (sP = (0, AP.t)(JP)) && void 0 !== sP ? sP : []) {
-           var sP;
-           PP[SP] || this.makeSound(PP, SP)
+       subscribe(tt) {
+         return this.listeners.add(tt), () => {
+           this.listeners.delete(tt)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1449-L1452` → after: `L1821-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1821-L1822) · [Before (L1449-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1449-L1452)

```diff
-       makeSound(PP, JP) {
-         (0, HP.c)(JP);
-         const RP = new aP(JP);
-         return RP.setGlobalVolume(zP.e.get("soundVolume")), PP[JP] = RP, RP
+       dispose() {
+         this.settle(), this.listeners.clear()
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1454-L1455` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1824-L1825) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1454-L1455)

```diff
-       freeSoundsAfterGame() {
-         (0, ZP.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       notify() {
+         for (const tt of this.listeners) tt()
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L1457-L1459` → after: `L1827-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L1827-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/252.js#L1827-L1889) · [Before (L1457-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/252.js#L1457-L1459)

```diff
-       freeSounds() {
-         for (const PP of [this.stereoSounds, this.spatialSounds])
-           for (const [JP, RP] of Object.entries(PP)) !xP.b.has((0, AP.n)(JP)) && RP.loaded() && (RP.unloadOnceIdle(), delete PP[JP])
+     }
+     var eh = ht(42803);
+     const kh = new Map([
+       ["npc_general", ip],
+       ["npc_tentacle_guy", eh]
+     ]);
+ 
+     function mh(tt) {
+       const pt = kh.get(tt);
+       if (void 0 === pt) return null;
+       const ht = document.createElement("img");
+       return ht.src = pt, ht.alt = "", ht.draggable = !1, ht.style.imageRendering = "pixelated", ht
+     }
+     const Th = function() {
+       let tt, pt = !1,
+         ht = null,
+ ... (47 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L4-L186) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L4)

```diff
-   39991: (PP, JP, RP) => {
+   37483: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt,
+       d: () => bt,
+       e: () => At
+     });
+     var Lt = ht(64);
+     const Rt = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(tt) {
+         var pt;
+         return null !== (pt = this.inFlight.get(tt)) && void 0 !== pt ? pt : 0
+       }
+       setInFlight(tt, pt) {
+ ... (167 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L8-L12` → after: `L190-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L190-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L190-L363) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L8-L12)

```diff
-     var AP = RP(71);
-     const fP = "newPlayerDeal",
-       sP = 36e5,
-       SP = [4, 12, 20, 20, 30];
-     const GP = 12 * sP;
+     const Lt = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var Rt = ht(64),
+       At = ht(26),
+       bt = ht(42929),
+       Ut = ht(3986),
+       Gt = ht(3981),
+       et = ht(43918),
+       kt = ht(4554);
+     const mt = "greenvilleBackpackView";
+     class Tt {
+       constructor(tt, pt) {
+         this.bm = tt, this.onCentredBurst = pt, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (158 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L15` → after: `L366-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L366-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L366-L387) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L15)

```diff
-       return PP - GP
+       let {
+         contents: pt,
+         capacity: ht
+       } = tt;
+       const Lt = [...pt].sort(((tt, pt) => {
+         let [ht] = tt, [Lt] = pt;
+         return ht.localeCompare(Lt)
+       }));
+       let Rt = 0;
+       return (0, Qt.jsx)("div", {
+         className: "GreenvilleBackpackWindow",
+         children: Lt.map((tt => {
+           let [pt, Lt] = tt;
+           const At = Math.min(1 - Rt, Lt / ht),
+             bt = (0, Qt.jsx)(lt, {
+               item: pt,
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L18-L20` → after: `L390-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L390-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L390-L410) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L18-L20)

```diff
-     function wP(PP, JP, RP) {
-       const AP = lP(RP);
-       return JP >= AP && JP < RP && (null === PP.lastShownAt || PP.lastShownAt < AP)
+     function jt(tt) {
+       let {
+         pile: pt
+       } = tt;
+       return (0, Qt.jsx)(Qt.Fragment, {
+         children: pt.map(((tt, pt) => {
+           const [ht, Lt, Rt] = Bt[pt];
+           return (0, Qt.jsx)("div", {
+             className: "GreenvilleBasketGood",
+             style: {
+               left: `${ht}%`,
+               top: `${Lt}%`,
+               rotate: `${Rt}deg`
+             },
+             children: (0, Qt.jsx)(Kt.e, {
+               itemName: tt,
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L24-L31` → after: `L455-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L455-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L455-L464) · [Before (L24-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L24-L31)

```diff
-       const {
-         arrival: RP,
-         now: AP,
-         endsAt: fP,
-         playedOnDevice: GP
-       } = JP;
-       return !(AP >= fP || !GP) && (!(!wP(PP, AP, fP) && 0 !== PP.shownCount && null !== PP.lastShownAt) || "open" === RP && AP - PP.lastShownAt >= (lP = PP.shownCount, SP[Math.min(Math.max(lP, 1), SP.length) - 1] * sP));
-       var lP
+       const ht = tt.getBoundingClientRect(),
+         Lt = pt.left + pt.width / 2 - (ht.left + ht.width / 2);
+       return tt.animate([{
+         transform: `translate(${Lt}px, ${pt.bottom-ht.bottom}px) scale(${pt.width/ht.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L33-L65` → after: `L466-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L466-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L466-L474) · [Before (L33-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L33-L65)

```diff
-     var gP = RP(445),
-       jP = RP(1826),
-       vP = RP(16),
-       yP = RP(2492),
-       zP = RP(4287),
-       pP = RP(4293),
-       xP = RP(2430),
-       LP = RP(1453),
-       HP = RP(1364);
-     var ZP = RP(1658),
-       nP = RP(36),
-       DP = RP(1070),
-       TP = RP(4107),
-       hP = RP(1664),
-       aP = RP(4113),
-       YP = RP(2869),
- ... (17 more removed lines; see GitHub link above)
+ 
+     function gt(tt) {
+       let {
+         view: pt,
+         bursting: ht,
+         leaving: Lt,
+         bagRef: At,
+         cornerBag: bt,
+         leftFrom: Ut
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L69-L80` → after: `L478-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L478-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L478-L563) · [Before (L69-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L69-L80)

```diff
-       } = (0, rP.A)(), SP = (0, mP.M)(), {
-         purchaseUnderWay: GP,
-         notice: lP,
-         needsLogin: wP,
-         buyPack: IP
-       } = (0, FP.g)("popup", (() => {
-         RP(!1)
-       })), gP = null === SP;
-       (0, AP.useEffect)((() => {
-         gP && RP(!1)
-       }), [gP, RP]);
-       const jP = null !== SP && void 0 !== SP ? SP : JP;
+       } = (0, Wt.A)(), {
+         isTouchScreen: et
+       } = (0, st.l)(["isTouchScreen"]), mt = (0, Rt.useRef)(null), Tt = (0, Rt.useRef)(ht).current;
+       return (0, Rt.useLayoutEffect)((() => {
+         const tt = mt.current,
+           pt = Tt || (0, kt.c)() ? null : Pt(tt, bt.current.getBoundingClientRect());
+         return () => {
+           Ut.current = tt.getBoundingClientRect(), null === pt || void 0 === pt || pt.cancel()
+         }
+       }), [Tt, bt, Ut]), (0, Rt.useLayoutEffect)((() => {
+         if (!ht || (0, kt.c)()) return;
+         const tt = At.current.animate(ut, {
+           duration: 520,
+           easing: "ease-out"
+         });
+         return () => {
+ ... (70 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L82-L111` → after: `L565-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L565-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L565-L598) · [Before (L82-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L82-L111)

```diff
-         fP.current = performance.now()
-       }), [fP]);
-       const vP = PP => {
-         (0, cP.k)(fP.current, performance.now()) || PP()
-       };
-       return (0, kP.jsxs)("div", {
-         className: "NewPlayerDealPopup",
-         children: [(0, kP.jsx)("div", {
-           className: "NewPlayerDealPopupTitle",
-           children: sP("newPlayerDeal:title")
-         }), (0, kP.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: sP("newPlayerDeal:samePrice")
-         }), (0, kP.jsx)(NP.d, {
-           className: "NewPlayerDealClockBig",
-           endsAt: jP.endsAt,
- ... (14 more removed lines; see GitHub link above)
+         if (null !== pt && pt.token !== mt.current && (mt.current = pt.token, !Lt && !(0, kt.c)())) {
+           const tt = function(tt, pt) {
+             const ht = Math.max(1, Math.min(4, Math.floor(14 / tt.items.length))),
+               Lt = [];
+             for (const [At, bt] of tt.items) {
+               const tt = Math.min(bt, ht);
+               for (let pt = 0; pt < tt; pt++) Lt.push({
+                 item: At,
+                 gain: pt === tt - 1 ? bt : null
+               })
+             }
+             const Rt = {
+               x: pt.left + pt.width / 2,
+               y: pt.top + .55 * pt.height
+             };
+             return Lt.map(((tt, ht) => {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L114-L123` → after: `L626-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L626-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L626-L642) · [Before (L114-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L114-L123)

```diff
-         }), (0, kP.jsx)(oP.h, {
-           notice: lP,
-           className: "SmallTextBold NewPlayerDealNotice"
-         }), (0, kP.jsx)(XP.f, {
-           className: "NewPlayerDealNoThanks",
-           padDestructive: !0,
-           onClick: () => {
-             vP((() => {
-               RP(!0)
-             }))
+           bt((pt => pt.filter((pt => pt.id !== tt.id))))
+         }), []),
+         Ot = (0, Rt.useCallback)((tt => {
+           Gt((pt => pt.filter((pt => pt.id !== tt))))
+         }), []);
+       return (0, Xt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
+         children: [At.map((tt => (0, Qt.jsx)(xt, {
+           flight: tt,
+           onLanded: Tt
+         }, tt.id))), Ut.map((tt => (0, Qt.jsxs)("div", {
+           className: "GreenvilleBackpackGain SmallTextBold",
+           style: {
+             left: tt.at.x,
+             top: tt.at.y
+           },
+           onAnimationEnd: () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L125` → after: `L644-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L644-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L644-L930) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L125)

```diff
-           children: sP("newPlayerDeal:noThanks")
+           children: ["+", tt.count, (0, Qt.jsx)("div", {
+             className: "GreenvilleBackpackGainIcon",
+             children: (0, Qt.jsx)(Kt.e, {
+               itemName: tt.item,
+               amount: 0
+             })
+           })]
+         }, tt.id)))]
+       }), document.body)
+     }
+ 
+     function wt(tt, pt, ht) {
+       let {
+         x: Lt,
+         y: Rt
+       } = tt;
+ ... (271 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L132-L133` → after: `L937-L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L937-L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L937-L6916) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L132-L133)

```diff
-         arm: JP,
-         children: RP
+         shards: pt,
+         shardsPerItem: ht
+       } = tt;
+       return (0, Qt.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: ht
+         }, ((tt, ht) => (0, Qt.jsx)("span", {
+           className: rt()("GreenvilleBackpackShard", {
+             Filled: ht < pt
+           })
+         }, ht)))
+       })
+     }
+ 
+     function tp(tt) {
+ ... (5964 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L135-L137` → after: `L6918-L6936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR6918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L6918-L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L6918-L6936) · [Before (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L135-L137)

```diff
-       return (0, AP.useEffect)((() => {
-         (0, mP.F)(!0)
-       }), []), (0, mP.N)(JP, "popup"), RP
+       (0, qt.i)(kb, null);
+       const ht = pt.getView().picker;
+       return (0, Qt.jsx)(Cp.b, {
+         show: null !== ht,
+         forcePointerUnlock: null !== ht,
+         close: qb,
+         globallyUniqueKey: "greenvilleHousePicker",
+         escDoesExit: !1,
+         closeOnPressBackground: !1,
+         padBackCloses: !1,
+         doGameplayStartStopOnShow: !0,
+         cameraKeeper: !0,
+         ignorePressesAsShown: !0,
+         className: "GreenvilleHousePickerOverlay",
+         children: null !== ht && (0, Qt.jsx)(Ib, {
+           picker: ht,
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L141-L165` → after: `L6940-L6992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR6940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L6940-L6992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L6940-L6992) · [Before (L141-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L141-L165)

```diff
-       let JP = null;
-       const RP = {
-         current: 1 / 0
-       };
-       let AP = () => {};
-       ZP.NotificationProvider.showCustomPopup({
-         body: fP => (AP = fP, (0, kP.jsx)(eP, {
-           arm: PP.arm,
-           children: (0, kP.jsx)(qP, {
-             shownView: PP,
-             close: PP => {
-               JP ??= PP, fP()
-             },
-             shownAt: RP
-           })
-         })),
- ... (9 more removed lines; see GitHub link above)
+       let {
+         picker: pt,
+         controller: ht
+       } = tt;
+       const {
+         t: Lt
+       } = (0, Wt.A)();
+       return (0, Qt.jsxs)("section", {
+         className: "GreenvilleHousePicker",
+         role: "dialog",
+         "aria-modal": "true",
+         "aria-labelledby": ib,
+         children: [(0, Qt.jsx)("h2", {
+           id: ib,
+           className: "GreenvilleHousePickerTitle",
+           children: Lt("greenvilleGame:tutPickerTitle")
+ ... (37 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L167-L170` → after: `L6994-L6997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR6994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L6994-L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L6994-L6997) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L167-L170)

```diff
-     const KP = 2500,
-       BP = 6e4;
-     const QP = 500,
-       CP = 6e4;
+     var Qb = ht(42707),
+       Yb = ht(1982),
+       Bb = ht(2727),
+       Db = ht(6033);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L172-L179` → after: `L6999-L7016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR6999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L6999-L7016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L6999-L7016) · [Before (L172-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L172-L179)

```diff
-     function MP(PP) {
-       const JP = Date.now() + CP;
-       return new Promise((RP => {
-         const AP = () => {
-           PP() ? (0, aP.d)() || ZP.NotificationProvider.hasPopup() || (0, hP.n)() || (0, mP.n)() || null !== vP.e.get("openEverythingMenuName") ? Date.now() > JP ? RP(!1) : setTimeout(AP, QP) : RP(!0) : RP(!1)
-         };
-         AP()
-       }))
+     function Mb(tt, pt, ht, Lt, At) {
+       const bt = At ? null : Lt,
+         {
+           isTouchScreen: Ut
+         } = (0, st.l)(["isTouchScreen"]),
+         Gt = (0, it.c)(),
+         et = (0, Rt.useRef)(1 / 0),
+         kt = pt => () => {
+           performance.now() >= et.current && !(0, Yb.q)() && null === tt.getView().picker && pt()
+         },
+         mt = !Ut && !Gt && (null !== ht || null !== bt),
+         Tt = (0, Db.e)("hudCard", mt ? {
+           yes: ht && kt(ht),
+           no: bt && kt(bt)
+         } : null);
+       return (0, Rt.useLayoutEffect)((() => {
+ ... (2 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L185-L187` → after: `L7019-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7019-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7019-L7027) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L185-L187)

```diff
-     function VP(PP, JP) {
-       var RP;
-       return (null === (RP = bP) || void 0 === RP ? void 0 : RP.accountId) === JP && bP.shownCount === PP.shownCount
+     function Cb(tt) {
+       let {
+         keyCode: pt
+       } = tt;
+       return (0, Qt.jsx)(dt.e, {
+         className: "GreenvilleTutorialCardKey",
+         keyCode: pt,
+         padHidesKey: !0
+       })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L190-L220` → after: `L7038-L7043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7038-L7043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7038-L7043) · [Before (L190-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L190-L220)

```diff
-     function EP(PP, JP, RP) {
-       return !!VP(JP, RP) && (bP = null, (0, mP.t)(RP), dP(PP), !0)
-     }
-     async function uP(PP, JP, RP, AP) {
-       if (tP) return !1;
-       let fP;
-       tP = !0;
-       try {
-         fP = await async function(PP) {
-           const {
-             newPlayerDeal: JP,
-             counted: RP
-           } = await (0, HP.postJsonWithMetricsCookiesAndJsonResponse)(`${LP.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: PP
-           }, {
-             retries: 1
- ... (15 more removed lines; see GitHub link above)
+     function Xb() {
+       const [tt, pt] = (0, Rt.useState)(null);
+       return (0, Rt.useLayoutEffect)((() => tt ? lb.claim(tt) : void 0), [tt]), (0, Qt.jsx)("div", {
+         ref: pt,
+         className: "GreenvilleTutorialCardSlot"
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L224-L255` → after: `L7046-L7061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7046-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7046-L7061) · [Before (L224-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L224-L255)

```diff
-     function JJ(PP, JP, RP, fP, sP) {
-       var SP;
-       const {
-         gameState: GP
-       } = (0, vP.q)(["gameState"]), jP = "landingPage" === GP, {
-         pointing: yP
-       } = (0, TP.k)(), zP = (0, AP.useRef)(yP);
-       zP.current = yP;
-       const pP = (0, AP.useRef)(PP);
-       pP.current = PP;
-       const LP = (0, AP.useRef)(JP);
-       LP.current = JP;
-       const HP = (0, AP.useRef)(RP);
-       HP.current = RP;
-       const [ZP, hP] = (0, AP.useState)(null), aP = (0, AP.useRef)(0), YP = (0, AP.useRef)(0), iP = (0, AP.useRef)(!1), WP = (0, AP.useCallback)((PP => {
-         "open" === function(PP) {
- ... (16 more removed lines; see GitHub link above)
+     function sb(tt) {
+       let {
+         controller: pt
+       } = tt;
+       (0, qt.i)(kb, null);
+       const ht = (0, KL.m)(fL.q),
+         Lt = (0, ft.q)("topCentre"),
+         At = (0, iL.h)(lb),
+         bt = ht ? At : Lt,
+         [Ut] = (0, Rt.useState)((() => {
+           const tt = document.createElement("div");
+           return tt.style.display = "contents", tt
+         }));
+       (0, Rt.useLayoutEffect)((() => {
+         if (bt) return bt.append(Ut), () => {
+           Ut.remove()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L258-L392` → after: `L7064-L7075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7064-L7075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7064-L7075) · [Before (L258-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L258-L392)

```diff
-       const mP = null !== (SP = null === PP || void 0 === PP ? void 0 : PP.endsAt) && void 0 !== SP ? SP : null;
-       (0, AP.useEffect)((() => {
-         if (!jP || null === mP) return;
-         const PP = lP(mP) - Date.now();
-         if (PP <= 0 || PP > xP.c) return;
-         const JP = setTimeout((() => {
-           WP(!1)
-         }), PP);
-         return () => {
-           clearTimeout(JP)
-         }
-       }), [jP, mP, WP]);
-       const OP = null !== PP && null !== fP && null === sP;
-       (0, AP.useEffect)((() => {
-         if (null === ZP || !OP || YP.current >= ZP.seq) return;
-         const PP = () => aP.current === ZP.seq && "landingPage" === vP.e.get("gameState"),
- ... (119 more removed lines; see GitHub link above)
+       const Gt = pt.getView().card;
+       return bt && (0, Xt.createPortal)((0, Qt.jsxs)(Qt.Fragment, {
+         children: ["step" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)(db, {
+           card: Gt,
+           controller: pt,
+           wide: !ht
+         }), "jobs" === (null === Gt || void 0 === Gt ? void 0 : Gt.kind) && (0, Qt.jsx)(Wb, {
+           card: Gt,
+           controller: pt,
+           wide: !ht
+         })]
+       }), Ut)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L415-L417` → after: `L7080-L7082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7080-L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7080-L7082) · [Before (L415-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L415-L417)

```diff
-         endsAt: JP,
-         className: RP,
-         children: AP
+         card: pt,
+         controller: ht,
+         wide: Lt
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L419-L425` → after: `L7084-L7130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7084-L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7084-L7130) · [Before (L419-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L419-L425)

```diff
-       return (0, vP.jsxs)("span", {
-         className: sP()("NewPlayerDealClock", RP),
-         children: [(0, vP.jsx)(wP.b, {
-           name: "hourglass"
-         }), (0, vP.jsx)(lP.f, {
-           toTime: JP
-         }), AP]
+       const {
+         t: Rt
+       } = (0, Wt.A)(), {
+         isTouchScreen: At
+       } = (0, st.l)(["isTouchScreen"]), bt = Rt(`greenvilleGame:${pt.lineKey}${pt.byDevice&&At?"Touch":""}`, {
+         count: (0, pp.e)(pt.count),
+         goal: (0, pp.e)(pt.goal),
+         target: pt.target && Rt(pt.target.labelKey)
+       }), Ut = pt.goal > 0, Gt = pt.skippable ? () => {
+         ht.skip(pt.owner)
+       } : null, et = Pb(), kt = Mb(ht, fb(pt), "go" === pt.action ? ht.go : null, Gt, et.compact), mt = "go" === pt.action && (0, Qt.jsxs)(Yp.m, {
+         className: "GreenvilleTutorialCardGo",
+         touchPressOn: "pointerup",
+         onClick: ht.go,
+         children: [Rt("greenvilleGame:tutGo"), kt && (0, Qt.jsx)(Cb, {
+           keyCode: "KeyY"
+ ... (31 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L431-L436` → after: `L7136-L7138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7136-L7138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7136-L7138) · [Before (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L431-L436)

```diff
-         offered: JP,
-         needsLogin: RP,
-         busy: AP,
-         highlight: fP,
-         lit: lP,
-         onBuy: wP
+         card: pt,
+         controller: ht,
+         wide: Lt
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L440-L445` → after: `L7142-L7151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7142-L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7142-L7151) · [Before (L440-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L440-L445)

```diff
-       } = (0, SP.A)(), {
-         pack: zP
-       } = JP, pP = (0, gP.c)(JP.package);
-       return (0, vP.jsxs)("div", {
-         className: sP()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: fP
+       } = (0, Wt.A)(), At = () => {
+         ht.skip("guide")
+       }, bt = Pb(), Ut = Mb(ht, fb(pt), null, At, bt.compact);
+       return (0, Qt.jsx)(gb, {
+         wide: Lt,
+         fold: bt,
+         jobs: !0,
+         heading: (0, Qt.jsx)("span", {
+           className: "GreenvilleTutorialCardLine",
+           children: Rt("greenvilleGame:tutJobsTitle")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L447-L451` → after: `L7153-L7156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7153-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7153-L7156) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L447-L451)

```diff
-         children: [(0, vP.jsxs)("div", {
-           className: "NewPlayerDealPackArt",
-           children: [lP && (0, vP.jsxs)("span", {
-             className: "NewPlayerDealPackLight",
-             "aria-hidden": !0,
+         body: (0, Qt.jsx)("ul", {
+           className: "GreenvilleTutorialCardJobs",
+           children: pt.places.map((tt => (0, Qt.jsxs)("li", {
+             className: "GreenvilleTutorialCardJob",
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L453-L459` → after: `L7158-L7173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7158-L7173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7158-L7173) · [Before (L453-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L453-L459)

```diff
-               className: "NewPlayerDealPackRays"
-             }), (0, vP.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, vP.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
-             }), (0, vP.jsx)("i", {
-               className: "NewPlayerDealPackSparkle"
+               className: "GreenvilleTutorialCardJobIcon",
+               "aria-hidden": "true",
+               children: (0, Qt.jsx)(Kt.e, {
+                 itemName: dL[jb[tt]],
+                 amount: 0
+               })
+             }), (0, Qt.jsx)("span", {
+               className: "GreenvilleTutorialCardJobName",
+               children: uL(Rt, tt)
+             }), (0, Qt.jsx)(Yp.m, {
+               className: "GreenvilleTutorialCardGo",
+               touchPressOn: "pointerup",
+               onClick: () => {
+                 ht.goTo(tt)
+               },
+               children: Rt("greenvilleGame:tutGo")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L461-L492` → after: `L7175-L7181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7175-L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7175-L7181) · [Before (L461-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L461-L492)

```diff
-           }), (0, vP.jsx)("img", {
-             src: jP.e[JP.tier],
-             alt: "",
-             draggable: !1
-           }), (0, vP.jsx)("span", {
-             className: "NewPlayerDealTag",
-             children: yP("newPlayerDeal:tag")
-           })]
-         }), (0, vP.jsxs)("div", {
-           className: "NewPlayerDealPackText",
-           children: [(0, vP.jsx)(IP.c, {
-             className: "NewPlayerDealPackAmount",
-             amount: zP.gems
-           }), (0, vP.jsx)("span", {
-             className: "NewPlayerDealSplit",
-             children: yP("newPlayerDeal:split", {
- ... (16 more removed lines; see GitHub link above)
+           }, tt)))
+         }),
+         actions: (0, Qt.jsx)(ub, {
+           owner: "guide",
+           skip: At,
+           showKey: Ut
+         })
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L498-L504` → after: `L7187-L7189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7187-L7189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7187-L7189) · [Before (L498-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L498-L504)

```diff
-         view: JP,
-         needsLogin: RP,
-         busy: fP,
-         highlight: GP,
-         lit: lP = !1,
-         limitBelow: wP = !0,
-         onBuy: IP
+         owner: pt,
+         skip: ht,
+         showKey: Lt
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L509-L531` → after: `L7194-L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7194-L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7194-L7199) · [Before (L509-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L509-L531)

```diff
-       return (0, vP.jsxs)("div", {
-         className: sP()("NewPlayerDealPacks", JP.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [JP.packs.map(((PP, JP) => (0, vP.jsxs)(AP.Fragment, {
-           children: [JP > 0 && (0, vP.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
-             children: (0, vP.jsx)("i", {})
-           }), (0, vP.jsx)(zP, {
-             offered: PP,
-             needsLogin: RP,
-             busy: fP,
-             highlight: GP === PP.pack.packageId,
-             lit: lP,
-             onBuy: () => {
-               IP(PP)
-             }
- ... (7 more removed lines; see GitHub link above)
+       return (0, Qt.jsxs)(Yp.h, {
+         className: "GreenvilleTutorialCardSkip",
+         touchPressOn: "pointerup",
+         onClick: ht,
+         children: [Rt("guide" === pt ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), Lt && (0, Qt.jsx)(Cb, {
+           keyCode: "KeyX"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L561-L565` → after: `L7204-L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7204-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7204-L7212) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L561-L565)

```diff
-     function nP(PP, JP) {
-       null !== PP && (0, pP.k)(PP) || ((0, fP.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${JP.pack.packageId}`
-       }), null !== PP && (0, pP.r)(PP), DP(JP.pack.gems))
+     function Pb() {
+       const tt = (0, Qb.f)(),
+         [pt, ht] = (0, Rt.useState)(!1);
+       return {
+         phone: tt,
+         expanded: pt,
+         setExpanded: ht,
+         compact: tt && !pt
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L569-L572` → after: `L7216-L7234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7216-L7234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7216-L7234) · [Before (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L569-L572)

```diff
-       IP.NotificationProvider.showCustomPopup({
-         body: JP => (0, HP.jsx)(TP, {
-           gems: PP,
-           close: JP
+       let {
+         wide: pt,
+         fold: {
+           phone: ht,
+           expanded: Lt,
+           setExpanded: Rt,
+           compact: At
+         },
+         jobs: bt = !1,
+         heading: Ut,
+         compactAction: Gt,
+         body: et,
+         actions: kt
+       } = tt;
+       return (0, Qt.jsxs)("div", {
+         className: rt()("GreenvilleTrackerCard GreenvilleTutorialCard", {
+ ... (3 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L574-L575` → after: `L7236-L7257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7236-L7257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7236-L7257) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L574-L575)

```diff
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
+         children: [(0, Qt.jsxs)("div", {
+           className: "GreenvilleTutorialCardMain",
+           children: [(0, Qt.jsxs)("div", {
+             className: "GreenvilleTutorialCardHead",
+             children: [ht && (0, Qt.jsxs)("button", {
+               type: "button",
+               className: "GreenvilleTutorialCardToggle",
+               "aria-expanded": Lt,
+               ...(0, BA.g)((() => {
+                 Rt(!Lt)
+               }), "pointerup"),
+               children: [Ut, (0, Qt.jsx)("span", {
+                 className: "GreenvilleTutorialCardChevron",
+                 "aria-hidden": "true",
+                 children: Lt ? "\u25b4" : "\u25be"
+               })]
+ ... (6 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L581-L582` → after: `L7263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7263) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L581-L582)

```diff
-         gems: JP,
-         close: RP
+         controller: pt
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L586-L601` → after: `L7270-L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7270-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7270-L7290) · [Before (L586-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L586-L601)

```diff
-       } = (0, wP.A)();
-       return (0, HP.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, HP.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, HP.jsx)(vP.b, {
-             name: "circle-check"
-           }), (0, HP.jsx)(yP.c, {
-             amount: JP
-           }), (0, HP.jsx)("span", {
-             children: AP("newPlayerDeal:added")
-           })]
-         }), (0, HP.jsx)(jP.j, {
-           className: "NewPlayerDealAddedOk",
-           onClick: RP,
-           children: AP("general:ok")
+       } = (0, Wt.A)(), Rt = pt.getTarget(), At = pt.getShownHome();
+       return null === Rt && null === At ? null : (0, Qt.jsxs)("div", {
+         className: "GreenvilleMarketWaypoints",
+         children: [null !== Rt && (0, Qt.jsx)(KR, {
+           bind: pt.markers.bindMarker(mb),
+           look: "house",
+           label: Lt(Rt.labelKey),
+           extra: ht && (0, Qt.jsx)(Qp.e, {
+             name: "hand-back-point-up",
+             className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
+           }),
+           children: (0, Qt.jsx)(Qp.e, {
+             name: "flag"
+           })
+         }), null !== At && (0, Qt.jsx)(KR, {
+           bind: pt.markers.bindMarker(Tb),
+ ... (5 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L607` → after: `L7467-L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7467-L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7467-L7470) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L607)

```diff
-       let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       let {
+         controller: pt
+       } = tt;
+       (0, qt.i)(Nb, null);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L609-L612` → after: `L7472-L7496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7472-L7496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7472-L7496) · [Before (L609-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L609-L612)

```diff
-         userContext: RP
-       } = (0, gP.e)(), fP = (PP, RP) => {
-         JP(), (0, sP.b)(PP, RP, {
-           newPlayerDeal: !0
+         t: ht
+       } = (0, Wt.A)(), Lt = pt ? pt.getWeather() : "clear";
+       if ("clear" === Lt) return null;
+       const {
+         modifier: Rt,
+         icon: At,
+         nameKey: bt,
+         perkKey: Ut,
+         perk: Gt
+       } = cb[Lt], et = ht(Ut, {
+         percent: Math.round(100 * Math.abs(Vb[Lt][Gt] - 1))
+       });
+       return (0, Qt.jsx)(ft.i, {
+         placement: "statBars",
+         children: (0, Qt.jsxs)("div", {
+           className: rt()("GreenvilleWeatherChip", Rt),
+ ... (9 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L614-L618` → after: `L7498-L7603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7498-L7603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7498-L7603) · [Before (L614-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L614-L618)

```diff
-       }, {
-         purchaseUnderWay: GP,
-         notice: wP,
-         buy: IP
-       } = (0, SP.d)(fP), jP = (0, lP.usePageBillingEligible)(RP), vP = (0, xP.j)(), yP = null === vP ? !jP : vP.guest && !RP.isLoggedIn();
+       })
+     }
+     const ab = function(tt, pt, ht, Lt) {
+       let kt, {
+         localPlayerId: Ot
+       } = Lt;
+       const rt = new yL((tt => {
+           At.m.bm(ZL, tt)
+         })),
+         ft = new Tt((tt => {
+           At.m.bm(mt, tt)
+         }), rt.holdFor),
+         Kt = {
+           onGain: () => {
+             kt.playSound(Ot, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
+           },
+ ... (90 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L620-L630` → after: `L7605-L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7605-L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7605-L7667) · [Before (L620-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L620-L630)

```diff
-         purchaseUnderWay: GP,
-         notice: wP,
-         needsLogin: yP,
-         buyPack: function(JP, sP) {
-           (0, pP.B)("new_player_deal.buy", (0, LP.d)(JP.arm, PP, sP.pack.packageId)), null === vP ? IP(function(PP) {
-             return {
-               sku: PP.pack.packageId,
-               tier: PP.tier,
-               amount: PP.pack.gems,
-               bonusPercent: 0,
-               package: PP.package
+         onCreate: tt => {
+           kt = tt, Dt.start(tt), Ct = new oR(Yt), jt = new mR(tt, Yt), Xt = ht ? null : new xb(tt, Ot, (tt => {
+             At.m.bm(Nb, tt)
+           })), lt = new Kb(new et.b(qR, "greenvilleGame:marketDistance"), (tt => {
+             At.m.bm(kb, tt)
+           }), (pt => {
+             tt.sendMessageToServer("greenvilleTutorialAction", pt)
+           }), rt.celebrate, Dt), ut = (0, Gt.L)((0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(Ab, {
+             controller: Bt,
+             nav: Dt
+           }), (0, Rt.createElement)(Et, {
+             controller: ft
+           }), (0, Rt.createElement)(HL, {
+             controller: rt
+           }), (0, Rt.createElement)(rR, {
+             market: Yt,
+ ... (47 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L632-L654` → after: `L7669-L7690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7669-L7690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7669-L7690) · [Before (L632-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L632-L654)

```diff
-           }(sP), null, "newPlayerDeal", {
-             followPending: !1
-           }).then((PP => {
-             ! function(PP, JP, RP) {
-               const fP = (0, pP.b)(JP);
-               switch (PP.kind) {
-                 case "completed":
-                   nP(fP, RP);
-                   break;
-                 case "pending":
-                 case "blocked":
-                   ZP.followForPage(PP.intentId, (() => {
-                     zP.premiumCurrencyWalletStore.refresh(), nP(fP, RP)
-                   }));
-                   break;
-                 case "unknownPackage":
- ... (7 more removed lines; see GitHub link above)
+           }), Pt = (0, Gt.F)(Mt.open), gt = (0, Ut.x)({
+             id: "greenvilleMap",
+             labelKey: "greenvilleGame:map",
+             icon: {
+               kind: "item",
+               name: "Compass"
+             },
+             panel: !0,
+             onClick: Mt.open
+           })
+         },
+         onClose: () => {
+           var tt;
+           ut(), Pt(), gt(), Dt.dispose(), rt.dispose(), ft.dispose(), ot.dropPresses(), It.dropPresses(), Qt.dropPresses(), Ct.waypoints.dispose(), jt.dispose(), st.dropPresses(), dt.dropPresses(), lt.dispose(), Wt.dropPresses(), null === (tt = Xt) || void 0 === tt || tt.dispose( … [truncated]
+         },
+         onAfterRender: (tt, pt) => {
+ ... (6 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L659` → after: `L7695-L7893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR7695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L7695-L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/253.js#L7695-L7893) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/253.js#L659)

```diff
-   37202: () => {}
+   43968: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Rt
+     });
+     var Lt = ht(97);
+     class Rt {
+       constructor(tt, pt) {
+         this.api = tt, this.style = pt, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Lt.isMobile)() ? pt.touch : pt.d … [truncated]
+         const {
+           half: ht,
+           low: Rt,
+           high: At
+         } = pt.box;
+         this.boxHalfExtents = [ht, (At - Rt) / 2, ht]
+       }
+       onAfterRender(tt) {
+ ... (183 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L231) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/254.js#L4)

```diff
-   37218: (PP, JP, RP) => {
+   39763: (tt, pt, ht) => {
+     ht.d(pt, {
+       b: () => Bt,
+       e: () => Dt,
+       h: () => Ct,
+       k: () => Mt
+     });
+     var Lt = ht(39749),
+       Rt = ht(5860),
+       At = ht(39771),
+       bt = ht(5873);
+     const Ut = new(ht(39773).d)(new URL(ht.p + ht.u(43), ht.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var Gt = ht(1166),
+ ... (212 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L8` → after: `L235-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L235-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/254.js#L235-L596) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/254.js#L8)

```diff
-     const AP = 10
+     const Lt = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Rt = {
+         ...Lt,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       At = {
+         player: Lt,
+         store: Rt,
+         showcase: {
+           ...Rt,
+ ... (346 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/255.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/255.js#L2)

```diff
- export const ids = [254, 255];
+ export const ids = [255];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4-L39` → after: `L4-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/255.js#L4-L120) · [Before (L4-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/255.js#L4-L39)

```diff
-   39909: (PP, JP, RP) => {
-     RP.d(JP, {
-       e: () => pP,
-       g: () => vP,
-       h: () => zP
-     });
-     var AP = RP(1337),
-       fP = RP.n(AP),
-       sP = RP(4063),
-       SP = RP(39921),
-       GP = RP(39937),
-       lP = RP(1442),
-       wP = RP(39917),
-       IP = RP(39930),
-       gP = RP(1536);
- 
- ... (20 more removed lines; see GitHub link above)
+   40461: (tt, pt, ht) => {
+     ht.d(pt, {
+       d: () => At
+     });
+     var Lt = ht(64),
+       Rt = ht(5143);
+ 
+     function At(tt, pt, ht) {
+       const At = (0, Lt.useRef)(null),
+         {
+           width: bt,
+           height: Ut
+         } = (0, Rt.e)(tt);
+       (0, Lt.useEffect)((() => {
+         const ht = pt(tt.current);
+         return At.current = ht, () => {
+ ... (101 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L44-L154` → after: `L125-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L125-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/255.js#L125-L134) · [Before (L44-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/255.js#L44-L154)

```diff
-       let {
-         unlock: RP,
-         onPick: AP
-       } = PP;
-       const {
-         t: fP
-       } = (0, lP.A)(), sP = null === RP.achKey ? null : SP.g.getDefinition(RP.achKey);
-       if (null !== RP.achKey && !sP) return null;
-       const GP = null !== RP.achKey ? (0, gP.jsx)(jP, {
-         achievementKey: RP.achKey,
-         unlockedAt: RP.achUnlockedAt
-       }) : (0, gP.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: fP("achievements:secretTitle"),
-         children: (0, gP.jsx)(yP, {
-           scope: RP.achScope
- ... (95 more removed lines; see GitHub link above)
+       return null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : null
+     }
+   },
+   37503: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At,
+       g: () => et
+     });
+     var Lt = ht(1901),
+       Rt = ht(37510);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L159` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/255.js#L324-L325) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/255.js#L159)

```diff
-         view: RP
+         players: pt,
+         className: ht
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L161-L183` → after: `L327-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L327-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/255.js#L327-L364) · [Before (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/255.js#L161-L183)

```diff
-       const {
-         t: lP,
-         selectedLanguage: wP
-       } = (0, fP.A)();
-       if (!AP.d && 0 === RP.achShowcase.length) return null;
-       const gP = (0, AP.l)(null !== (JP = RP.achXp) && void 0 !== JP ? JP : 0);
-       return (0, IP.jsxs)("div", {
-         className: "ProfileCardAchievements",
-         children: [AP.d && (0, IP.jsxs)("span", {
-           className: "ProfileCardAchievementsLevel SmallTextBold",
-           title: (0, GP.Q)(lP, wP.code, gP),
-           style: {
-             color: (0, AP.h)(gP.level)
-           },
-           children: [(0, IP.jsx)(sP.b, {
-             name: "trophy"
- ... (7 more removed lines; see GitHub link above)
+       const Rt = (0, Lt.useRef)(null),
+         kt = (0, Lt.useMemo)((() => pt.map((tt => {
+           let {
+             cosmetics: pt,
+             size: ht,
+             heldGun: Lt
+           } = tt;
+           return {
+             cosmetics: pt,
+             size: ht,
+             bC: Lt.name,
+             animation: Lt.aimed ? Ut.d : Ut.h
+           }
+         }))), [pt]),
+         mt = function(tt) {
+           const [pt, ht] = (0, Lt.useState)([]);
+ ... (22 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L185-L245` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/255.js#L366) · [Before (L185-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/255.js#L185-L245)

```diff
-     }
-   },
-   39945: (PP, JP, RP) => {
-     RP.d(JP, {
-       c: () => jP,
-       e: () => lP,
-       f: () => gP,
-       h: () => wP,
-       k: () => SP,
-       l: () => GP
-     });
-     var AP = RP(39921),
-       fP = RP(4067),
-       sP = RP(4063);
- 
-     function SP(PP) {
- ... (45 more removed lines; see GitHub link above)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (i61msn.7a9e44af → 8wx45.6e265ffb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [254, 256];
+ export const ids = [256];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L7)

```diff
-   45535: (PP, JP, RP) => {
-     RP.d(JP, {
-       d: () => vP,
-       e: () => gP
+   57702: (tt, pt, ht) => {
+     ht.r(pt), ht.d(pt, {
+       MobPreview: () => mt
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L9-L10)

```diff
-     RP(45539);
-     var AP = RP(1337),
+     var Lt = ht(64),
+       Rt = ht(1330),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L12-L28` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L11-L14) · [Before (L12-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L12-L28)

```diff
-       sP = RP(1442),
-       SP = RP(39917),
-       GP = RP(45524),
-       lP = RP(39930),
-       wP = RP(45545),
-       IP = RP(1536);
- 
-     function gP() {
-       const {
-         t: PP
-       } = (0, sP.A)();
-       return (0, IP.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
-         title: PP("achievements:unverifiedHint"),
-         children: PP("achievements:unverified")
-       })
- ... (1 more removed lines; see GitHub link above)
+       bt = ht(40461),
+       Ut = ht(37499),
+       Gt = ht(40430),
+       et = ht(1504);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L31-L83` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L17) · [Before (L31-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L31-L83)

```diff
-       let {
-         snapshot: JP
-       } = PP;
-       const {
-         t: RP,
-         selectedLanguage: AP
-       } = (0, sP.A)(), SP = AP.code, GP = (0, wP.e)(JP);
-       return (0, IP.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, IP.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === GP.length ? RP("achievements:creatorGamesEmpty") : RP("achievements:creatorGamesNotice")
-         }), GP.map((PP => (0, IP.jsxs)("section", {
-           className: fP()("AchievementCreatorGame", {
-             Current: PP.current
-           }),
- ... (37 more removed lines; see GitHub link above)
+       return Ut.j.openMob(tt)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L85-L86` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L19) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L85-L86)

```diff
- 
-     function yP(PP) {
+     const mt = (0, Lt.memo)((function(tt) {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L88` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L21-L24) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L88)

```diff
-         view: JP
+         mobType: pt,
+         variation: ht = null,
+         animation: Rt = Gt.j,
+         className: Ut
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L90-L122` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L26-L34) · [Before (L90-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L90-L122)

```diff
-       const {
-         t: RP,
-         selectedLanguage: AP
-       } = (0, sP.A)(), wP = null === JP.unlockedAt;
-       return (0, IP.jsxs)("div", {
-         className: fP()("AchievementRow", {
-           Locked: wP
-         }),
-         children: [(0, IP.jsx)(SP.b, {
-           className: "AchievementRowIcon",
-           scope: JP.scope,
-           id: JP.id,
-           locked: wP
-         }), (0, IP.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, IP.jsx)("span", {
- ... (17 more removed lines; see GitHub link above)
+       const mt = (0, Lt.useRef)(null),
+         Tt = (0, Lt.useMemo)((() => ({
+           mobType: pt,
+           variation: ht,
+           animation: Rt
+         })), [pt, ht, Rt]);
+       return (0, bt.d)(mt, kt, Tt), (0, et.jsx)("div", {
+         className: At()("MobPreview", Ut),
+         ref: mt
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L124` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L36) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L124)

```diff
-     }
+     }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L126` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L38) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L126)

```diff
-   45504: (PP, JP, RP) => {
+   40461: (tt, pt, ht) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L128-L129` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L40) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L128-L129)

```diff
-       d: () => lP,
-       e: () => GP
+       d: () => At
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L131-L138` → after: `L42-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L42-L43) · [Before (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L131-L138)

```diff
-     var AP = RP(4067),
-       fP = RP(1442),
-       sP = RP(39930),
-       SP = RP(1536);
- 
-     function GP(PP) {
-       return `AchievementDifficulty-${PP}`
-     }
+     var Lt = ht(64),
+       Rt = ht(5143);
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L140-L160` → after: `L45-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L45-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L45-L60) · [Before (L140-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L140-L160)

```diff
-     function lP(PP) {
-       let {
-         difficulty: JP,
-         labelShown: RP = !0
-       } = PP;
-       const {
-         t: lP
-       } = (0, fP.A)(), wP = AP.i.indexOf(JP) + 1;
-       return (0, SP.jsxs)("span", {
-         className: `AchievementDifficultyPips ${GP(JP)}`,
-         children: [(0, SP.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: AP.i.map(((PP, JP) => (0, SP.jsx)("span", {
-             className: JP < wP ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, PP)))
- ... (5 more removed lines; see GitHub link above)
+     function At(tt, pt, ht) {
+       const At = (0, Lt.useRef)(null),
+         {
+           width: bt,
+           height: Ut
+         } = (0, Rt.e)(tt);
+       (0, Lt.useEffect)((() => {
+         const ht = pt(tt.current);
+         return At.current = ht, () => {
+           ht.close(), At.current = null
+         }
+       }), [tt, pt]), (0, Lt.useEffect)((() => {
+         bt <= 0 || Ut <= 0 || At.current.resize(bt, Ut)
+       }), [bt, Ut]), (0, Lt.useEffect)((() => {
+         At.current.show(ht)
+       }), [ht])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L163` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L63) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L163)

```diff
-   39917: (PP, JP, RP) => {
+   40430: (tt, pt, ht) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L165` → after: `L65-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L65-L67) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L165)

```diff
-       b: () => xP
+       d: () => Tt,
+       h: () => mt,
+       j: () => Gt
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L167-L178` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L69-L70) · [Before (L167-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L167-L178)

```diff
-     var AP = RP(71),
-       fP = RP(1337),
-       sP = RP.n(fP),
-       SP = RP(39921),
-       GP = RP(4063),
-       lP = RP(4067);
-     const wP = new Map([
-       [lP.nb, () => RP.e(351).then((() => RP(55260))).then((PP => PP.default))]
-     ]);
-     var IP = RP(1706),
-       gP = RP(1536);
-     const jP = new Map;
+     var Lt = ht(40442),
+       Rt = ht(40437);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L180-L197` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L72-L78) · [Before (L180-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L180-L197)

```diff
-     function vP(PP) {
-       var JP;
-       const [RP, fP] = (0, AP.useState)(null);
-       return (0, AP.useEffect)((() => {
-         if (null === PP || jP.has(PP) || ! function(PP) {
-             return wP.has(PP)
-           }(PP)) return;
-         let JP = !0;
-         return async function(PP) {
-           const JP = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wP).get(PP);
-           return JP ? JP().catch((JP => (console.error(`Failed to load achievement art for ${PP}`, JP), null))) : null
-         }(PP).then((RP => {
-           null !== RP && (jP.set(PP, RP), JP && fP({
-             scope: PP,
-             art: RP
-           }))
- ... (2 more removed lines; see GitHub link above)
+     function At(tt, pt) {
+       let [ht, Lt, Rt] = tt;
+       return [0, .5, 1].map((tt => ({
+         timeFraction: tt,
+         rotation: {
+           LL: "catmull-rom-spline",
+           point: [ht, Lt, Rt + (.5 === tt ? pt : 0)]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L199` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L80) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L199)

```diff
-       }), [PP]), null === PP ? null : (null === RP || void 0 === RP ? void 0 : RP.scope) === PP ? RP.art : null !== (JP = jP.get(PP)) && void 0 !== JP ? JP : null
+       })))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L204-L257` → after: `L83-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L83-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L83-L110) · [Before (L204-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L204-L257)

```diff
-     function pP(PP) {
-       let {
-         src: JP,
-         silhouette: RP
-       } = PP;
-       const [fP] = (0, AP.useState)((() => zP++)), [sP, SP] = (0, AP.useState)(!1);
-       if (sP) return null;
-       const GP = `AchievementArtOutline${fP}${RP?"Silhouette":""}`;
-       return (0, gP.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
-         children: [(0, gP.jsxs)("filter", {
-           id: GP,
-           colorInterpolationFilters: "sRGB",
-           children: [(0, gP.jsx)("feComponentTransfer", {
-             in: RP ? "SourceAlpha" : "SourceGraphic",
- ... (38 more removed lines; see GitHub link above)
+     function bt(tt, pt, ht) {
+       return {
+         Sh: 3200,
+         loop: !0,
+         tL: {
+           Root: {
+             timeline: [0, .5, 1].map((tt => ({
+               timeFraction: tt,
+               position: {
+                 LL: "catmull-rom-spline",
+                 point: [0, .5 === tt ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((tt => ({
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L259-L260` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L112-L113) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L259-L260)

```diff
-         })]
-       })
+         }
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L262-L298` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L115-L120) · [Before (L262-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L262-L298)

```diff
-     const xP = (0, AP.memo)((function(PP) {
-       let {
-         scope: JP,
-         id: RP,
-         locked: AP,
-         hidden: fP = !1,
-         lockBadge: lP = !0,
-         className: wP
-       } = PP;
-       const jP = vP(fP ? null : JP),
-         yP = jP && Object.hasOwn(jP, RP) ? jP[RP] : null,
-         zP = fP ? null : function(PP, JP) {
-           var RP, AP;
-           return null !== (RP = null === (AP = SP.g.getDefinition((0, GP.d)(PP, JP))) || void 0 === AP ? void 0 : AP.category) && void 0 !== RP ? RP : null
-         }(JP, RP);
-       return (0, gP.jsxs)("span", {
- ... (21 more removed lines; see GitHub link above)
+     const Ut = bt([0, 0, 0], [0, 0, 0], .07),
+       Gt = (0, Rt.c)((0, Lt.e)(Ut), "mobIdle"),
+       et = bt([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       kt = bt([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       mt = (0, Rt.c)((0, Lt.e)(et), "gunReady"),
+       Tt = (0, Rt.c)((0, Lt.e)(kt), "gunAimed")
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L300` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L122) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L300)

```diff
-   45524: (PP, JP, RP) => {
+   37510: (tt, pt, ht) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L302` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L124) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L302)

```diff
-       b: () => GP
+       e: () => At
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L304-L344` → after: `L126-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L126-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L126-L144) · [Before (L304-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L304-L344)

```diff
-     var AP = RP(1337),
-       fP = RP.n(AP),
-       sP = RP(1442),
-       SP = RP(1536);
- 
-     function GP(PP) {
-       let {
-         value: JP,
-         target: RP,
-         compact: AP = !1
-       } = PP;
-       const {
-         t: GP,
-         selectedLanguage: lP
-       } = (0, sP.A)(), wP = GP("achievements:progress", {
-         value: JP.toLocaleString(lP.code),
- ... (25 more removed lines; see GitHub link above)
+     const Lt = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Rt = {
+         ...Lt,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       At = {
+         player: Lt,
+         store: Rt,
+         showcase: {
+           ...Rt,
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L346-L348` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L146-L149) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L346-L348)

```diff
-   57194: (PP, JP, RP) => {
-     RP.r(JP), RP.d(JP, {
-       default: () => kP
+   37503: (tt, pt, ht) => {
+     ht.d(pt, {
+       c: () => At,
+       g: () => et
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L350-L355` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L151-L152) · [Before (L350-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L350-L355)

```diff
-     var AP = RP(71),
-       fP = RP(445),
-       sP = RP(16),
-       SP = RP(45433),
-       GP = RP(2e3),
-       lP = RP(45440);
+     var Lt = ht(1901),
+       Rt = ht(37510);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L358-L366` → after: `L155-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L155-L158) · [Before (L358-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L358-L366)

```diff
-       switch (PP.kind) {
-         case "unlock":
-           return [PP.event.key];
-         case "moreUnlocks":
-           return PP.events.map((PP => PP.key));
-         case "backfill":
-           return PP.backfill.keys;
-         case "claimed":
-           return PP.claimed.keys
+       var pt;
+       return {
+         ...Rt.e.store,
+         yaw: Rt.e.store.yaw + (null !== (pt = Lt.b[tt].previewYaw) && void 0 !== pt ? pt : 0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L371-L377` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L163-L165) · [Before (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L371-L377)

```diff
-       return "moreUnlocks" === PP.kind && "moreUnlocks" === JP.kind ? {
-         kind: "moreUnlocks",
-         events: [...PP.events, ...JP.events]
-       } : "claimed" === PP.kind && "claimed" === JP.kind ? {
-         kind: "claimed",
-         claimed: (0, lP.c)(PP.claimed, JP.claimed)
-       } : null
+       tt instanceof Promise ? tt.then(pt).catch((tt => {
+         console.error("Couldn't open the preview", tt)
+       })) : pt(tt)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L379-L421` → after: `L167-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L167-L171) · [Before (L379-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L379-L421)

```diff
-     var gP = RP(2015),
-       jP = (RP(39906), RP(1337)),
-       vP = RP.n(jP),
-       yP = RP(151),
-       zP = RP(4063),
-       pP = RP(39921),
-       xP = RP(4067),
-       LP = RP(1442),
-       HP = RP(2789),
-       ZP = RP(2798),
-       nP = RP(45476),
-       DP = RP(45563),
-       TP = RP(45535),
-       hP = RP(39917),
-       aP = RP(45504),
-       YP = RP(39930),
- ... (27 more removed lines; see GitHub link above)
+     class Ut {
+       constructor(tt) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, bt(tt, (tt => {
+           this.closed ? tt.close() : (this.opened = tt, null !== this.size && tt.resize(this.size.width, this.size.height), null !== this.view && tt.show(this.view))
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L423-L464` → after: `L173-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L173-L175) · [Before (L423-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L423-L464)

```diff
-       const sP = (0, zP.i)(PP),
-         SP = pP.g.getDefinition(PP);
-       return sP && SP ? {
-         key: PP,
-         scope: sP.scope,
-         id: sP.name,
-         title: SP.title,
-         description: SP.description,
-         difficulty: (0, xP.R)(SP),
-         claimXp: (0, xP.hb)(SP),
-         reward: pP.g.getReward(PP),
-         creatorGameName: null,
-         companion: AP
-       } : (console.warn(`No achievement ${PP} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       show(tt) {
+         var pt;
+         this.view = tt, null === (pt = this.opened) || void 0 === pt || pt.show(tt)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L466-L508` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L177-L182) · [Before (L466-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L466-L508)

```diff
-       const GP = function(PP, JP, RP, AP) {
-           const fP = RP.filter((PP => AP.unclaimed.includes(PP.key)));
-           let sP = 0;
-           for (const lP of fP) sP += lP.claimXp;
-           const SP = PP => AP.rewardScopes.includes(PP.scope),
-             [GP] = fP;
-           if (1 === fP.length && GP.reward && !SP(GP)) return (0, YP.N)(PP, JP, sP, [GP.reward], GP.scope);
-           const wP = (0, lP.g)(fP.map((PP => SP(PP) ? PP.reward : null)));
-           return (0, YP.N)(PP, JP, sP, wP, null)
-         }(PP, JP, AP, fP),
-         wP = sP && null !== GP ? PP("achievements:toastToClaim", {
-           what: GP
-         }) : GP;
-       if ("backfill" === RP.kind) return {
-         name: (0, YP.K)(PP, JP, RP.backfill.scope, RP.backfill.keys),
-         happened: null,
- ... (27 more removed lines; see GitHub link above)
+       resize(tt, pt) {
+         var ht;
+         this.size = {
+           width: tt,
+           height: pt
+         }, null === (ht = this.opened) || void 0 === ht || ht.resize(tt, pt)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L510-L516` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L184-L186) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L510-L516)

```diff
-       return {
-         name: PP("achievements:toastMoreUnlocked", {
-           count: SP
-         }),
-         happened: null,
-         gains: wP,
-         description: null
+       close() {
+         var tt;
+         this.closed = !0, null === (tt = this.opened) || void 0 === tt || tt.close(), this.opened = null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L519-L606` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L189) · [Before (L519-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L519-L606)

```diff
- 
-     function oP(PP, JP) {
-       return "claimed" !== PP.kind && wP(PP).some((PP => JP.claimable.includes(PP)))
-     }
- 
-     function NP(PP) {
-       const JP = function(PP, JP) {
-         const RP = wP(PP).flatMap((PP => {
-           var RP;
-           return JP.claimable.includes(PP) && null !== (RP = mP(PP, JP)) && void 0 !== RP ? RP : []
-         }));
-         return RP.length > 0 ? OP(RP).key : null
-       }(PP, SP.achievementClientState.getSnapshot());
-       null !== JP && (0, DP.f)(JP), sP.e.set({
-         openEverythingMenuName: fP.B
-       })
- ... (72 more removed lines; see GitHub link above)
+     class Gt {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L608` → after: `L191-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L191-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L191-L198) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L608)

```diff
-         this.options = PP, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(tt).then((tt => tt.ready)), bt(tt, (tt => {
+           if (this.closed) tt.close();
+           else {
+             this.opened = tt, null !== this.size && tt.resize(...this.size);
+             for (const [pt, ht] of this.cosmetics) tt.setCosmetic(pt, ht);
+             null !== this.armour && tt.setArmour(this.armour), this.still && tt.setStill(!0), this.parked && tt.setParked(!0)
+           }
+         }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L610-L625` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L200-L201) · [Before (L610-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L610-L625)

```diff
-       attach(PP) {
-         const JP = [PP.onUnlock((PP => {
-           this.push(PP)
-         })), PP.onBackfill((PP => {
-           this.pushBackfill(PP)
-         })), PP.onClaimed((PP => {
-           this.pushClaimed(PP)
-         })), PP.subscribe((() => {
-           !0 === PP.getSnapshot().hidden && this.clear()
-         })), GP.i.addListener((() => {
-           this.scheduleFeed()
-         }))];
-         return () => {
-           for (const PP of JP) PP();
-           this.clear()
-         }
+       get dev() {
+         return this.opened.dev
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L627-L628` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L203-L205) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L627-L628)

```diff
-       setHeld(PP) {
-         this.isHeld = PP, this.feed()
+       isReady() {
+         var tt, pt;
+         return null !== (tt = null === (pt = this.opened) || void 0 === pt ? void 0 : pt.isReady()) && void 0 !== tt && tt
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L630-L631` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L207-L209) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L630-L631)

```diff
-       achievementsMenuOpened() {
-         this.pending = [], this.waiting = this.waiting.filter((PP => "claimed" === PP.kind)), GP.i.hideAchievements((PP => "claimed" !== PP.kind))
+       setCosmetic(tt, pt) {
+         var ht;
+         this.cosmetics.set(tt, pt), null === (ht = this.opened) || void 0 === ht || ht.setCosmetic(tt, pt)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L633-L636` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L211-L213) · [Before (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L633-L636)

```diff
-       push(PP) {
-         this.pending.push(PP), this.flushTimeout ??= setTimeout((() => {
-           this.flushTimeout = null, this.flush()
-         }), 250)
+       setNametag(tt) {
+         var pt;
+         null === (pt = this.opened) || void 0 === pt || pt.setNametag(tt)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L638-L642` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L215-L217) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L638-L642)

```diff
-       pushBackfill(PP) {
-         !this.options.isAchievementsMenuOpen() && PP.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "backfill",
-           backfill: PP
-         })
+       playEmote(tt) {
+         var pt;
+         null === (pt = this.opened) || void 0 === pt || pt.playEmote(tt)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L644-L648` → after: `L219-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L219-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L219-L221) · [Before (L644-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L644-L648)

```diff
-       pushClaimed(PP) {
-         PP.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "claimed",
-           claimed: PP
-         })
+       setArmour(tt) {
+         var pt;
+         this.armour = tt, null === (pt = this.opened) || void 0 === pt || pt.setArmour(tt)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L650-L651` → after: `L223-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L223-L225) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L650-L651)

```diff
-       clear() {
-         null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], GP.i.hideAchievements((() => !0))
+       setParked(tt) {
+         var pt;
+         this.parked = tt, null === (pt = this.opened) || void 0 === pt || pt.setParked(tt)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L653-L669` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L227-L229) · [Before (L653-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L653-L669)

```diff
-       flush() {
-         const PP = this.pending.filter((PP => {
-           var JP, RP, AP;
-           return this.options.isAnnounceable(PP.key) && (null === (JP = null === (RP = (AP = this.options).announcesUnlock) || void 0 === RP ? void 0 : RP.call(AP, PP.key)) || void 0 === JP || JP)
-         }));
-         if (this.pending = [], !this.options.isAchievementsMenuOpen())
-           for (const JP of PP) {
-             const PP = this.getCards(),
-               RP = PP.filter((PP => "unlock" === PP.kind)).length < 3 && !PP.some((PP => "moreUnlocks" === PP.kind));
-             this.enqueue(RP ? {
-               kind: "unlock",
-               event: JP
-             } : {
-               kind: "moreUnlocks",
-               events: [JP]
-             })
- ... (1 more removed lines; see GitHub link above)
+       setStill(tt) {
+         var pt;
+         this.still = tt, null === (pt = this.opened) || void 0 === pt || pt.setStill(tt)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L671-L672` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L231-L233) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L671-L672)

```diff
-       getCards() {
-         return [...this.getShownCards(), ...this.waiting]
+       setOrbit(tt) {
+         var pt;
+         null === (pt = this.opened) || void 0 === pt || pt.setOrbit(tt)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L674-L675` → after: `L235-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L235-L237) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L674-L675)

```diff
-       getShownCards() {
-         return GP.i.getToasts().flatMap((PP => "achievement" === PP.kind ? [PP.card] : []))
+       resetCamera() {
+         var tt;
+         null === (tt = this.opened) || void 0 === tt || tt.resetCamera()
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L677-L682` → after: `L239-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e...build/preprod.bloxd.io/8wx45.6e265ffb#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/8wx45.6e265ffb/bundles/preprod.bloxd.io/chunks/js/256.js#L239-L241) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0eadfb5eaf8a623e84f4db23d902c43070d3ac3e/bundles/preprod.bloxd.io/chunks/js/256.js#L677-L682)

```diff
-       enqueue(PP) {
-         for (const [JP, RP] of this.waiting.entries()) {
-           const AP = IP(RP, PP);
-           if (AP) return void(this.waiting[JP] = AP)
-         }
-         this.waiting.push(PP), this.feed()
+       async untilDrawn(tt) {
+         var pt;
+         await this.ready, await (null === (pt = this.opened) || void 0 === pt ? void 0 : pt.untilDrawn(tt))
```
