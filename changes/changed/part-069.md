# Changed — Bundle Modifications Report (Part 069 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `69 / 129` (**296** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 068](part-068.md) · [Part 070 →](part-070.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/368.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/368.js` (79 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64)

#### 76. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2059-L2070` → after: `L1720-L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1720-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1720-L1751) · [Before (L2059-L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L2059-L2070)

```diff
-             if (this.cursor.from > UU) {
-               this.to = this.cursor.from, this.endSide = this.cursor.startSide;
-               break
-             } {
-               let UU = this.cursor.value;
-               if (UU.point) {
-                 if (!(jU && this.cursor.to == this.to && this.cursor.from < this.cursor.to)) {
-                   this.point = UU, this.pointFrom = this.cursor.from, this.pointRank = this.cursor.rank, this.to = this.cursor.to, this.endSide = UU.endSide, this.cursor.next(), this.forward(this.to, this.endSide);
-                   break
-                 }
-                 this.cursor.next()
-               } else this.addActive(eU), this.cursor.next()
+             const qe = IN(null !== Me && void 0 !== Me ? Me : Ve.c);
+             ye.has(qe) ? ye.set(qe, Ne || "\n") : (ye.set(qe, Ne || "\n"), Ye.push(qe)), ye.set("/node_modules/@bloxd/index.d.ts", Qe.default), Ye.push("/node_modules/@bloxd/index.d.ts");
+             for (const Pe of Object.values(de.f)) {
+               ye.set(Pe.typesVfsPath, Pe.types), Ye.push(Pe.typesVfsPath);
+               for (const [ee, Ne] of Object.entries(Pe.files)) {
+                 const Me = `/plugin-preview/${Pe.name}/${ee}`;
+                 ye.set(Me, Ne || "\n"), Ye.push(Me)
+               }
+             }
+           } else ye.set(fN, Ne || "\n"), Ye.push(fN);
+           ye.set("/globals.d.ts", ee ? se.d : le.e), ye.set("/lib.d.ts", xe.c), Ye.push("/globals.d.ts", "/lib.d.ts");
+           const te = Le.e(ye),
+             Re = Le.i(te, Ye, he(), qe);
+           xP({
+             eR: Re,
+             fsMap: ye
+ ... (16 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2073-L2085` → after: `L1780-L1791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1780-L1791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1780-L1791) · [Before (L2073-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L2073-L2085)

```diff
-         }
-         if (eU) {
-           this.openStart = 0;
-           for (let jU = eU.length - 1; jU >= 0 && eU[jU] < UU; jU--) this.openStart++
-         }
-       }
-       activeForPoint(UU) {
-         if (!this.active.length) return this.active;
-         let jU = [];
-         for (let eU = this.active.length - 1; eU >= 0 && !(this.activeRank[eU] < this.pointRank); eU--)(this.activeTo[eU] > UU || this.activeTo[eU] == UU && this.active[eU].endSide >= this.point.endSide) && jU.push(this.active[eU]);
-         return jU.reverse()
-       }
-       openEnd(UU) {
+         }), !0
+       })), () => {
+         uP.current = null, VP.current = null, qP(null)
+       })), [qP, eP]);
+       const AP = Pe ? eP ? null : null !== ae && void 0 !== ae ? ae : Ve.c : cP.d,
+         nP = yP(uP, AP);
+       lP(uP, me), (0, Ze.i)("FormatCode", (() => {
+         if (!QP || !uP.current || eP) return;
+         const {
+           eR: ee,
+           fsMap: Ne
+         } = QP, Me = ee.getSourceFile(pP).getFullText();
```

#### 78. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2087` → after: `L1793-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R1793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L1793-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L1793-L2068) · [Before (L2087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L2087)

```diff
-         for (let eU = this.activeTo.length - 1; eU >= 0 && this.activeTo[eU] > UU; eU--) jU++;
+         if (Pe && ce)
+           for (const [Pe, te] of Object.entries(ce)) Pe !== (null !== ae && void 0 !== ae ? ae : Ve.c) && (qe += te.length);
+         const ye = function(ee, Pe, Ne, Me, qe) {
+           const ye = ee.languageService.getFormattingEditsForDocument(Me, eM);
+           if (!ye.length) return Ke.e.error("Code is already formatted.");
+           ye.sort(((ee, Pe) => Pe.span.start - ee.span.start));
+           let Ye = ee.getSourceFile(Me).getFullText();
+           for (const te of ye) Ye = Ye.slice(0, te.span.start) + te.ft + Ye.slice(te.span.start + te.span.length);
+           return Ye !== (Ne ? (0, Se.m)(Ye, qe) : (0, Se.l)(Ye)) ? Ke.e.error("Formatting the code will go beyond the character limit.") : Ke.e.value(Ye)
+         }(ee, 0, Pe, pP, qe);
+         if (ye.isError()) return void me({
+           message: ye.asError().message,
+           type: "warning"
+         });
+         const Ye = ye.getValue();
+         Ye && (uP.current.dispatch({
+ ... (260 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/368.js` (Changed code · before: `L2089-L2145` → after: `L2070-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64R2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ba02bb412f36205b2b7debb23a1215228868262cb2b8d05ac7ea56f146fce64) · [After (L2070-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/368.js#L2070-L2088) · [Before (L2089-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/368.js#L2089-L2145)

```diff
-       }
-     }
- 
-     function Mj(UU, jU, eU, nU, FU, OU) {
-       UU.goto(jU), eU.goto(nU);
-       let pU = nU + FU,
-         KU = nU,
-         TU = nU - jU,
-         wU = !!OU.boundChange;
-       for (let qU = !1;;) {
-         let jU = UU.to + TU - eU.to,
-           nU = jU || UU.endSide - eU.endSide,
-           FU = nU < 0 ? UU.to + TU : eU.to,
-           uU = Math.min(FU, pU);
-         if (UU.point || eU.point ? (UU.point && eU.point && hj(UU.point, eU.point) && xj(UU.activeForPoint(UU.to), eU.activeForPoint(eU.to)) || OU.comparePoint(KU, uU, UU.point, eU.point), qU = !1) : (qU && OU.boundChange(KU), uU > KU && !xj(UU.active, eU.active) && OU.compareRan … [truncated]
-         KU = FU, nU <= 0 && UU.next(), nU >= 0 && eU.next()
- ... (41 more removed lines; see GitHub link above)
+       }), [Pe, QP, Ce, RP, LP, pP, ae, eP, PP, Re, YP, tP, zP, WP, DP, sP]);
+       if (!QP || !ie && !eP) return (0, wN.jsx)("div", {
+         className: "CodeEditorContent",
+         children: (0, wN.jsx)(Xe.b, {})
+       });
+       const EP = eP ? `plugin-${eP}-${null!==PP&&void 0!==PP?PP:"index.ts"}` : ie ? `collab-${ie.clientID}` : `local-${Pe}`;
+       return (0, wN.jsx)(ye.m, {
+         value: eP ? null !== NP && void 0 !== NP ? NP : "" : Ne,
+         onChange: te,
+         extensions: UP,
+         className: "CodeEditorContent",
+         theme: fe ? OP : "dark",
+         editable: Re && !eP,
+         basicSetup: NM,
+         onCreateEditor: ee => {
+           var Pe;
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/369.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/369.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c)

#### 1. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L4)

```diff
-   55825: (UU, jU, eU) => {
+   55056: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6` → after: `L6-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L6-L256) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6)

```diff
-       e: () => nU
+       d: () => pP,
+       e: () => jP,
+       i: () => XP,
+       j: () => le,
+       m: () => AP,
+       p: () => se,
+       r: () => RP
+     });
+     var Me = Ne(55060),
+       qe = Ne(55064),
+       ye = Ne(55088);
+     class Ye {
+       constructor(ee, Pe, Ne, Me) {
+         this.state = ee, this.pos = Pe, this.explicit = Ne, this.view = Me, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(ee) {
+ ... (235 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6362` → after: `L259-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L259-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L259-L1275) · [Before (L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6362)

```diff
- declare var RegExp: RegExpConstructor;
+     function Se(ee, Pe) {
+       return ee ? Pe ? ee + " " + Pe : ee : Pe
+     }
+ 
+     function Ze(ee, Pe, Ne, Me, ye, Ye) {
+       let te, le, se = ee.textDirection == qe.e.RTL,
+         Qe = se,
+         xe = !1,
+         Re = "top",
+         Le = Pe.left - ye.left,
+         me = ye.right - Pe.right,
+         he = Me.right - Me.left,
+         ue = Me.bottom - Me.top;
+       if (Qe && Le < Math.min(he, me) ? Qe = !1 : !Qe && me < Math.min(he, Le) && (Qe = !0), he <= (Qe ? Le : me)) te = Math.max(ye.top, Math.min(Ne.top, ye.bottom - ue)) - Pe.top, le = Math.min(400, Qe ? Le : me);
+       else {
+         xe = !0, le = Math.min(400, (se ? Pe.right : ye.right - Pe.left) - 30);
+ ... (1001 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6364` → after: `L1277-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR1277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L1277-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L1277-L4026) · [Before (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6364)

```diff
- declare var Error: ErrorConstructor;
+     function XP() {
+       return [ZP, HP]
+     }
+     const dP = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";
+ 
+     function VP(ee) {
+       for (let Pe = 0; Pe < 16; Pe += 2)
+         if (dP.charCodeAt(Pe) == ee) return dP.charAt(Pe + 1);
+       return (0, Me.kb)(ee < 128 ? ee : ee + 1)
+     }
+ 
+     function FP(ee, Pe) {
+       return ee.languageDataAt("closeBrackets", Pe)[0] || mP
+     }
+     const SP = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
+       ZP = qe.i.inputHandler.of(((ee, Pe, Ne, qe) => {
+ ... (2734 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6366-L6369` → after: `L4028-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4028-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L4028-L4737) · [Before (L6366-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6366-L6369)

```diff
- /**
-  * An intrinsic object that provides functions to convert JavaScript values to and from the JavaScript Object Notation (JSON) format.
-  */
- declare var JSON: JSON;
+     function qP(ee, Pe) {
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pe,
+         Me = !1;
+       return ee.between(Pe, Ne, ((ee, qe) => {
+         ee < Ne && qe > Pe && (Me = !0)
+       })), Me ? ee.update({
+         filterFrom: Pe,
+         filterTo: Ne,
+         filter: (ee, Me) => ee >= Ne || Me <= Pe
+       }) : ee
+     }
+ 
+     function yP(ee, Pe, Ne) {
+       var Me;
+       let qe = null;
+       return null === (Me = ee.field(MP, !1)) || void 0 === Me || Me.between(Pe, Ne, ((ee, Pe) => {
+ ... (694 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6371` → after: `L4739-L4865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4739-L4865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L4739-L4865) · [Before (L6371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6371)

```diff
- declare var Array: ArrayConstructor;
+     function ue(ee, Pe, Ne) {
+       let Me, {
+           diagnostics: qe
+         } = ee.state.field(me),
+         ye = -1,
+         Ye = -1;
+       qe.between(Pe - (Ne < 0 ? 1 : 0), Pe + (Ne > 0 ? 1 : 0), ((ee, qe, te) => {
+         let {
+           spec: le
+         } = te;
+         if (Pe >= ee && Pe <= qe && (ee == qe || (Pe > ee || Ne > 0) && (Pe < qe || Ne < 0))) return Me = le.diagnostics, ye = ee, Ye = qe, !1
+       }));
+       let te = ee.state.facet(Fe).tooltipFilter;
+       return Me && te && (Me = te(Me, ee.state)), Me ? {
+         pos: ye,
+         end: Ye,
+ ... (111 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6373` → after: `L4867-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR4867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L4867-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L4867-L5201) · [Before (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6373)

```diff
- declare var ArrayBuffer: ArrayBufferConstructor;
+     function Se(ee, Pe) {
+       return ee ? Pe ? (Ne, Me) => Pe(ee(Ne, Me), Me) : ee : Pe
+     }
+ 
+     function Ze(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       return [Fe.of({
+         source: ee,
+         config: Pe
+       }), Ve, ne]
+     }
+ 
+     function je(ee) {
+       let Pe = [];
+       if (ee) ee: for (let {
+           name: Ne
+ ... (319 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6375` → after: `L5203-L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L5203-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L5203-L6281) · [Before (L6375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6375)

```diff
- declare var Int8Array: Int8ArrayConstructor;
+     function pe(ee) {
+       return "error" == ee ? 4 : "warning" == ee ? 3 : "info" == ee ? 2 : 1
+     }
+ 
+     function Ae(ee) {
+       let Pe = "hint",
+         Ne = 1;
+       for (let Me of ee) {
+         let ee = pe(Me.severity);
+         ee > Ne && (Ne = ee, Pe = Me.severity)
+       }
+       return Pe
+     }
+     Me.j;
+     const ne = [me, Me.i.IP.compute([me], (ee => {
+       let {
+ ... (1063 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6377` → after: `L6283-L7985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L6283-L7985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L6283-L7985) · [Before (L6377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6377)

```diff
- declare var Uint8Array: Uint8ArrayConstructor;
+     function je(ee, Pe) {
+       for (let Ne in ee) "class" == Ne && Pe.class ? Pe.class += " " + ee.class : "style" == Ne && Pe.style ? Pe.style += ";" + ee.style : Pe[Ne] = ee[Ne];
+       return Pe
+     }
+     const Ke = Object.create(null);
+ 
+     function ze(ee, Pe, Ne) {
+       if (ee == Pe) return !0;
+       ee || (ee = Ke), Pe || (Pe = Ke);
+       let Me = Object.keys(ee),
+         qe = Object.keys(Pe);
+       if (Me.length - (Ne && Me.indexOf(Ne) > -1 ? 1 : 0) != qe.length - (Ne && qe.indexOf(Ne) > -1 ? 1 : 0)) return !1;
+       for (let ye of Me)
+         if (ye != Ne && (-1 == qe.indexOf(ye) || ee[ye] !== Pe[ye])) return !1;
+       return !0
+     }
+ ... (1687 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6379` → after: `L7987-L10579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR7987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L7987-L10579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L7987-L10579) · [Before (L6379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6379)

```diff
- declare var Int16Array: Int16ArrayConstructor;
+     function pN(ee) {
+       let Pe = RN.get(ee);
+       return Pe && Pe.setDOM(ee.cloneNode()), ee
+     }
+     class AN extends De {
+       constructor(ee) {
+         super(), this.tag = ee
+       }
+       eq(ee) {
+         return ee.tag == this.tag
+       }
+       toDOM() {
+         return document.createElement(this.tag)
+       }
+       updateDOM(ee) {
+         return ee.nodeName.toLowerCase() == this.tag
+ ... (2577 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6381` → after: `L10581-L12229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR10581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L10581-L12229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L10581-L12229) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6381)

```diff
- declare var Uint16Array: Uint16ArrayConstructor;
+     function lq(ee) {
+       let Pe = ee.facet(eN).filter((ee => "function" != typeof ee)),
+         Ne = ee.facet(NN).filter((ee => "function" != typeof ee));
+       return Ne.length && Pe.push(Me.H.join(Ne)), Pe
+     }
+     class sq {
+       constructor(ee, Pe, Ne) {
+         let Me = 0,
+           qe = 0,
+           ye = 0;
+         this.viewports = Ne.map((Ne => {
+           let {
+             from: qe,
+             to: ye
+           } = Ne, Ye = Pe.lineAt(qe, oM.ByPos, ee, 0, 0).top, te = Pe.lineAt(ye, oM.ByPos, ee, 0, 0).bottom;
+           return Me += te - Ye, {
+ ... (1633 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6383` → after: `L12231-L12264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR12231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L12231-L12264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L12231-L12264) · [Before (L6383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6383)

```diff
- declare var Int32Array: Int32ArrayConstructor;
+     function Oq() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [iq.of(ee), aq, ey, Py, oP.of(!0)]
+     }
+ 
+     function cq(ee) {
+       return ee.startState.facet(iq) != ee.state.facet(iq)
+     }
+     const aq = Iq({
+       above: !0,
+       markers(ee) {
+         let {
+           state: Pe
+         } = ee, Ne = Pe.facet(iq), qe = [];
+         for (let ye of Pe.selection.FR) {
+           let Ye = ye == Pe.selection.main;
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6385` → after: `L12266-L12515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR12266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L12266-L12515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L12266-L12515) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6385)

```diff
- declare var Uint32Array: Uint32ArrayConstructor;
+     function bq(ee, Pe) {
+       Pe.style.animationDuration = ee.facet(iq).cursorBlinkRate + "ms"
+     }
+     const ey = Iq({
+         above: !1,
+         markers(ee) {
+           let Pe = [],
+             {
+               main: Ne,
+               FR: qe
+             } = ee.state.selection;
+           for (let Me of qe)
+             if (!Me.empty)
+               for (let Ne of Gq.forRange(ee, "cm-selectionBackground", Me)) Pe.push(Ne);
+           if (Ze.ios && !Ne.empty && ee.state.facet(iq).iosSelectionHandles) {
+             for (let qe of Gq.forRange(ee, "cm-selectionHandle cm-selectionHandle-start", Me.q.cursor(Ne.from, 1))) Pe.push(qe);
+ ... (234 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6387` → after: `L12517-L13313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR12517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L12517-L13313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L12517-L13313) · [Before (L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6387)

```diff
- declare var Float32Array: Float32ArrayConstructor;
+     function Ly() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return [Ry.of(ee), my || (my = OP.fromClass(class {
+         constructor(ee) {
+           this.view = ee, this.IP = ve.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ee.state.facet(Ry)), this.IP = this.decorator.createDeco(ee)
+         }
+         makeDecorator(ee) {
+           return new ty({
+             regexp: ee.specialChars,
+             decoration: (Pe, Ne, qe) => {
+               let {
+                 doc: ye
+               } = Ne.state, Ye = (0, Me.W)(Pe[0], 0);
+               if (9 == Ye) {
+                 let ee = ye.lineAt(qe),
+                   Pe = Ne.state.tabSize,
+ ... (781 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6389` → after: `L13315-L13398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR13315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L13315-L13398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L13315-L13398) · [Before (L6389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6389)

```diff
- declare var Float64Array: Float64ArrayConstructor;
+     function Oy(ee, Pe) {
+       let Ne = ee.plugin(cy),
+         Me = Ne ? Ne.specs.indexOf(Pe) : -1;
+       return Me > -1 ? Ne.panels[Me] : null
+     }
+     const cy = OP.fromClass(class {
+       constructor(ee) {
+         this.input = ee.state.facet(eY), this.specs = this.input.filter((ee => ee)), this.panels = this.specs.map((Pe => Pe(ee)));
+         let Pe = ee.state.facet(iy);
+         this.top = new ay(ee, !0, Pe.topContainer), this.bottom = new ay(ee, !1, Pe.bottomContainer), this.top.sync(this.panels.filter((ee => ee.top))), this.bottom.sync(this.panels.filter((ee => !ee.top)));
+         for (let Ne of this.panels) Ne.dom.classList.add("cm-panel"), Ne.mount && Ne.mount()
+       }
+       update(ee) {
+         let Pe = ee.state.facet(iy);
+         this.top.container != Pe.topContainer && (this.top.sync([]), this.top = new ay(ee.view, !0, Pe.topContainer)), this.bottom.container != Pe.bottomContainer && (this.bottom.sync([]), this.bottom = new ay(ee.view, !1, Pe.bottomContainer)), this.top.syncClasses(), this.bottom … [truncated]
+         let Ne = ee.state.facet(eY);
+ ... (68 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6391-L6395` → after: `L13400-L13505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR13400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L13400-L13505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L13400-L13505) · [Before (L6391-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6391-L6395)

```diff
- /**
-  * Evaluates JavaScript code and executes it.
-  * @param x A String value that contains valid JavaScript code.
-  */
- declare function eval(x: string): any;
+     function PY(ee, Pe) {
+       let Ne, qe = new Promise((ee => Ne = ee)),
+         ye = ee => function(ee, Pe, Ne) {
+           let Me = Pe.content ? Pe.content(ee, (() => Ye(null))) : null;
+           if (!Me) {
+             if (Me = (0, xe.e)("form"), Pe.input) {
+               let ee = (0, xe.e)("input", Pe.input);
+               /^(text|password|number|email|tel|url)$/.test(ee.type) && ee.classList.add("cm-textfield"), ee.name || (ee.name = "input"), Me.appendChild((0, xe.e)("label", (Pe.label || "") + ": ", ee))
+             } else Me.appendChild(document.createTextNode(Pe.label || ""));
+             Me.appendChild(document.createTextNode(" ")), Me.appendChild((0, xe.e)("button", {
+               class: "cm-button",
+               type: "submit"
+             }, Pe.submitLabel || "OK"))
+           }
+           let qe = "FORM" == Me.nodeName ? [Me] : Me.querySelectorAll("form");
+           for (let te = 0; te < qe.length; te++) {
+ ... (90 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6397-L6402` → after: `L13507-L13594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR13507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L13507-L13594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L13507-L13594) · [Before (L6397-L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6397-L6402)

```diff
- interface ErrorConstructor {
-     /**
-      * Indicates whether the argument provided is a built-in Error instance or not.
-      */
-     isError(error: unknown): error is Error;
- }
+     function RY(ee) {
+       let Pe = [LY];
+       return ee && !1 === ee.fixed && Pe.push(xY.of(!0)), Pe
+     }
+     const LY = OP.fromClass(class {
+       constructor(ee) {
+         this.view = ee, this.domAfter = null, this.prevViewport = ee.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.vi … [truncated]
+         for (let Pe of this.gutters) "after" == Pe.config.side ? this.getDOMAfter().appendChild(Pe.dom) : this.dom.appendChild(Pe.dom);
+         this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ee.scrollDOM.insertBefore(this.dom, ee.contentDOM)
+       }
+       getDOMAfter() {
+         return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domA … [truncated]
+       }
+       update(ee) {
+         if (this.updateGutters(ee)) {
+           let Pe = this.prevViewport,
+ ... (72 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6404-L6410` → after: `L13596-L17140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR13596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L13596-L17140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L13596-L17140) · [Before (L6404-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6404-L6410)

```diff
- interface Math {
-     /**
-      * Returns the nearest half precision float representation of a number.
-      * @param x A numeric expression.
-      */
-     f16round(x: number): number;
- }`
+     function mY(ee) {
+       return Array.isArray(ee) ? ee : [ee]
+     }
+ 
+     function hY(ee, Pe, Ne) {
+       for (; ee.value && ee.from <= Ne;) ee.from == Ne && Pe.push(ee.value), ee.next()
+     }
+     class uY {
+       constructor(ee, Pe, Ne) {
+         this.gutter = ee, this.height = Ne, this.i = 0, this.cursor = Me.H.iter(ee.markers, Pe.from)
+       }
+       addElement(ee, Pe, Ne) {
+         let {
+           gutter: Me
+         } = this, qe = (Pe.top - this.height) / ee.scaleY, ye = Pe.height / ee.scaleY;
+         if (this.i == Me.elements.length) {
+ ... (3529 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6412` → after: `L17142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR17142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L17142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L17142) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6412)

```diff
-   55821: (UU, jU, eU) => {
+   55072: (ee, Pe, Ne) => {
```

#### 20. `bundles/bloxd.io/chunks/js/369.js` (Changed code · before: `L6416-L7448` → after: `L17146-L17228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10cR17146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26e88cbad815a57c272a2108899e812b4f2f9b5b6016cfc0a39edafc6fbcb10c) · [After (L17146-L17228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/369.js#L17146-L17228) · [Before (L6416-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/369.js#L6416-L7448)

```diff
-     const nU = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (1017 more removed lines; see GitHub link above)
+     const Me = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
+       qe = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
+       ye = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
+     class Ye {
+       constructor(ee, Pe) {
+         this.rules = [];
+         let {
+           finish: Ne
+         } = Pe || {};
+ 
+         function Me(ee) {
+           return /^@/.test(ee) ? [ee] : ee.split(/,\s*/)
+         }
+ 
+         function qe(ee, Pe, ye, Ye) {
+           let te = [],
+ ... (67 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/370.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/370.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4)

#### 1. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L9` → after: `L4-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L4-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L4-L1309) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L4-L9)

```diff
-   55833: (UU, jU, eU) => {
-     function nU() {
-       return nU = Object.assign ? Object.assign.bind() : function(UU) {
-         for (var jU = 1; jU < arguments.length; jU++) {
-           var eU = arguments[jU];
-           for (var nU in eU)({}).hasOwnProperty.call(eU, nU) && (UU[nU] = eU[nU])
+   55060: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => XP,
+       i: () => ve,
+       ChangeSet: () => pe,
+       m: () => DP,
+       q: () => ge,
+       u: () => AP,
+       y: () => Be,
+       B: () => Je,
+       D: () => qP,
+       H: () => gP,
+       E: () => GP,
+       I: () => UP,
+       L: () => FP,
+       M: () => ae,
+ ... (1290 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L12` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1312) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L12)

```diff
-       }, nU.apply(null, arguments)
+       }
```

#### 3. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L14-L18` → after: `L1314-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1314-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1314-L1439) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L14-L18)

```diff
-     eU.d(jU, {
-       d: () => AU,
-       g: () => KU
-     });
-     var FU = !1;
+     FP.reconfigure = FP.define(), FP.appendConfig = FP.define();
+     class SP {
+       constructor(ee, Pe, Ne, Me, qe, ye) {
+         this.startState = ee, this.changes = Pe, this.selection = Ne, this.effects = Me, this.annotations = qe, this.scrollIntoView = ye, this._doc = null, this._state = null, Ne && Ge(Ne, Pe.newLength), qe.some((ee => ee.type == SP.time)) || (this.annotations = qe.concat(SP.time … [truncated]
+       }
+       static create(ee, Pe, Ne, Me, qe, ye) {
+         return new SP(ee, Pe, Ne, Me, qe, ye)
+       }
+       get newDoc() {
+         return this._doc || (this._doc = this.changes.apply(this.startState.doc))
+       }
+       get newSelection() {
+         return this.selection || this.startState.selection.map(this.changes)
+       }
+       get state() {
+         return this._state || this.startState.applyTransaction(this), this._state
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L20` → after: `L1441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1441) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L20)

```diff
-       FU = "undefined" !== typeof localStorage
+       vP = new RegExp("[\\p{Alphabetic}\\p{Number}_]", "u")
```

#### 5. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L22-L87` → after: `L1443-L1457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1443-L1457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1443-L1457) · [Before (L22-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L22-L87)

```diff
-     var OU = "undefined" !== typeof process,
-       pU = FU && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || OU && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(UU) {
-         return ""
-       };
- 
-     function KU(UU, jU, eU, FU, OU) {
-       void 0 === FU && (FU = {});
-       var pU = nU({}, qU(eU), FU),
- ... (50 more removed lines; see GitHub link above)
+ 
+     function pP(ee) {
+       return Pe => {
+         if (!/\S/.test(Pe)) return DP.Space;
+         if (function(ee) {
+             if (vP) return vP.test(ee);
+             for (let Pe = 0; Pe < ee.length; Pe++) {
+               let Ne = ee[Pe];
+               if (/\w/.test(Ne) || Ne > "\x80" && (Ne.toUpperCase() != Ne.toLowerCase() || JP.test(Ne))) return !0
+             }
+             return !1
+           }(Pe)) return DP.Word;
+         for (let Ne = 0; Ne < ee.length; Ne++)
+           if (Pe.indexOf(ee[Ne]) > -1) return DP.Word;
+         return DP.Other
```

#### 6. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L89-L114` → after: `L1459-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1459-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1459-L1613) · [Before (L89-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L89-L114)

```diff
-       return {
-         name: "vfs",
-         sys: UU,
-         languageService: AU,
-         getSourceFile: function(UU) {
-           var jU;
-           return null == (jU = AU.getProgram()) ? void 0 : jU.getSourceFile(UU)
-         },
-         createFile: function(UU, jU) {
-           wU(eU.createSourceFile(UU, jU, pU.target, !1))
-         },
-         updateFile: function(UU, jU, nU) {
-           var FU = AU.getProgram().getSourceFile(UU);
-           if (!FU) throw new Error("Did not find a source file for " + UU);
-           var OU = FU.text,
-             pU = null != nU ? nU : eU.createTextSpan(0, OU.length),
- ... (10 more removed lines; see GitHub link above)
+     }
+     class AP {
+       constructor(ee, Pe, Ne, Me, qe, ye) {
+         this.config = ee, this.doc = Pe, this.selection = Ne, this.values = Me, this.status = ee.statusTemplate.slice(), this.computeSlot = qe, ye && (ye._state = this);
+         for (let Ye = 0; Ye < this.config.dynamicSlots.length; Ye++) sP(this, Ye << 1);
+         this.computeSlot = null
+       }
+       field(ee) {
+         let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Ne = this.config.address[ee.id];
+         if (null != Ne) return sP(this, Ne), QP(this, Ne);
+         if (Pe) throw new RangeError("Field is not present in this state")
+       }
+       update() {
+         for (var ee = arguments.length, Pe = new Array(ee), Ne = 0; Ne < ee; Ne++) Pe[Ne] = arguments[Ne];
+         return zP(this, Pe, !0)
+ ... (139 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L119-L120` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1624-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1624-L1657) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L119-L120)

```diff
-     function TU(UU) {
-       throw new Error("Method '" + UU + "' is not implemented.")
+     function nP(ee, Pe) {
+       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         Me = {};
+       for (let qe of ee)
+         for (let ee of Object.keys(qe)) {
+           let Pe = qe[ee],
+             ye = Me[ee];
+           if (void 0 === ye) Me[ee] = Pe;
+           else if (ye === Pe || void 0 === Pe);
+           else {
+             if (!Object.hasOwnProperty.call(Ne, ee)) throw new Error("Config merge conflict for field " + ee);
+             Me[ee] = Ne[ee](ye, Pe)
+           }
+         }
+       for (let qe in Pe) void 0 === Me[qe] && (Me[qe] = Pe[qe]);
+       return Me
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L124-L128` → after: `L1661-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1661-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1661-L1669) · [Before (L124-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L124-L128)

```diff
-       return function() {
-         for (var eU = arguments.length, nU = new Array(eU), FU = 0; FU < eU; FU++) nU[FU] = arguments[FU];
-         var OU = jU.apply(void 0, nU),
-           KU = "string" === typeof OU ? OU.slice(0, 80) + "..." : OU;
-         return pU.apply(void 0, ["> " + UU].concat(nU)), pU("< " + KU), OU
+       return ee == Pe || ee.constructor == Pe.constructor && ee.eq(Pe)
+     }
+     UP.prototype.startSide = UP.prototype.endSide = 0, UP.prototype.point = !1, UP.prototype.mapMode = Je.TrackDel;
+     class EP {
+       constructor(ee, Pe, Ne) {
+         this.from = ee, this.to = Pe, this.value = Ne
+       }
+       static create(ee, Pe, Ne) {
+         return new EP(ee, Pe, Ne)
```

#### 9. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L150-L195` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1673-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1673-L1846) · [Before (L150-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L150-L195)

```diff
-     function AU(UU) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return TU("createDirectory")
-         },
-         directoryExists: wU("directoryExists", (function(jU) {
-           return Array.from(UU.keys()).some((function(UU) {
-             return UU.startsWith(jU)
-           }))
-         })),
-         exit: function() {
-           return TU("exit")
-         },
-         fileExists: wU("fileExists", (function(jU) {
-           return UU.has(jU) || UU.has(uU(jU))
- ... (30 more removed lines; see GitHub link above)
+     function TP(ee, Pe) {
+       return ee.from - Pe.from || ee.value.startSide - Pe.value.startSide
+     }
+     class oP {
+       constructor(ee, Pe, Ne, Me) {
+         this.from = ee, this.to = Pe, this.value = Ne, this.ENe = Me
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(ee, Pe, Ne) {
+         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           qe = Ne ? this.to : this.from;
+         for (let ye = Me, Ye = qe.length;;) {
+           if (ye == Ye) return ye;
+           let Me = ye + Ye >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/370.js` (Changed code · before: `L201-L218` → after: `L1904-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4R1904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-095ae5a3794818e74a3cb0d7490cb515c2059385e1c54a193e3af5979e5654b4) · [After (L1904-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/370.js#L1904-L1954) · [Before (L201-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/370.js#L201-L218)

```diff
-       var FU = new Map;
-       return {
-         compilerHost: nU({}, UU, {
-           getCanonicalFileName: function(UU) {
-             return UU
-           },
-           getDefaultLibFileName: function() {
-             return "/" + eU.getDefaultLibFileName(jU)
-           },
-           getNewLine: function() {
-             return UU.newLine
-           },
-           getSourceFile: function(nU, OU) {
-             var pU, KU;
-             return FU.get(nU) || (KU = eU.createSourceFile(nU, UU.readFile(nU), null != (pU = null != OU ? OU : jU.target) ? pU : qU(eU).target, !1), FU.set(KU.fileName, KU), KU)
-           },
- ... (2 more removed lines; see GitHub link above)
+       let Me = new Map;
+       for (let ye of ee)
+         for (let ee = 0; ee < ye.chunk.length; ee++) ye.chunk[ee].ENe <= 0 && Me.set(ye.chunk[ee], ye.chunkPos[ee]);
+       let qe = new Set;
+       for (let ye of Pe)
+         for (let ee = 0; ee < ye.chunk.length; ee++) {
+           let Pe = Me.get(ye.chunk[ee]);
+           null == Pe || (Ne ? Ne.mapPos(Pe) : Pe) != ye.chunkPos[ee] || (null === Ne || void 0 === Ne ? void 0 : Ne.touchesRange(Pe, Pe + ye.chunk[ee].length)) || qe.add(ye.chunk[ee])
+         }
+       return qe
+     }
+     class BP {
+       constructor(ee, Pe, Ne) {
+         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+         this.layer = ee, this.skip = Pe, this.TNe = Ne, this.rank = Me
+       }
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/371.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/371.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2)

#### 1. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L22973` → after: `L4-L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L4-L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L4-L6291) · [Before (L4-L22973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L4-L22973)

```diff
-   55847: (UU, jU, eU) => {
-     var nU = "/index.js",
-       FU = {};
-     (UU => {
-       var jU = Object.defineProperty,
-         FU = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (UU, eU) => {
-           for (var nU in eU) jU(UU, nU, {
-             get: eU[nU],
-             enumerable: !0
-           })
-         }),
-         OU = {};
-       FU(OU, {
-         ANONYMOUS: () => b3,
-         AccessFlags: () => wO,
-         AssertionLevel: () => te,
- ... (22954 more removed lines; see GitHub link above)
+   55132: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Me
+     });
+     const Me = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+ ... (6272 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22975-L22977` → after: `L6293-L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6293-L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L6293-L6298) · [Before (L22975-L22977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L22975-L22977)

```diff
-       function bY(UU) {
-         return 321 === UU.kind
-       }
+ /**
+  * Make all properties in T required
+  */
+ type Required<T> = {
+     [P in keyof T]-?: T[P];
+ };
```

#### 3. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22979-L22981` → after: `L6300-L6305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6300-L6305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L6300-L6305) · [Before (L22979-L22981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L22979-L22981)

```diff
-       function MY(UU) {
-         return 323 === UU.kind
-       }
+ /**
+  * Make all properties in T readonly
+  */
+ type Readonly<T> = {
+     readonly [P in keyof T]: T[P];
+ };
```

#### 4. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22983-L22985` → after: `L6307-L6312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6307-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L6307-L6312) · [Before (L22983-L22985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L22983-L22985)

```diff
-       function xY(UU) {
-         return 324 === UU.kind
-       }
+ /**
+  * From T, pick a set of properties whose keys are in the union K
+  */
+ type Pick<T, K extends keyof T> = {
+     [P in K]: T[P];
+ };
```

#### 5. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22987-L22989` → after: `L6314-L6319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6314-L6319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L6314-L6319) · [Before (L22987-L22989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L22987-L22989)

```diff
-       function vY(UU) {
-         return 329 === UU.kind
-       }
+ /**
+  * Construct a type with a set of properties K of type T
+  */
+ type Record<K extends keyof any, T> = {
+     [P in K]: T;
+ };
```

#### 6. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22991-L22993` → after: `L6321-L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6321-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L6321-L6324) · [Before (L22991-L22993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L22991-L22993)

```diff
-       function PY(UU) {
-         return 331 === UU.kind
-       }
+ /**
+  * Exclude from T those types that are assignable to U
+  */
+ type Exclude<T, U> = T extends U ? never : T;
```

#### 7. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22995-L22997` → after: `L6326-L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6326-L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L6326-L6329) · [Before (L22995-L22997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L22995-L22997)

```diff
-       function dY(UU) {
-         return 333 === UU.kind
-       }
+ /**
+  * Extract from T those types that are assignable to U
+  */
+ type Extract<T, U> = T extends U ? T : never;
```

#### 8. `bundles/bloxd.io/chunks/js/371.js` (Changed code · before: `L22999-L125586` → after: `L6331-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2R6331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a6f0878ae4c0d9f8528feaf7ca60eee7bbff129e5bc0e755715acf25224022a2) · [After (L6331-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/371.js#L6331-L7448) · [Before (L22999-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/371.js#L22999-L125586)

```diff
-       function UI(UU) {
-         return 339 === UU.kind
-       }
- 
-       function jI(UU) {
-         return 334 === UU.kind
-       }
- 
-       function eI(UU) {
-         return 335 === UU.kind
-       }
- 
-       function nI(UU) {
-         return 336 === UU.kind
-       }
- 
- ... (102572 more removed lines; see GitHub link above)
+ /**
+  * Construct a type with the properties of T except for those in type K.
+  */
+ type Omit<T, K extends keyof any> = Pick<T, Exclude<keyof T, K>>;
+ 
+ type ArrayBufferLike = ArrayBufferTypes[keyof ArrayBufferTypes];
+ 
+ declare var NaN: number;
+ 
+ declare var Infinity: number;
+ 
+ /**
+  * Provides functionality common to all JavaScript objects.
+  */
+ declare var Object: ObjectConstructor;
+ 
+ ... (1102 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/372.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/372.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f)

#### 1. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/372.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/372.js#L4)

```diff
-   56127: (UU, jU, eU) => {
+   55137: (ee, Pe, Ne) => {
+     function Me() {
+       return Me = Object.assign ? Object.assign.bind() : function(ee) {
+         for (var Pe = 1; Pe < arguments.length; Pe++) {
+           var Ne = arguments[Pe];
+           for (var Me in Ne)({}).hasOwnProperty.call(Ne, Me) && (ee[Me] = Ne[Me])
+         }
+         return ee
+       }, Me.apply(null, arguments)
+     }
```

#### 2. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/372.js#L15-L16) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/372.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => wU
+       e: () => Re,
+       i: () => te
```

#### 3. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L11` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/372.js#L18-L117) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/372.js#L8-L11)

```diff
-     var nU = eU(4335),
-       FU = eU(42618),
-       OU = eU(55847),
-       pU = eU.n(OU);
+     var qe = !1;
+     try {
+       qe = "undefined" !== typeof localStorage
+     } catch (me) {}
+     var ye = "undefined" !== typeof process,
+       Ye = qe && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ye && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(ee) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L14-L22` → after: `L120-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L120-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/372.js#L120-L197) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/372.js#L14-L22)

```diff
-       return pU().isImportDeclaration(UU) && pU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
-         const jU = UU.importClause;
-         if (!jU) return !0;
-         if (jU.isTypeOnly) return !1;
-         const eU = jU.namedBindings;
-         return !(eU && !pU().isNamespaceImport(eU)) || !!jU.name || eU.elements.some((UU => !UU.isTypeOnly))
-       }(UU) || pU().isExportDeclaration(UU) && UU.moduleSpecifier && pU().isStringLiteral(UU.moduleSpecifier) && function(UU) {
-         return !UU.isTypeOnly && (!UU.exportClause || !pU().isNamedExports(UU.exportClause) || 0 === UU.exportClause.elements.length || UU.exportClause.elements.some((UU => !UU.isTypeOnly)))
-       }(UU) ? UU.moduleSpecifier.text : pU().isImportEqualsDeclaration(UU) && !UU.isTypeOnly && pU().isExternalModuleReference(UU.moduleReference) && UU.moduleReference.expression && pU().isStringLiteral(UU.moduleReference.expression) ? UU.moduleReference.expression.text : pU().i … [truncated]
+       throw new Error("Method '" + ee + "' is not implemented.")
+     }
+ 
+     function se(ee, Pe) {
+       return function() {
+         for (var Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
+         var ye = Pe.apply(void 0, Me),
+           te = "string" === typeof ye ? ye.slice(0, 80) + "..." : ye;
+         return Ye.apply(void 0, ["> " + ee].concat(Me)), Ye("< " + te), ye
+       }
+     }
+     var Qe = function(ee) {
+         return Me({}, ee.getDefaultCompilerOptions(), {
+           jsx: ee.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (62 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/372.js` (Changed code · before: `L26-L79` → after: `L201-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-56cdf3d531824df65385ae4f4def9a563a46552ef2c8d3ffa5d8f99ff579191f) · [After (L201-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/372.js#L201-L231) · [Before (L26-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/372.js#L26-L79)

```diff
-       if (!jU.startsWith("./") && !jU.startsWith("../")) return;
-       const FU = ((UU.includes("/") ? UU.slice(0, UU.lastIndexOf("/") + 1) : "") + jU).split("/"),
-         OU = [];
-       for (const nU of FU)
-         if ("" !== nU && "." !== nU)
-           if (".." !== nU) OU.push(nU);
-           else {
-             if (0 === OU.length) return;
-             OU.pop()
-           } const pU = OU.join("/");
-       for (const KU of [pU, `${pU}.ts`, `${pU}.js`])
-         if (KU in eU && !(0, nU.n)(KU)) return KU
-     }
- 
-     function wU(UU) {
-       const jU = new Set,
- ... (38 more removed lines; see GitHub link above)
+       var qe = new Map;
+       return {
+         compilerHost: Me({}, ee, {
+           getCanonicalFileName: function(ee) {
+             return ee
+           },
+           getDefaultLibFileName: function() {
+             return "/" + Ne.getDefaultLibFileName(Pe)
+           },
+           getNewLine: function() {
+             return ee.newLine
+           },
+           getSourceFile: function(Me, ye) {
+             var Ye, te;
+             return qe.get(Me) || (te = Ne.createSourceFile(Me, ee.readFile(Me), null != (Ye = null != ye ? ye : Pe.target) ? Ye : Qe(Ne).target, !1), qe.set(te.fileName, te), te)
+           },
+ ... (15 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/373.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/373.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef)

#### 1. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L4-L32` → after: `L4-L113816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L4-L113816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L4-L113816) · [Before (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L4-L32)

```diff
-   55902: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       default: () => SU
-     });
-     var nU = eU(70),
-       FU = eU(7900),
-       OU = eU(2351),
-       pU = eU(1406),
-       KU = eU.n(pU),
-       TU = eU(1979),
-       wU = eU(1527),
-       qU = eU(7881),
-       uU = eU(7924),
-       AU = eU(7893),
-       lU = eU(7898),
-       JU = eU(1435);
- ... (13 more removed lines; see GitHub link above)
+   55151: (ee, Pe, Ne) => {
+     var Me = "/index.js",
+       qe = {};
+     (ee => {
+       var Pe = Object.defineProperty,
+         qe = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (ee, Ne) => {
+           for (var Me in Ne) Pe(ee, Me, {
+             get: Ne[Me],
+             enumerable: !0
+           })
+         }),
+         ye = {};
+       qe(ye, {
+         ANONYMOUS: () => I5,
+         AccessFlags: () => Yy,
+         AssertionLevel: () => dN,
+ ... (113797 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L35-L95` → after: `L113819-L122568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR113819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L113819-L122568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L113819-L122568) · [Before (L35-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L35-L95)

```diff
-       let eU = "";
-       const nU = [],
-         FU = "-" !== jU[0].marker ? "ol" : "ul";
-       for (const {
-           indent: OU,
-           content: pU
-         }
-         of jU) {
-         for (; nU.length > 0 && OU < nU[nU.length - 1];) eU += `</${FU}></li>`, nU.pop();
-         (0 === nU.length || OU > nU[nU.length - 1]) && (nU.length > 0 && (eU = eU.replace(/<\/li>$/, "")), eU += `<${FU} class="DocsList">`, nU.push(OU)), eU += `<li class="DocsListItem">${pU}</li>`
-       }
-       for (; nU.length > 0;) eU += `</${FU}>`, nU.pop(), nU.length > 0 && (eU += "</li>");
-       return eU
-     }
-     qU.e.registerLanguage("javascript", AU.d), qU.e.registerLanguage("typescript", lU.d);
- 
- ... (45 more removed lines; see GitHub link above)
+ 
+       function fHe(ee, Pe, Ne, Me) {
+         const qe = HM.checkDefined(IHe.SmartIndenter.getContainingList(Me, Ne)),
+           ye = Jm(qe, Me);
+         HM.assert(-1 !== ye), 1 !== qe.length ? (HM.assert(!Pe.has(Me), "Deleting a node twice"), Pe.add(Me), ee.deleteRange(Ne, {
+           pos: nHe(Ne, Me),
+           end: ye === qe.length - 1 ? DHe(Ne, Me, {}) : UHe(Ne, Me, qe[ye - 1], qe[ye + 1])
+         })) : CHe(ee, Ne, Me)
+       }(ee => {
+         function Pe(ee, Pe, Ne) {
+           if (Ne.parent.name) {
+             const Me = HM.checkDefined(F3(Pe, Ne.pos - 1));
+             ee.deleteRange(Pe, {
+               pos: Me.getStart(Pe),
+               end: Ne.end
+             })
+ ... (8734 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L97-L112` → after: `L122570-L124395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR122570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L122570-L124395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L122570-L124395) · [Before (L97-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L97-L112)

```diff
-       },
-       SU = (0, nU.memo)((function(UU) {
-         var jU, eU, pU, AU, lU, SU, cU;
-         let {
-           popOutDocs: NU,
-           hideDocs: XU,
-           tutorialEnabled: oU
-         } = UU;
-         const [EU, BU] = (0, nU.useState)(FU.b[0].id), ZU = (0, nU.useRef)(null), rU = (0, nU.useRef)(null), [YU, IU] = (0, nU.useState)(""), [GU, hU] = (0, nU.useState)(0), [VU, yU] = (0, nU.useState)(null), [iU, gU] = (0, nU.useState)(!1), [QU, CU] = (0, nU.useState)(160), mU = … [truncated]
-         (0, nU.useEffect)((() => {
-           xU && YU.length > 0 && (IU(""), MU((UU => UU + 1)))
-         }), [xU, YU]);
-         const vU = YU.length > 0,
-           PU = (0, nU.useMemo)((() => function(UU) {
-             if (!UU) return [];
-             const jU = UU.toLowerCase(),
+         return 1 === te.size ? VP(te.values()) : te;
+ 
+         function me(ee, Pe) {
+           const Ne = ye(ee, Pe);
+           if (!Ne || !Ye) return Ne;
+           for (const Me of Ne) Ye(Me, (Pe => {
+             const Ne = se.getOriginalLocationEnsuringConfiguredProject(ee, Pe);
+             if (!Ne) return;
+             const Me = se.getScriptInfo(Ne.fileName);
+             for (const ee of Me.containingProjects) ee.isOrphan() || te.has(ee) || le.enqueue({
+               project: ee,
+               location: Ne
+             });
+             const qe = se.getSymlinkedProjects(Me);
+             qe && qe.forEach(((ee, Pe) => {
+               for (const Me of ee) Me.isOrphan() || te.has(Me) || le.enqueue({
+ ... (1810 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L114-L129` → after: `L124397-L124420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR124397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L124397-L124420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L124397-L124420) · [Before (L114-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L114-L129)

```diff
-             for (const nU of FU.b) {
-               const UU = nU.content.toLowerCase();
-               let FU = 0,
-                 OU = -1,
-                 pU = 0,
-                 KU = UU.indexOf(jU, pU);
-               for (; - 1 !== KU;) - 1 === OU && (OU = KU), FU++, pU = KU + jU.length, KU = UU.indexOf(jU, pU);
-               if (0 === FU) continue;
-               const TU = Math.max(0, OU - 40),
-                 wU = Math.min(nU.content.length, OU + jU.length + 40),
-                 qU = (TU > 0 ? "..." : "") + nU.content.slice(TU, wU).replace(/\n/g, " ") + (wU < nU.content.length ? "..." : "");
-               eU.push({
-                 doc: nU,
-                 matchCount: FU,
-                 snippet: qU
-               })
+             return this.projectService.loadAncestorProjectTree(), this.projectService.forEachEnabledProject((ee => {
+               const Pe = ee.getLanguageService().getEditsForFileRename(Ne, Me, qe, ye),
+                 le = [];
+               for (const Ne of Pe) Ye.has(Ne.fileName) || (te.push(Ne), le.push(Ne.fileName));
+               for (const Ne of le) Ye.add(Ne)
+             })), Pe ? te.map((ee => this.mapTextChangeToCodeEdit(ee))) : te
+           }
+           getCodeFixes(ee, Pe) {
+             const {
+               file: Ne,
+               project: Me
+             } = this.getFileAndProject(ee), qe = Me.getScriptInfoForNormalizedPath(Ne), {
+               startPosition: ye,
+               endPosition: Ye
+             } = this.getStartAndEndPosition(ee, qe);
+             let te;
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L131-L150` → after: `L124422-L124532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR124422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L124422-L124532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L124422-L124532) · [Before (L131-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L131-L150)

```diff
-             return eU.sort(((UU, jU) => jU.matchCount - UU.matchCount)), eU
-           }(YU)), [YU]),
-           dU = vU ? null !== (jU = null !== (eU = null === (pU = PU.find((UU => UU.doc.id === EU))) || void 0 === pU ? void 0 : pU.doc) && void 0 !== eU ? eU : null === (AU = PU[0]) || void 0 === AU ? void 0 : AU.doc) && void 0 !== jU ? jU : null : null !== (lU = FU.b.find((UU => … [truncated]
-           {
-             t: Uj
-           } = (0, wU.P)(),
-           jj = Uj("codeEditor:copySnippet"),
-           ej = (0, nU.useMemo)((() => dU ? function(UU, jU, eU, nU) {
-             let FU = jU;
-             FU = FU.replace(/\r\n/g, "\n");
-             const OU = [];
-             FU = FU.replace(/```(\w*)\n([\s\S]*?)```/g, ((UU, jU, nU) => {
-               const FU = OU.length;
-               let pU = WU(nU);
-               try {
-                 pU = qU.e.highlight(nU.trimEnd(), {
- ... (4 more removed lines; see GitHub link above)
+             return Pe ? te.map((ee => this.mapCodeFixAction(ee))) : te
+           }
+           getCombinedCodeFix(ee, Pe) {
+             let {
+               scope: Ne,
+               fixId: Me
+             } = ee;
+             HM.assert("file" === Ne.type);
+             const {
+               file: qe,
+               project: ye
+             } = this.getFileAndProject(Ne.args), Ye = ye.getLanguageService().getCombinedCodeFix({
+               type: "file",
+               fileName: qe
+             }, Me, this.getFormatOptions(qe), this.getPreferences(qe));
+             return Pe ? {
+ ... (95 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L152-L162` → after: `L124534-L124763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR124534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L124534-L124763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L124534-L124763) · [Before (L152-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L152-L162)

```diff
-               return OU.push(`<div class="DocsCodeBlockRow"><pre class="DocsCodeBlock" data-lang="${jU}"><code>${pU}</code></pre>${zU(eU,"DocsCopyBlock")}</div>`), `\0PLACEHOLDER_${FU}\0`
-             })), FU = FU.replace(/(`{1,2})([^\n]+?)\1(?!`)/g, ((jU, nU, FU) => {
-               const pU = OU.length,
-                 KU = 2 === nU.length ? FU.replace(/^ (.*) $/, "$1") : FU;
-               let TU = WU(KU);
-               try {
-                 "apiReference" !== UU && "callbacks" !== UU || (TU = qU.e.highlight(KU.trimEnd().replaceAll("\\|", "|"), {
-                   language: "typescript"
-                 }).value)
-               } catch (wU) {
-                 console.warn("Could not highlight documentation snippet", wU)
+             }(ee)
+           }
+           convertTextChangeToCodeEdit(ee, Pe) {
+             return {
+               start: Pe.positionToLineOffset(ee.span.start),
+               end: Pe.positionToLineOffset(ee.span.start + ee.span.length),
+               ft: ee.ft ? ee.ft : ""
+             }
+           }
+           getBraceMatching(ee, Pe) {
+             const {
+               file: Ne,
+               languageService: Me
+             } = this.getFileAndLanguageServiceForSyntacticOperation(ee), qe = this.projectService.getScriptInfoForNormalizedPath(Ne), ye = this.oV(ee, qe), Ye = Me.getBraceMatchingAtPosition(Ne, ye);
+             return Ye ? Pe ? Ye.map((ee => PZe(ee, qe))) : Ye : void 0
+           }
+ ... (214 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L164-L170` → after: `L124765-L124783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR124765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L124765-L124783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L124765-L124783) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L164-L170)

```diff
-               return OU.push(`<span class="DocsInlineCodeRow"><code class="DocsInlineCode">${TU}</code>${zU(eU,"DocsCopyInline")}</span>`), `\0PLACEHOLDER_${pU}\0`
-             })), FU = WU(FU), FU = FU.replace(/^#### (.+)$/gm, '<h4 class="DocsH4">$1</h4>'), FU = FU.replace(/^### (.+)$/gm, '<h3 class="DocsH3">$1</h3>'), FU = FU.replace(/^## (.+)$/gm, '<h2 class="DocsH2">$1</h2>'), FU = FU.replace(/^# (.+)$/gm, '<h1 class="DocsH1">$1</h1>'),  … [truncated]
-             for (let pU = 0; pU < OU.length; pU++) FU = FU.replace(`\0PLACEHOLDER_${pU}\0`, OU[pU]);
-             if (nU) {
-               const UU = WU(nU).replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
-                 jU = new RegExp(UU, "gi");
-               FU = FU.replace(/([^<>]+)(?=<|$)/g, (UU => UU.replace(jU, (UU => `<mark class="DocsHighlight">${UU}</mark>`))))
+               null == (qe = Pq) || qe.instant(Pq.Phase.Session, "response", {
+                 seq: Qe.seq,
+                 command: Qe.command,
+                 success: !!ye
+               }), ye ? this.doOutput(ye, Qe.command, Qe.seq, !0, te) : Ye && this.doOutput(void 0, Qe.command, Qe.seq, !1, te, "No content available.")
+             } catch (Le) {
+               if (null == (ye = Pq) || ye.popAll(), Le instanceof Aq) return null == (Ye = Pq) || Ye.instant(Pq.Phase.Session, "commandCanceled", {
+                 seq: null == Qe ? void 0 : Qe.seq,
+                 command: null == Qe ? void 0 : Qe.command
+               }), void this.doOutput({
+                 canceled: !0
+               }, Qe.command, Qe.seq, !0, this.performanceData);
+               this.logErrorWorker(Le, this.toStringMessage(ee), xe), null == (te = Pq) || te.instant(Pq.Phase.Session, "commandError", {
+                 seq: null == Qe ? void 0 : Qe.seq,
+                 command: null == Qe ? void 0 : Qe.command,
+                 message: Le.message
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L173-L225` → after: `L124792-L125357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR124792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L124792-L125357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L124792-L125357) · [Before (L173-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L173-L225)

```diff
-           }(dU.id, dU.content, jj, vU ? YU : void 0) : ""), [dU, jj, vU, YU]);
-         (0, nU.useEffect)((() => {
-           const UU = rU.current;
-           if (!UU) return;
-           const jU = UU => {
-             var jU, eU, nU, FU, OU;
-             const pU = null === (jU = (eU = UU.target).closest) || void 0 === jU ? void 0 : jU.call(eU, ".DocsCopyButton");
-             if (!pU) return;
-             UU.preventDefault(), UU.stopPropagation();
-             const KU = null !== (nU = null === (FU = pU.parentElement) || void 0 === FU || null === (OU = FU.querySelector("code")) || void 0 === OU ? void 0 : OU.textContent) && void 0 !== nU ? nU : "";
-             navigator.clipboard.writeText(KU.trimEnd()).then((() => {
-               pU.classList.add("Copied"), setTimeout((() => {
-                 pU.classList.remove("Copied")
-               }), 1500)
-             })).catch((UU => {
-               console.warn("Could not copy documentation code", UU)
- ... (37 more removed lines; see GitHub link above)
+           }
+           getFormatOptions(ee) {
+             return this.projectService.getFormatCodeOptions(ee)
+           }
+           getPreferences(ee) {
+             return this.projectService.getPreferences(ee)
+           }
+           getHostFormatOptions() {
+             return this.projectService.getHostFormatCodeOptions()
+           }
+           getHostPreferences() {
+             return this.projectService.getHostPreferences()
+           }
+         };
+ 
+       function eZe(ee) {
+ ... (550 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L227-L233` → after: `L125359-L125384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR125359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L125359-L125384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L125359-L125384) · [Before (L227-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L227-L233)

```diff
-             const eU = Array.from((null === (jU = rU.current) || void 0 === jU ? void 0 : jU.querySelectorAll(".DocsH2, .DocsH3")) || []).find((jU => {
-               var eU;
-               return null === (eU = jU.textContent) || void 0 === eU ? void 0 : eU.includes(UU)
-             }));
-             eU && eU.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
+             return L1.validatePackageName(ee) === L1.NameValidationResult.Ok && (this.requestedRegistry || (this.requestedRegistry = !0, this.installer.send({
+               kind: "typesRegistry"
+             })), !!(null == (Pe = this.typesRegistryCache) ? void 0 : Pe.has(ee)))
+           }
+           installPackage(ee) {
+             this.packageInstallId++;
+             const Pe = {
+                 kind: "installPackage",
+                 ...ee,
+                 id: this.packageInstallId
+               },
+               Ne = new Promise(((ee, Pe) => {
+                 (this.packageInstalledPromise ?? (this.packageInstalledPromise = new Map)).set(this.packageInstallId, {
+                   resolve: ee,
+                   reject: Pe
+                 })
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L235-L236` → after: `L125386-L125391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR125386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L125386-L125391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L125386-L125391) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L235-L236)

```diff
-           }), [rU]),
-           Tj = (0, nU.useCallback)((UU => {
+           }
+           enqueueInstallTypingsRequest(ee, Pe, Ne) {
+             const Me = ZVe(ee, Pe, Ne);
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling throttled operation:${D1(Me)}`), this.activeRequestCount < this.maxActiveRequestCount ? this.scheduleRequest(Me) : (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Deferring request for: ${Me … [truncated]
+           }
+           handleMessage(ee) {
```

#### 11. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L238-L411` → after: `L125393-L125429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR125393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L125393-L125429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L125393-L125429) · [Before (L238-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L238-L411)

```diff
-             const nU = null !== (jU = null === (eU = ZU.current) || void 0 === eU ? void 0 : eU.clientWidth) && void 0 !== jU ? jU : window.innerWidth,
-               FU = Math.max(120, nU - 200);
-             return Math.min(Math.max(UU, 120), FU)
-           }), []),
-           wj = (0, nU.useCallback)((() => {
-             var UU;
-             mU.current && (mU.current = !1, null === (UU = ZU.current) || void 0 === UU || UU.classList.remove("DocsSidebarResizing"))
-           }), []),
-           qj = (0, nU.useCallback)((UU => {
-             var jU;
-             UU.preventDefault(), mU.current = !0, null === (jU = ZU.current) || void 0 === jU || jU.classList.add("DocsSidebarResizing")
-           }), []);
-         (0, nU.useEffect)((() => {
-           const UU = ZU.current,
-             jU = UU => {
-               if (!mU.current || !ZU.current) return;
- ... (158 more removed lines; see GitHub link above)
+             switch (this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Received response:${D1(ee)}`), ee.kind) {
+               case d1:
+                 this.typesRegistryCache = new Map(Object.entries(ee.typesRegistry));
+                 break;
+               case X1: {
+                 const Me = null == (Pe = this.packageInstalledPromise) ? void 0 : Pe.get(ee.id);
+                 HM.assertIsDefined(Me, "Should find the promise for package install"), null == (Ne = this.packageInstalledPromise) || Ne.delete(ee.id), ee.success ? Me.resolve({
+                   successMessage: ee.message
+                 }) : Me.reject(ee.message), this.projectService.updateTypingsForProject(ee), this.event(ee, "setTypings");
+                 break
+               }
+               case S1: {
+                 const Pe = {
+                     message: ee.message
+                   },
+                   Ne = "typesInstallerInitializationFailed";
+ ... (21 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L413-L419` → after: `L125431-L125451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR125431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L125431-L125451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L125431-L125451) · [Before (L413-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L413-L419)

```diff
-                     children: "\u25bc"
-                   })]
-                 }), (0, JU.jsx)("div", {
-                   className: "DocsContent",
-                   ref: rU,
-                   dangerouslySetInnerHTML: {
-                     __html: ej
+                     Ne = "telemetry";
+                   this.event(Pe, Ne)
+                 }
+                 const Pe = {
+                     eventId: ee.eventId,
+                     packages: ee.packagesToInstall,
+                     success: ee.installSuccess
+                   },
+                   Ne = "endInstallTypes";
+                 this.event(Pe, Ne);
+                 break
+               }
+               case H1:
+                 this.projectService.updateTypingsForProject(ee);
+                 break;
+               case u1:
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/373.js` (Changed code · before: `L421-L426` → after: `L125453-L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16efR125453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-558b23ce086e750d9cc3f8e32f70235132491186a8ae70820e2f5eb0e14f16ef) · [After (L125453-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/373.js#L125453-L125586) · [Before (L421-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/373.js#L421-L426)

```diff
-                 })]
-               })]
-             })]
-           })
-         })
-       }))
+                   this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Skipping defunct request for: ${ee.projectName}`)
+                 }
+                 this.projectService.updateTypingsForProject(ee), this.event(ee, "setTypings");
+                 break;
+               case Z1:
+                 this.projectService.watchTypingLocations(ee)
+             }
+           }
+           scheduleRequest(Pe) {
+             this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Scheduling request for: ${Pe.projectName}`), this.activeRequestCount++, this.host.setTimeout((() => {
+               this.logger.hasLevel(3) && this.logger.info(`TIAdapter:: Sending request:${D1(Pe)}`), this.installer.send(Pe)
+             }), ee.requestDelayMillis, `${Pe.projectName}::${Pe.kind}`)
+           }
+         };
+       uZe.requestDelayMillis = 100;
+       var HZe = uZe,
+ ... (118 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/374.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/374.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f)

#### 1. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/374.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/374.js#L4-L6)

```diff
-   56110: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       openSeasonPassRewardsCreditedPopup: () => pU
+   55434: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       collectImportedWorldCodePluginNames: () => se
```

#### 2. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/374.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/374.js#L8-L10)

```diff
-     var nU = eU(1853),
-       FU = eU(1858),
-       OU = eU(1435);
+     var Me = Ne(4256),
+       qe = Ne(42204),
+       ye = Ne(55151),
+       Ye = Ne.n(ye);
```

#### 3. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L13-L36` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/374.js#L14-L22) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/374.js#L13-L36)

```diff
-       nU.NotificationProvider.showCustomPopup({
-         body: jU => (0, OU.jsx)(FU.n, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: jU
-           },
-           children: (0, OU.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: UU.map((UU => {
-               let {
-                 name: jU,
-                 amount: eU
-               } = UU;
- ... (8 more removed lines; see GitHub link above)
+       return Ye().isImportDeclaration(ee) && Ye().isStringLiteral(ee.moduleSpecifier) && function(ee) {
+         const Pe = ee.importClause;
+         if (!Pe) return !0;
+         if (Pe.isTypeOnly) return !1;
+         const Ne = Pe.namedBindings;
+         return !(Ne && !Ye().isNamespaceImport(Ne)) || !!Pe.name || Ne.elements.some((ee => !ee.isTypeOnly))
+       }(ee) || Ye().isExportDeclaration(ee) && ee.moduleSpecifier && Ye().isStringLiteral(ee.moduleSpecifier) && function(ee) {
+         return !ee.isTypeOnly && (!ee.exportClause || !Ye().isNamedExports(ee.exportClause) || 0 === ee.exportClause.elements.length || ee.exportClause.elements.some((ee => !ee.isTypeOnly)))
+       }(ee) ? ee.moduleSpecifier.text : Ye().isImportEqualsDeclaration(ee) && !ee.isTypeOnly && Ye().isExternalModuleReference(ee.moduleReference) && ee.moduleReference.expression && Ye().isStringLiteral(ee.moduleReference.expression) ? ee.moduleReference.expression.text : Ye().i … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/374.js` (Changed code · before: `L38` → after: `L24-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ce59516a78b82d02749d4c56da8682862a7f40a4db77bdb73e9e6f22be99b82f) · [After (L24-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/374.js#L24-L79) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/374.js#L38)

```diff
-   }
+ 
+     function le(ee, Pe, Ne) {
+       if (!Pe.startsWith("./") && !Pe.startsWith("../")) return;
+       const qe = ((ee.includes("/") ? ee.slice(0, ee.lastIndexOf("/") + 1) : "") + Pe).split("/"),
+         ye = [];
+       for (const Me of qe)
+         if ("" !== Me && "." !== Me)
+           if (".." !== Me) ye.push(Me);
+           else {
+             if (0 === ye.length) return;
+             ye.pop()
+           } const Ye = ye.join("/");
+       for (const te of [Ye, `${Ye}.ts`, `${Ye}.js`])
+         if (te in Ne && !(0, Me.n)(te)) return te
+     }
+ 
+ ... (40 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/375.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/375.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7)

#### 1. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   56135: (UU, jU, eU) => {
-     eU.d(jU, {
-       ensureLocalBloxdTypes: () => zU
+   55223: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       default: () => je
```

#### 2. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L17` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/375.js#L8-L19) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/375.js#L8-L17)

```diff
-     var nU = eU(7931),
-       FU = eU(55825),
-       OU = eU(55821),
-       pU = eU(42601),
-       KU = eU(42618),
-       TU = eU(42628);
-     const wU = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var Me = Ne(64),
+       qe = Ne(7775),
+       ye = Ne(2327),
+       Ye = Ne(1373),
+       te = Ne.n(Ye),
+       le = Ne(1974),
+       se = Ne(1535),
+       Qe = Ne(7755),
+       xe = Ne(7807),
+       Re = Ne(7767),
+       Le = Ne(7773),
+       me = Ne(1411);
```

#### 3. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L20` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/375.js#L22) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/375.js#L20)

```diff
-       return UU.replace(/^\//, "")
+       return ee.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 4. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L24` → after: `L26-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L26-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/375.js#L26-L53) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/375.js#L24)

```diff
-       return qU((0, KU.t)(UU.name, "")).replace(/\/$/, "")
+       const Pe = [];
+       for (const ye of ee.split("\n")) {
+         const ee = ye.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         ee && Pe.push({
+           indent: ee[1].replace(/\t/g, "  ").length,
+           marker: ee[2],
+           content: ee[3]
+         })
+       }
+       let Ne = "";
+       const Me = [],
+         qe = "-" !== Pe[0].marker ? "ol" : "ul";
+       for (const {
+           indent: ye,
+           content: Ye
+         }
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L27-L42` → after: `L56-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L56-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/375.js#L56-L70) · [Before (L27-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/375.js#L27-L42)

```diff
-     function AU(UU) {
-       return UU.typesVfsPath.slice(UU.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function lU(UU) {
-       return JSON.stringify({
-         name: UU.specifier,
-         types: AU(UU)
-       }, null, "\t") + "\n"
-     }
-     async function JU(UU) {
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const eU = [];
-       for await (const [nU, FU] of UU.entries()) {
-         const UU = jU ? `${jU}/${nU}` : nU;
-         "directory" !== FU.kind ? eU.push(UU) : eU.push(...await JU(FU, UU))
+     function Xe(ee, Pe) {
+       const Ne = [],
+         Me = ee.toLowerCase(),
+         qe = Pe.toLowerCase();
+       let ye = 0;
+       for (; ye < ee.length;) {
+         const Ye = Me.indexOf(qe, ye);
+         if (-1 === Ye) {
+           Ne.push(ee.slice(ye));
+           break
+         }
+         Ye > ye && Ne.push(ee.slice(ye, Ye)), Ne.push((0, me.jsx)("mark", {
+           className: "DocsHighlight",
+           children: ee.slice(Ye, Ye + Pe.length)
+         }, Ye)), ye = Ye + Pe.length
```

#### 6. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L46-L90` → after: `L74-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L74-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/375.js#L74-L83) · [Before (L46-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/375.js#L46-L90)

```diff
-     async function WU(UU, jU, eU) {
-       const nU = uU(jU),
-         FU = await (0, TU.n)(UU, nU);
-       if (!FU) return;
-       const OU = new Set([AU(jU), "package.json"]);
-       if (eU)
-         for (const TU of Object.keys(jU.files)) OU.add(TU);
-       const pU = await JU(FU),
-         KU = new Set;
-       for (const uU of pU) {
-         if (OU.has(uU)) continue;
-         await (0, TU.E)(UU, `${nU}/${uU}`);
-         const jU = uU.split("/");
-         for (let UU = 1; UU < jU.length; UU++) KU.add(jU.slice(0, UU).join("/"))
-       }
-       const wU = [...KU].sort(((UU, jU) => jU.split("/").length - UU.split("/").length));
- ... (29 more removed lines; see GitHub link above)
+     var de = Ne(1874),
+       Ve = Ne(1847),
+       Fe = Ne(38633),
+       Se = Ne(38635);
+     const Ze = {
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
```

#### 7. `bundles/bloxd.io/chunks/js/375.js` (Changed code · before: `L92-L108` → after: `L85-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2de12fdebca24f9f649596019db3565b28a087ad683e760af74d1702ec852bb7) · [After (L85-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/375.js#L85-L426) · [Before (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/375.js#L92-L108)

```diff
-         include: ["./**/*.ts", "./**/*.js", "./**/*.d.ts"],
-         files: ["node_modules/@bloxd/globals.d.ts", "node_modules/@bloxd/lib.d.ts", ...eU]
-       }, null, "\t") + "\n"
-     }
-     async function zU(UU) {
-       let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
-       const eU = new Set(jU.map((UU => UU.name))),
-         AU = Object.values(pU.d).flatMap((jU => {
-           const nU = qU(jU.typesVfsPath),
-             FU = `${uU(jU)}/package.json`;
-           return [...eU.has(jU.name) ? Object.entries(jU.files).map((eU => {
-             let [nU, FU] = eU;
-             return (0, TU.M)(UU, qU((0, KU.t)(jU.name, nU)), FU)
-           })) : [], (0, TU.M)(UU, nU, jU.types), (0, TU.M)(UU, FU, lU(jU))]
-         }));
-       await Promise.all([(0, TU.M)(UU, "node_modules/@bloxd/index.d.ts", nU.default), (0, TU.M)(UU, "node_modules/@bloxd/globals.d.ts", OU.e), (0, TU.M)(UU, "node_modules/@bloxd/lib.d.ts", FU.e), (0, TU.M)(UU, "node_modules/@bloxd/package.json", wU), (0, TU.M)(UU, "tsconfig.json" … [truncated]
- ... (1 more removed lines; see GitHub link above)
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+         },
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+           pageText: "codeEditor:tutorialCallbacks"
+         }
+       },
+       je = (0, Me.memo)((function(ee) {
+         var Pe, Ne, Ye, Re, Le, je, Ke;
+         let {
+ ... (326 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/376.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/376.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514)

#### 1. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   56294: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => wU
+   55405: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       handleLobbyPromoMessage: () => Qe
```

#### 2. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L156` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/376.js#L8-L12) · [Before (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/376.js#L8-L156)

```diff
-     var nU = eU(43547),
-       FU = eU(43562),
-       OU = eU(43540),
-       pU = eU(43551),
-       KU = eU(43614);
-     class TU {
-       constructor(UU, jU, eU, nU) {
-         this.name = UU, this.worldAxisForNormal = jU, this.worldAxisForFileX = eU, this.worldAxisForFileY = nU
-       }
-     }
-     class wU {
-       static _NearestPow2Floor(UU) {
-         return UU <= 1 ? 1 : 1 << Math.floor(Math.log2(UU))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(UU) {
-         if (!UU.isCube) return null;
- ... (133 more removed lines; see GitHub link above)
+     var Me = Ne(1005),
+       qe = Ne(42172),
+       ye = Ne(2640),
+       Ye = Ne(1775);
+     const te = 6e5;
```

#### 3. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L159` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/376.js#L15-L19) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/376.js#L159)

```diff
-       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
+       null !== (0, qe.q)(ee) && (0, Ye.u)(Me.r, {
+         maxAgeMs: te
+       }).catch((() => null)).then((ee => {
+         null !== ee && ye.gameBridge.send("setLobbyPromoShown", ee)
+       }))
```

#### 4. `bundles/bloxd.io/chunks/js/376.js` (Changed code · before: `L161-L427` → after: `L21-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3602ff944dcbe37ef33dc2748241a5f124f89c4b34aa2f7d619ae47e87806514) · [After (L21-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/376.js#L21-L41) · [Before (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/376.js#L161-L427)

```diff
-     const qU = wU("DXT1"),
-       uU = wU("DXT3"),
-       AU = wU("DXT5"),
-       lU = wU("DX10");
-     class JU {
-       static GetDDSInfo(UU) {
-         const jU = new Int32Array(UU.buffer, UU.byteOffset, 31),
-           eU = new Int32Array(UU.buffer, UU.byteOffset, 35);
-         let nU = 1;
-         jU[2] & KU && (nU = Math.max(1, jU[7]));
-         const FU = jU[21],
-           OU = FU === lU ? eU[32] : 0;
-         let pU = 0;
-         switch (FU) {
-           case 113:
-             pU = 2;
- ... (251 more removed lines; see GitHub link above)
+     let se = !1;
+ 
+     function Qe(ee, Pe) {
+       ee === qe.g ? le(Pe) : ee === qe.j ? function(ee) {
+         const Pe = (0, qe.q)(ee);
+         null !== Pe && (se = !0, Ne.e(263).then((() => Ne(66615))).then((ee => {
+           let {
+             openLobbyPromoPopup: Ne
+           } = ee;
+           Ne(Pe.pack)
+         })).catch((ee => {
+           console.error("Lobby promo popup failed to load", ee)
+         })))
+       }(Pe) : ee === qe.e && se && Ne.e(263).then((() => Ne(66615))).then((ee => {
+         let {
+           closeLobbyPromoPopup: Pe
+ ... (5 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/377.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/377.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4)

#### 1. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/377.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/377.js#L2)

```diff
- export const ids = [376, 377];
+ export const ids = [377];
```

#### 2. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/377.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/377.js#L4)

```diff
-   56306: (UU, jU, eU) => {
+   55412: (ee, Pe, Ne) => {
```

#### 3. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/377.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/377.js#L6)

```diff
-       _DDSTextureLoader: () => OU
+       openSeasonPassRewardsCreditedPopup: () => Ye
```

#### 4. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L195` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/377.js#L8-L10) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/377.js#L8-L195)

```diff
-     var nU = eU(43540),
-       FU = eU(56291);
-     class OU {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(UU, jU, eU, OU) {
-         const pU = jU.ZH();
-         let KU, TU = !1,
-           wU = 1e3;
-         if (Array.isArray(UU))
-           for (let nU = 0; nU < UU.length; nU++) {
-             const eU = UU[nU];
-             KU = FU.DDSTools.GetDDSInfo(eU), jU.width = KU.width, jU.height = KU.height, TU = (KU.isRGB || KU.isLuminance || KU.mipmapCount > 1) && jU.generateMipMaps, pU._unpackFlipY(KU.isCompressed), FU.DDSTools.UploadDDSLevels(pU, jU, eU, KU, TU, 6, -1, nU), KU.isFourCC || 1 ! … [truncated]
-           } else {
-             const OU = UU;
- ... (172 more removed lines; see GitHub link above)
+     var Me = Ne(1834),
+       qe = Ne(1838),
+       ye = Ne(1411);
```

#### 5. `bundles/bloxd.io/chunks/js/377.js` (Changed code · before: `L198` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-2f2a459e39dfb9432ab3601d2a767162b7be87e54a8db1f3865a753a5d9cdca4) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/377.js#L13-L36) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/377.js#L198)

```diff
-       return UU.charCodeAt(0) + (UU.charCodeAt(1) << 8) + (UU.charCodeAt(2) << 16) + (UU.charCodeAt(3) << 24)
+       Me.NotificationProvider.showCustomPopup({
+         body: Pe => (0, ye.jsx)(qe.m, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: Pe
+           },
+           children: (0, ye.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: ee.map((ee => {
+               let {
+                 name: Pe,
+                 amount: Ne
+               } = ee;
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/378.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/378.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace)

#### 1. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   56316: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       _ENVTextureLoader: () => dU
+   55443: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       ensureLocalBloxdTypes: () => He
```

#### 2. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L553` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L8-L17) · [Before (L8-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L8-L553)

```diff
-     var nU = eU(43486),
-       FU = eU(43547),
-       OU = eU(43562),
-       pU = eU(43540),
-       KU = eU(43372),
-       TU = eU(43579),
-       wU = (eU(43666), eU(43581)),
-       qU = eU(43691),
-       uU = eU(43381),
-       AU = eU(43395),
-       lU = eU(43589),
-       JU = eU(43602),
-       WU = eU(43576),
-       aU = eU(43443),
-       zU = eU(56325);
-     let fU = (() => {
- ... (530 more removed lines; see GitHub link above)
+     var Me = Ne(7814),
+       qe = Ne(55132),
+       ye = Ne(55130),
+       Ye = Ne(42191),
+       te = Ne(42204),
+       le = Ne(42218);
+     const se = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 3. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L555-L1358` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L19-L20) · [Before (L555-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L555-L1358)

```diff
-     function HU() {
-       tU || (tU = !0, aU.b.prototype.setTextureFromPostProcess = function(UU, jU, eU) {
-         let nU = null;
-         jU && (jU._forcedOutputTexture ? nU = jU._forcedOutputTexture : jU._textures.data[jU._currentRenderTextureInd] && (nU = jU._textures.data[jU._currentRenderTextureInd])), this._bindTexture(UU, nU?.texture ?? null, eU)
-       }, aU.b.prototype.setTextureFromPostProcessOutput = function(UU, jU, eU) {
-         this._bindTexture(UU, jU?._outputTexture?.texture ?? null, eU)
-       }, AU.c.prototype.setTextureFromPostProcess = function(UU, jU) {
-         this._engine.setTextureFromPostProcess(this._samplers[UU], jU, UU)
-       }, AU.c.prototype.setTextureFromPostProcessOutput = function(UU, jU) {
-         this._engine.setTextureFromPostProcessOutput(this._samplers[UU], jU, UU)
-       }, (0, WU.d)("BABYLON.PostProcess", fU))
-     }
-     var DU = eU(43397),
-       RU = eU(45966),
-       LU = eU(43728),
-       SU = eU(43719),
- ... (788 more removed lines; see GitHub link above)
+     function Qe(ee) {
+       return ee.replace(/^\//, "")
```

#### 4. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L1423-L1430` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L24) · [Before (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L1423-L1430)

```diff
-       const jU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
-       let eU = 0;
-       for (let pU = 0; pU < yU.length; pU++)
-         if (jU.getUint8(eU++) !== yU[pU]) return DU.d.Error("Not a babylon environment map"), null;
-       let nU, FU = "";
-       for (; nU = jU.getUint8(eU++);) FU += String.fromCharCode(nU);
-       let OU = JSON.parse(FU);
-       return OU = gU(OU), OU.binaryDataPosition = eU, OU.specular && (OU.specular.lodGenerationScale = OU.specular.lodGenerationScale || .8), OU
+       return Qe((0, te.r)(ee.name, "")).replace(/\/$/, "")
```

#### 5. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L1434-L1439` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L28) · [Before (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L1434-L1439)

```diff
-       if (UU.version > 2) throw new Error(`Unsupported babylon environment map version "${UU.version}". Latest supported version is "2".`);
-       return 2 === UU.version ? UU : UU = {
-         ...UU,
-         version: 2,
-         imageType: VU
-       }
+       return ee.typesVfsPath.slice(ee.typesVfsPath.lastIndexOf("/") + 1)
```

#### 6. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L1442-L1454` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L31-L35) · [Before (L1442-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L1442-L1454)

```diff
-     function QU(UU, jU) {
-       const eU = (jU = gU(jU)).specular;
-       let nU = Math.log2(jU.width);
-       if (nU = Math.round(nU) + 1, eU.mipmaps.length !== 6 * nU) throw new Error(`Unsupported specular mipmaps number "${eU.mipmaps.length}"`);
-       const FU = new Array(nU);
-       for (let OU = 0; OU < nU; OU++) {
-         FU[OU] = new Array(6);
-         for (let nU = 0; nU < 6; nU++) {
-           const pU = eU.mipmaps[6 * OU + nU];
-           FU[OU][nU] = new Uint8Array(UU.buffer, UU.byteOffset + jU.binaryDataPosition + pU.position, pU.length)
-         }
-       }
-       return FU
+     function Le(ee) {
+       return JSON.stringify({
+         name: ee.specifier,
+         types: Re(ee)
+       }, null, "\t") + "\n"
```

#### 7. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L1456-L1466` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L37-L42) · [Before (L1456-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L1456-L1466)

```diff
- 
-     function CU(UU, jU) {
-       jU = gU(jU);
-       const eU = new Array(6),
-         nU = jU.irradiance?.irradianceTexture;
-       if (nU) {
-         if (6 !== nU.faces.length) throw new Error(`Incorrect irradiance texture faces number "${nU.faces.length}"`);
-         for (let FU = 0; FU < 6; FU++) {
-           const OU = nU.faces[FU];
-           eU[FU] = new Uint8Array(UU.buffer, UU.byteOffset + jU.binaryDataPosition + OU.position, OU.length)
-         }
+     async function me(ee) {
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const Ne = [];
+       for await (const [Me, qe] of ee.entries()) {
+         const ee = Pe ? `${Pe}/${Me}` : Me;
+         "directory" !== qe.kind ? Ne.push(ee) : Ne.push(...await me(qe, ee))
```

#### 8. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L1522-L1619` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L47-L48) · [Before (L1522-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L1522-L1619)

```diff
-       let pU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : VU;
-       if (!(0, nU.h)(UU.width)) throw new Error("Texture size must be a power of two");
-       const wU = (0, OU.m)(UU.width) + 1,
-         qU = UU.ZH();
-       let uU = !1,
-         AU = !1,
-         lU = null,
-         JU = null,
-         WU = null;
-       const aU = qU.getCaps();
-       aU.textureLOD ? qU._features.supportRenderAndCopyToLodForFloatTextures ? aU.textureHalfFloatRender && aU.textureHalfFloatLinearFiltering ? (uU = !0, UU.type = 2) : aU.textureFloatRender && aU.textureFloatLinearFiltering && (uU = !0, UU.type = 1) : uU = !1 : (uU = !1, AU = F … [truncated]
-       let zU = 0;
-       if (uU) qU.isWebGPU ? (zU = 1, await eU.e(399).then((() => eU(67225)))) : await eU.e(389).then((() => eU(67230))), lU = new fU("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, qU, !1, void 0, UU.type, void 0, null, !1, void 0, zU), UU._isRGBD = !1, UU.invertY = !1, JU =  … [truncated]
-         generateDepthBuffer: !1,
-         generateMipMaps: !0,
-         generateStencilBuffer: !1,
- ... (82 more removed lines; see GitHub link above)
+       const Me = xe(Pe),
+         qe = await (0, le.m)(ee, Me);
```

#### 9. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L1621-L1794` → after: `L50-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L50-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L50-L66) · [Before (L1621-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L1621-L1794)

```diff
-       const nU = new pU.c;
-       FU.s.FromArrayToRef(eU.x, 0, nU.x), FU.s.FromArrayToRef(eU.y, 0, nU.y), FU.s.FromArrayToRef(eU.z, 0, nU.z), FU.s.FromArrayToRef(eU.xx, 0, nU.xx), FU.s.FromArrayToRef(eU.yy, 0, nU.yy), FU.s.FromArrayToRef(eU.zz, 0, nU.zz), FU.s.FromArrayToRef(eU.yz, 0, nU.yz), FU.s.FromArray … [truncated]
-     }
-     var vU = eU(56294);
-     let PU = !1;
-     class dU {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(UU, jU, eU, nU, FU) {
-         if (Array.isArray(UU)) return;
-         const OU = iU(UU);
-         if (OU) {
-           jU.width = OU.width, jU.height = OU.width;
-           try {
-             PU || (PU = !0, TU.c.prototype._sphericalPolynomialTargetSize = 0, TU.c.prototype.forceSphericalPolynomialsRecompute = function() {
- ... (158 more removed lines; see GitHub link above)
+       const ye = new Set([Re(Pe), "package.json"]);
+       if (Ne)
+         for (const le of Object.keys(Pe.files)) ye.add(le);
+       const Ye = await me(qe),
+         te = new Set;
+       for (const xe of Ye) {
+         if (ye.has(xe)) continue;
+         await (0, le.G)(ee, `${Me}/${xe}`);
+         const Pe = xe.split("/");
+         for (let ee = 1; ee < Pe.length; ee++) te.add(Pe.slice(0, ee).join("/"))
+       }
+       const se = [...te].sort(((ee, Pe) => Pe.split("/").length - ee.split("/").length));
+       for (const xe of se) try {
+         await (0, le.G)(ee, `${Me}/${xe}`)
+       } catch (Qe) {
+         if (Qe instanceof DOMException && "InvalidModificationError" === Qe.name) continue;
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/378.js` (Changed code · before: `L2123-L2146` → after: `L70-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98aceR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3c0bd8223be09a003a3f76c7219e93772392b073359c6a84f5fa68b78c98ace) · [After (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/378.js#L70-L107) · [Before (L2123-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/378.js#L2123-L2146)

```diff
-     function zU(UU, jU, eU, nU) {
-       let FU = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== FU || nU || (FU = ""), aU(UU, jU, eU, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", FU, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         nU && nU(UU)
-       }))
-     }
- 
-     function fU() {
-       uU && (uU?.then((UU => {
-         UU.canvas instanceof HTMLCanvasElement && UU.canvas.remove(), UU.dumpEngine && (UU.dumpEngine.engine.dispose(), UU.dumpEngine.renderer.dispose(), UU.dumpEngine.wrapper.dispose())
-       })), uU = null)
-     }
-     const tU = {
-       DumpData: zU,
-       DumpDataAsync: aU,
-       DumpFramebuffer: WU,
- ... (8 more removed lines; see GitHub link above)
+     function ue(ee) {
+       const Pe = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const Me of Object.values(Ye.f)) Pe[Me.specifier] = [`.${Me.typesVfsPath}`];
+       const Ne = [];
+       for (const Me of ee)
+         for (const ee of Object.keys(Me.files)) Ne.push(Qe((0, te.r)(Me.name, ee)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/379.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/379.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72)

#### 1. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/379.js#L4-L6)

```diff
-   56297: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       _IESTextureLoader: () => KU
+   55599: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => se
```

#### 2. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L8` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/379.js#L8-L156) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/379.js#L8)

```diff
-     var nU = eU(43562);
+     var Me = Ne(43110),
+       qe = Ne(43127),
+       ye = Ne(43107),
+       Ye = Ne(43117),
+       te = Ne(43184);
+     class le {
+       constructor(ee, Pe, Ne, Me) {
+         this.name = ee, this.worldAxisForNormal = Pe, this.worldAxisForFileX = Ne, this.worldAxisForFileY = Me
+       }
+     }
+     class se {
+       static _NearestPow2Floor(ee) {
+         return ee <= 1 ? 1 : 1 << Math.floor(Math.log2(ee))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(ee) {
+         if (!ee.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L11` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/379.js#L159) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/379.js#L11)

```diff
-       return UU.split(" ").filter((UU => "" !== UU)).map((UU => parseFloat(UU)))
+       return ee.charCodeAt(0) + (ee.charCodeAt(1) << 8) + (ee.charCodeAt(2) << 16) + (ee.charCodeAt(3) << 24)
```

#### 4. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L13-L17` → after: `L161-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L161-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/379.js#L161-L426) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/379.js#L13-L17)

```diff
- 
-     function OU(UU, jU, eU) {
-       for (; eU.length !== jU;) {
-         const jU = FU(UU.lines[UU.index++]);
-         eU.push(...jU)
+     const Qe = se("DXT1"),
+       xe = se("DXT3"),
+       Re = se("DXT5"),
+       Le = se("DX10");
+     class me {
+       static GetDDSInfo(ee) {
+         const Pe = new Int32Array(ee.buffer, ee.byteOffset, 31),
+           Ne = new Int32Array(ee.buffer, ee.byteOffset, 35);
+         let Me = 1;
+         Pe[2] & te && (Me = Math.max(1, Pe[7]));
+         const qe = Pe[21],
+           ye = qe === Le ? Ne[32] : 0;
+         let Ye = 0;
+         switch (qe) {
+           case 113:
+             Ye = 2;
+ ... (250 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/379.js` (Changed code · before: `L20-L101` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a2398c129baefde5a4eb7d8e839fe4f7d79108a225d38cfdb7dc10cb356d9c72) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/379.js#L429) · [Before (L20-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/379.js#L20-L101)

```diff
- 
-     function pU(UU, jU, eU) {
-       let FU = 0,
-         OU = 0,
-         pU = 0,
-         KU = 0,
-         TU = 0,
-         wU = 0;
-       for (let nU = 0; nU < UU.numberOfHorizontalAngles - 1; nU++)
-         if (eU < UU.horizontalAngles[nU + 1] || nU === UU.numberOfHorizontalAngles - 2) {
-           OU = nU, pU = UU.horizontalAngles[nU], KU = UU.horizontalAngles[nU + 1];
-           break
-         } for (let nU = 0; nU < UU.numberOfVerticalAngles - 1; nU++)
-         if (jU < UU.verticalAngles[nU + 1] || nU === UU.numberOfVerticalAngles - 2) {
-           FU = nU, TU = UU.verticalAngles[nU], wU = UU.verticalAngles[nU + 1];
-           break
- ... (66 more removed lines; see GitHub link above)
+     me.StoreLODInAlphaChannel = !1
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/380.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/380.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355)

#### 1. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/380.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/380.js#L2)

```diff
- export const ids = [380];
+ export const ids = [379, 380];
```

#### 2. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/380.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/380.js#L4)

```diff
-   56312: (UU, jU, eU) => {
+   55613: (ee, Pe, Ne) => {
```

#### 3. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/380.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/380.js#L6)

```diff
-       _BasisTextureLoader: () => fU
+       _DDSTextureLoader: () => ye
```

#### 4. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L8-L202` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/380.js#L8-L18) · [Before (L8-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/380.js#L8-L202)

```diff
-     var nU, FU = eU(43673),
-       OU = eU(43397),
-       pU = eU(45966),
-       KU = eU(43372);
- 
-     function TU() {
-       const UU = 0,
-         jU = 1,
-         eU = 2,
-         nU = 3,
-         FU = 6,
-         OU = 8,
-         pU = 9,
-         KU = 10,
-         TU = 14;
-       let wU = null;
- ... (179 more removed lines; see GitHub link above)
+     var Me = Ne(43107),
+       qe = Ne(55590);
+     class ye {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(ee, Pe, Ne, ye) {
+         const Ye = Pe.IH();
+         let te, le = !1,
+           se = 1e3;
+         if (Array.isArray(ee))
```

#### 5. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L205-L213` → after: `L21-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L21-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/380.js#L21-L212) · [Before (L205-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/380.js#L205-L213)

```diff
-             eU._uploadCompressedDataToTextureDirectly(UU, nU, OU.width, OU.height, OU.transcodedPixels, FU, jU)
-           }!eU._features.basisNeedsPOT || Math.log2(UU.width) % 1 === 0 && Math.log2(UU.height) % 1 === 0 || (OU.d.Warn("Loaded .basis texture width and height are not a power of two. Texture wrapping will be set to Texture.CLAMP_ADDRESSMODE as other modes are not supported with  … [truncated]
-         }
-       }
-     }, zU = {
-       JSModuleURL: wU.JSModuleURL,
-       WasmModuleURL: wU.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (UU, jU) => {
-         let eU;
+             te = qe.DDSTools.GetDDSInfo(Ne), Pe.width = te.width, Pe.height = te.height, le = (te.isRGB || te.isLuminance || te.mipmapCount > 1) && Pe.generateMipMaps, Ye._unpackFlipY(te.isCompressed), qe.DDSTools.UploadDDSLevels(Ye, Pe, Ne, te, le, 6, -1, Me), te.isFourCC || 1 ! … [truncated]
+           } else {
+             const ye = ee;
+             te = qe.DDSTools.GetDDSInfo(ye), Pe.width = te.width, Pe.height = te.height, Ne && (te.sphericalPolynomial = new Me.e), le = (te.isRGB || te.isLuminance || te.mipmapCount > 1) && Pe.generateMipMaps, Ye._unpackFlipY(te.isCompressed), qe.DDSTools.UploadDDSLevels(Ye, Pe, … [truncated]
+           }
+         Ye._setCubeMapTextureParams(Pe, le, se), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), ye && ye({
+           isDDS: !0,
+           width: Pe.width,
+           info: te,
+           data: ee,
+           texture: Pe
+         })
+       }
+       loadData(ee, Pe, Ne) {
+         const Me = qe.DDSTools.GetDDSInfo(ee),
+           ye = (Me.isRGB || Me.isLuminance || Me.mipmapCount > 1) && Pe.generateMipMaps && Math.max(Me.width, Me.height) >> Me.mipmapCount - 1 === 1;
+ ... (176 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/380.js` (Changed code · before: `L215-L283` → after: `L214-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1f85e9856f8fe2604e04db2e28401d6f679fd341e068a74ce45622577c923355) · [After (L214-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/380.js#L214-L465) · [Before (L215-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/380.js#L215-L283)

```diff
-           case nU.cTFETC1:
-             eU = 36196;
-             break;
-           case nU.cTFBC1:
-             eU = 33776;
-             break;
-           case nU.cTFBC4:
-             eU = 33779;
-             break;
-           case nU.cTFASTC_4x4:
-             eU = 37808;
-             break;
-           case nU.cTFETC2:
-             eU = 37496;
-             break;
-           case nU.cTFBC7:
- ... (53 more removed lines; see GitHub link above)
+           case 113:
+             Ye = 2;
+             break;
+           case 116:
+             Ye = 1;
+             break;
+           case Le:
+             if (10 === ye) {
+               Ye = 2;
+               break
+             }
+             if (2 === ye) {
+               Ye = 1;
+               break
+             }
+         }
+ ... (236 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/381.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/381.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543)

#### 1. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L4)

```diff
-   56335: (UU, jU, eU) => {
+   55628: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L6)

```diff
-       _HDRTextureLoader: () => qU
+       _ENVTextureLoader: () => be
```

#### 3. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L8` → after: `L8-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L8-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L8-L574) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L8)

```diff
-     var nU = eU(43547);
+     var Me = Ne(43062),
+       qe = Ne(43110),
+       ye = Ne(43127),
+       Ye = Ne(43107),
+       te = Ne(42931),
+       le = Ne(43141),
+       se = (Ne(43234), Ne(43148)),
+       Qe = Ne(43258),
+       xe = Ne(42938),
+       Re = Ne(42948),
+       Le = Ne(43155),
+       me = Ne(43177),
+       he = Ne(43137),
+       ue = Ne(43016),
+       He = Ne(55630);
+     let Xe = (() => {
+ ... (551 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L10-L41` → after: `L576-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L576-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L576-L813) · [Before (L10-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L10-L41)

```diff
-       static ConvertPanoramaToCubemap(UU, jU, eU, nU) {
-         let FU, OU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           pU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!UU) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (UU.length != jU * eU * 3) {
-           if (UU.length != jU * eU * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           FU = 4
-         } else FU = 3;
-         return {
-           front: this.CreateCubemapTexture(nU, this.FACE_FRONT, UU, jU, eU, OU, pU, FU),
-           back: this.CreateCubemapTexture(nU, this.FACE_BACK, UU, jU, eU, OU, pU, FU),
-           left: this.CreateCubemapTexture(nU, this.FACE_LEFT, UU, jU, eU, OU, pU, FU),
-           right: this.CreateCubemapTexture(nU, this.FACE_RIGHT, UU, jU, eU, OU, pU, FU),
-           up: this.CreateCubemapTexture(nU, this.FACE_UP, UU, jU, eU, OU, pU, FU),
-           down: this.CreateCubemapTexture(nU, this.FACE_DOWN, UU, jU, eU, OU, pU, FU),
-           size: nU,
- ... (16 more removed lines; see GitHub link above)
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(ee) {
+         this._renderList !== ee && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), ee && (this._unObserveRenderList = (0, ze.g)(ee, this._renderListHasChanged)), this._renderList = ee)
+       }
+       get disableImageProcessing() {
+         return this._disableImageProcessing
+       }
+       set disableImageProcessing(ee) {
+         ee !== this._disableImageProcessing && (this._disableImageProcessing = ee, this._scene.markAllMaterialsAsDirty(64))
+       }
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(ee) {
+ ... (222 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L43-L50` → after: `L815-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L815-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L815-L840) · [Before (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L43-L50)

```diff
-             let OU = jU[0],
-               TU = jU[2];
-             for (let jU = 0; jU < UU; jU++)
-               for (let uU = 0; uU < qU; uU++) {
-                 const qU = TU.subtract(OU).scale(aU).add(OU);
-                 qU.normalize();
-                 const uU = this.CalcProjectionSpherical(qU, eU, nU, FU, KU, pU);
-                 wU[zU * UU * 3 + 3 * jU + 0] += uU.r * AU, wU[zU * UU * 3 + 3 * jU + 1] += uU.g * AU, wU[zU * UU * 3 + 3 * jU + 2] += uU.b * AU, OU = OU.add(lU), TU = TU.add(JU)
+             const Me = ye[Ye];
+             if (Me && !Me.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(Me, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!Me.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let ye, Ye;
+               if (se) {
+                 const ee = Me._internalAbstractMeshDataInfo._currentLOD.get(se);
+                 ee && ee[1] === Pe ? ye = ee[0] : (ye = Ne.customLODSelector ? Ne.customLODSelector(Me, se) : Me.getLOD(se), ee ? (ee[0] = ye, ee[1] = Pe) : Me._internalAbstractMeshDataInfo._currentLOD.set(se, [ye, Pe]))
+               } else ye = Me;
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L52` → after: `L842-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L842-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L842-L848) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L52)

```diff
-             aU += WU * uU
+             }
+           }
+         }
+         if (this.enableBoundingBoxRendering && Qe && Pe)
+           for (let xe = 0; xe < Qe.renderList.length; xe++) {
+             const ee = Qe.renderList.data[xe];
+             this._activeBoundingBoxes.push(ee)
```

#### 7. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L56-L72` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L862-L885) · [Before (L56-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L56-L72)

```diff
-       static CalcProjectionSpherical(UU, jU, eU, nU, FU, OU) {
-         let pU = Math.atan2(UU.z, UU.x);
-         const KU = Math.acos(UU.y);
-         for (; pU < -Math.PI;) pU += 2 * Math.PI;
-         for (; pU > Math.PI;) pU -= 2 * Math.PI;
-         let TU = pU / Math.PI;
-         const wU = KU / Math.PI;
-         TU = .5 * TU + .5;
-         let qU = Math.round(TU * eU);
-         qU < 0 ? qU = 0 : qU >= eU && (qU = eU - 1);
-         let uU = Math.round(wU * nU);
-         uU < 0 ? uU = 0 : uU >= nU && (uU = nU - 1);
-         const AU = OU ? nU - uU - 1 : uU;
-         return {
-           r: jU[AU * eU * FU + qU * FU + 0],
-           g: jU[AU * eU * FU + qU * FU + 1],
- ... (1 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(ee) {
+         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(ee, Pe, Ne, Me)
+       }
+       setRenderingAutoClearDepthStencil(ee, Pe) {
+         let Ne = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Me = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(ee, Pe, Ne, Me), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const ee = new De(this.name, this._scene, this.options);
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L76-L80` → after: `L898-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L898-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L898-L1297) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L76-L80)

```diff
- 
-     function OU(UU, jU, eU, nU, FU, OU) {
-       FU > 0 ? (FU = function(UU, jU) {
-         return jU > 1023 ? UU * Math.pow(2, 1023) * Math.pow(2, jU - 1023) : jU < -1074 ? UU * Math.pow(2, -1074) * Math.pow(2, jU + 1074) : UU * Math.pow(2, jU)
-       }(1, FU - 136), UU[OU + 0] = jU * FU, UU[OU + 1] = eU * FU, UU[OU + 2] = nU * FU) : (UU[OU + 0] = 0, UU[OU + 1] = 0, UU[OU + 2] = 0)
+     De.REFRESHRATE_RENDER_ONCE = 0, De.REFRESHRATE_RENDER_ONEVERYFRAME = 1, De.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var Je = Ne(43e3);
+     class ve extends Se.g {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(ee) {
+         this._objectRenderer.renderListPredicate = ee
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(ee) {
+         this._objectRenderer.renderList = ee
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L83` → after: `L1422-L1426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1422-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1422-L1426) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L83)

```diff
-     function pU(UU, jU) {
+     function oe(ee) {
+       const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
+       let Ne = 0;
+       for (let Ye = 0; Ye < Te.length; Ye++)
+         if (Pe.getUint8(Ne++) !== Te[Ye]) return Fe.c.Error("Not a babylon environment map"), null;
```

#### 10. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L85-L86` → after: `L1428-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1428-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1428-L1430) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L85-L86)

```diff
-       for (let FU = jU; FU < UU.length - jU && (eU = String.fromCharCode(UU[FU]), "\n" != eU); FU++) nU += eU;
-       return nU
+       for (; Me = Pe.getUint8(Ne++);) qe += String.fromCharCode(Me);
+       let ye = JSON.parse(qe);
+       return ye = ge(ye), ye.binaryDataPosition = Ne, ye.specular && (ye.specular.lodGenerationScale = ye.specular.lodGenerationScale || .8), ye
```

#### 11. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L90-L108` → after: `L1434-L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1434-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1434-L1438) · [Before (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L90-L108)

```diff
-       let jU = pU(UU, 0);
-       if ("#" != jU[0] || "?" != jU[1]) throw "Bad HDR Format.";
-       let eU = !1,
-         nU = !1,
-         FU = 0;
-       do {
-         FU += jU.length + 1, jU = pU(UU, FU), "FORMAT=32-bit_rle_rgbe" == jU ? nU = !0 : 0 == jU.length && (eU = !0)
-       } while (!eU);
-       if (!nU) throw "HDR Bad header format, unsupported FORMAT";
-       FU += jU.length + 1, jU = pU(UU, FU);
-       const OU = /^-Y (.*) \+X (.*)$/g.exec(jU);
-       if (!OU || OU.length < 3) throw "HDR Bad header format, no size";
-       const KU = parseInt(OU[2]),
-         TU = parseInt(OU[1]);
-       if (KU < 8 || KU > 32767) throw "HDR Bad header format, unsupported size";
-       return FU += jU.length + 1, {
- ... (3 more removed lines; see GitHub link above)
+       if (ee.version > 2) throw new Error(`Unsupported babylon environment map version "${ee.version}". Latest supported version is "2".`);
+       return 2 === ee.version ? ee : ee = {
+         ...ee,
+         version: 2,
+         imageType: Ee
```

#### 12. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L113-L134` → after: `L1443-L1451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1443-L1451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1443-L1451) · [Before (L113-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L113-L134)

```diff
-       return function(UU, jU) {
-         let eU = jU.height;
-         const nU = jU.width;
-         let FU, pU, KU, TU, qU, uU, AU, lU, JU = jU.dataPosition;
-         const WU = new ArrayBuffer(4 * nU),
-           aU = new Uint8Array(WU),
-           zU = new ArrayBuffer(jU.width * jU.height * 4 * 3),
-           fU = new Float32Array(zU);
-         for (; eU > 0;) {
-           if (FU = UU[JU++], pU = UU[JU++], KU = UU[JU++], TU = UU[JU++], 2 != FU || 2 != pU || 128 & KU || jU.width < 8 || jU.width > 32767) return wU(UU, jU);
-           if ((KU << 8 | TU) != nU) throw "HDR Bad header format, wrong scan line width";
-           for (uU = 0, lU = 0; lU < 4; lU++)
-             for (AU = (lU + 1) * nU; uU < AU;)
-               if (FU = UU[JU++], pU = UU[JU++], FU > 128) {
-                 if (qU = FU - 128, 0 == qU || qU > AU - uU) throw "HDR Bad Format, bad scanline data (run)";
-                 for (; qU-- > 0;) aU[uU++] = pU
- ... (6 more removed lines; see GitHub link above)
+       const Ne = (Pe = ge(Pe)).specular;
+       let Me = Math.log2(Pe.width);
+       if (Me = Math.round(Me) + 1, Ne.mipmaps.length !== 6 * Me) throw new Error(`Unsupported specular mipmaps number "${Ne.mipmaps.length}"`);
+       const qe = new Array(Me);
+       for (let ye = 0; ye < Me; ye++) {
+         qe[ye] = new Array(6);
+         for (let Me = 0; Me < 6; Me++) {
+           const Ye = Ne.mipmaps[6 * ye + Me];
+           qe[ye][Me] = new Uint8Array(ee.buffer, ee.byteOffset + Pe.binaryDataPosition + Ye.position, Ye.length)
```

#### 13. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L136-L137` → after: `L1453-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1453-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1453-L1454) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L136-L137)

```diff
-         return fU
-       }(UU, jU)
+       }
+       return qe
```

#### 14. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L141-L148` → after: `L1458-L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1458-L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1458-L1466) · [Before (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L141-L148)

```diff
-       let eU = jU.height;
-       const nU = jU.width;
-       let FU, pU, KU, TU, wU, qU = jU.dataPosition;
-       const uU = new ArrayBuffer(jU.width * jU.height * 4 * 3),
-         AU = new Float32Array(uU);
-       for (; eU > 0;) {
-         for (wU = 0; wU < jU.width; wU++) FU = UU[qU++], pU = UU[qU++], KU = UU[qU++], TU = UU[qU++], OU(AU, FU, pU, KU, TU, (jU.height - eU) * nU * 3 + 3 * wU);
-         eU--
+       Pe = ge(Pe);
+       const Ne = new Array(6),
+         Me = Pe.irradiance?.irradianceTexture;
+       if (Me) {
+         if (6 !== Me.faces.length) throw new Error(`Incorrect irradiance texture faces number "${Me.faces.length}"`);
+         for (let qe = 0; qe < 6; qe++) {
+           const ye = Me.faces[qe];
+           Ne[qe] = new Uint8Array(ee.buffer, ee.byteOffset + Pe.binaryDataPosition + ye.position, ye.length)
+         }
```

#### 15. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L152` → after: `L1470-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1470-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1470-L1625) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L152)

```diff
-     FU.FACE_LEFT = [new nU.s(-1, -1, -1), new nU.s(1, -1, -1), new nU.s(-1, 1, -1), new nU.s(1, 1, -1)], FU.FACE_RIGHT = [new nU.s(1, -1, 1), new nU.s(-1, -1, 1), new nU.s(1, 1, 1), new nU.s(-1, 1, 1)], FU.FACE_FRONT = [new nU.s(1, -1, -1), new nU.s(1, -1, 1), new nU.s(1, 1, -1), … [truncated]
+ 
+     function Be(ee, Pe, Ne) {
+       const Me = (Ne = ge(Ne)).specular;
+       if (!Me) return Promise.resolve([]);
+       ee._lodGenerationScale = Me.lodGenerationScale;
+       const ye = [],
+         Ye = Ge(Pe, Ne);
+       ye.push(fe(ee, Ye, Ne.imageType));
+       const te = Ne.irradiance?.irradianceTexture;
+       if (te) {
+         const Me = re(Pe, Ne);
+         let Ye = null;
+         Ne.irradiance?.irradianceTexture?.dominantDirection && (Ye = qe.q.FromArray(Ne.irradiance.irradianceTexture.dominantDirection)), ye.push(Ie(ee, Me, te.size, Ne.imageType, Ye))
+       }
+       return Promise.all(ye)
+     }
+ ... (140 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/381.js` (Changed code · before: `L157-L169` → after: `L1630-L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543R1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-bfcf7f1967d4686f9930c04a2f90e2553e95717c0aee9fac8e43a91a86271543) · [After (L1630-L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/381.js#L1630-L1913) · [Before (L157-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/381.js#L157-L169)

```diff
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(UU, jU, eU) {
-         const nU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
-           FU = KU(nU),
-           OU = TU(nU, FU),
-           pU = FU.width * FU.height,
-           wU = new Float32Array(4 * pU);
-         for (let KU = 0; KU < pU; KU += 1) wU[4 * KU] = OU[3 * KU], wU[4 * KU + 1] = OU[3 * KU + 1], wU[4 * KU + 2] = OU[3 * KU + 2], wU[4 * KU + 3] = 1;
-         eU(FU.width, FU.height, jU.generateMipMaps, !1, (() => {
-           const UU = jU.ZH();
-           jU.type = 1, jU.format = 5, jU._gammaSpace = !1, UU._uploadDataToTextureDirectly(jU, wU)
+       loadCubeData(ee, Pe, Ne, Me, qe) {
+         if (Array.isArray(ee)) return;
+         const ye = oe(ee);
+         if (ye) {
+           Pe.width = ye.width, Pe.height = ye.width;
+           try {
+             ae || (ae = !0, le.d.prototype._sphericalPolynomialTargetSize = 0, le.d.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(le.d.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = ce.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = ee, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+ ... (268 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/382.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/382.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1)

#### 1. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L4)

```diff
-   56338: (UU, jU, eU) => {
+   55607: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L6)

```diff
-       _KTXTextureLoader: () => WU
+       _IESTextureLoader: () => te
```

#### 3. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L111` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L8) · [Before (L8-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L8-L111)

```diff
-     var nU = eU(43397);
-     class FU {
-       constructor(UU, jU) {
-         if (this.data = UU, this.isInvalid = !1, !FU.IsValid(UU)) return this.isInvalid = !0, void nU.d.Error("texture missing KTX identifier");
-         const eU = Uint32Array.BYTES_PER_ELEMENT,
-           OU = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * eU),
-           pU = 67305985 === OU.getUint32(0, !0);
-         return this.glType = OU.getUint32(1 * eU, pU), this.glTypeSize = OU.getUint32(2 * eU, pU), this.glFormat = OU.getUint32(3 * eU, pU), this.glInternalFormat = OU.getUint32(4 * eU, pU), this.glBaseInternalFormat = OU.getUint32(5 * eU, pU), this.pixelWidth = OU.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(UU, jU) {
-         switch (this.loadType) {
-           case FU.COMPRESSED_2D:
-             this._upload2DCompressedLevels(UU, jU);
-           case FU.TEX_2D:
-           case FU.COMPRESSED_3D:
-           case FU.TEX_3D:
- ... (88 more removed lines; see GitHub link above)
+     var Me = Ne(43127);
```

#### 4. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L113-L115` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L10-L11) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L113-L115)

```diff
-     function uU(UU, jU) {
-       const eU = jU?.jsDecoderModule || KTX2DECODER;
-       UU && (UU.wasmBaseUrl && (eU.Transcoder.WasmBaseUrl = UU.wasmBaseUrl), UU.wasmUASTCToASTC && (eU.LiteTranscoder_UASTC_ASTC.WasmModuleURL = UU.wasmUASTCToASTC), UU.wasmUASTCToBC7 && (eU.LiteTranscoder_UASTC_BC7.WasmModuleURL = UU.wasmUASTCToBC7), UU.wasmUASTCToRGBA_UNORM &&  … [truncated]
+     function qe(ee) {
+       return ee.split(" ").filter((ee => "" !== ee)).map((ee => parseFloat(ee)))
```

#### 5. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L118-L301` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L14-L17) · [Before (L118-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L118-L301)

```diff
-     function AU(UU) {
-       let jU;
-       "undefined" === typeof UU && "undefined" !== typeof KTX2DECODER && (UU = KTX2DECODER), onmessage = eU => {
-         if (eU.data) switch (eU.data.action) {
-           case "init": {
-             const nU = eU.data.urls;
-             nU && (nU.jsDecoderModule && "undefined" === typeof UU && (importScripts(nU.jsDecoderModule), UU = KTX2DECODER), uU(nU)), eU.data.wasmBinaries && uU(void 0, {
-               ...eU.data.wasmBinaries,
-               jsDecoderModule: UU
-             }), jU = new UU.KTX2Decoder, postMessage({
-               action: "init"
-             });
-             break
-           }
-           case "setDefaultDecoderOptions":
-             UU.KTX2Decoder.DefaultDecoderOptions = eU.data.options;
- ... (168 more removed lines; see GitHub link above)
+     function ye(ee, Pe, Ne) {
+       for (; Ne.length !== Pe;) {
+         const Pe = qe(ee.lines[ee.index++]);
+         Ne.push(...Pe)
```

#### 6. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L305-L350` → after: `L21-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L21-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L21-L44) · [Before (L305-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L305-L350)

```diff
-     function JU(UU) {
-       switch (UU) {
-         case 35916:
-           return 33776;
-         case 35918:
-           return 33778;
-         case 35919:
-           return 33779;
-         case 37493:
-           return 37492;
-         case 37497:
-           return 37496;
-         case 37495:
-           return 37494;
-         case 37840:
-           return 37808;
- ... (30 more removed lines; see GitHub link above)
+     function Ye(ee, Pe, Ne) {
+       let qe = 0,
+         ye = 0,
+         Ye = 0,
+         te = 0,
+         le = 0,
+         se = 0;
+       for (let Me = 0; Me < ee.numberOfHorizontalAngles - 1; Me++)
+         if (Ne < ee.horizontalAngles[Me + 1] || Me === ee.numberOfHorizontalAngles - 2) {
+           ye = Me, Ye = ee.horizontalAngles[Me], te = ee.horizontalAngles[Me + 1];
+           break
+         } for (let Me = 0; Me < ee.numberOfVerticalAngles - 1; Me++)
+         if (Pe < ee.verticalAngles[Me + 1] || Me === ee.numberOfVerticalAngles - 2) {
+           qe = Me, le = ee.verticalAngles[Me], se = ee.verticalAngles[Me + 1];
+           break
+         } const Qe = te - Ye,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L426-L434` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L50-L51) · [Before (L426-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L426-L434)

```diff
-       loadCubeData(UU, jU, eU, nU) {
-         if (Array.isArray(UU)) return;
-         jU._invertVScale = !jU.invertY;
-         const OU = jU.ZH(),
-           pU = new FU(UU, 6),
-           KU = JU(pU.glInternalFormat);
-         null !== KU ? (jU.format = KU, jU._useSRGBBuffer = OU._getUseSRGBBuffer(!0, !jU.generateMipMaps), jU._gammaSpace = !0) : jU.format = pU.glInternalFormat;
-         const TU = pU.numberOfMipmapLevels > 1 && jU.generateMipMaps;
-         OU._unpackFlipY(!0), pU.uploadLevels(jU, jU.generateMipMaps), jU.width = pU.pixelWidth, jU.height = pU.pixelHeight, OU._setCubeMapTextureParams(jU, TU, pU.numberOfMipmapLevels - 1), jU.isReady = !0, jU.onLoadedObservable.notifyObservers(jU), jU.onLoadedObservable.clear(), … [truncated]
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/bloxd.io/chunks/js/382.js` (Changed code · before: `L436-L450` → after: `L53-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-26862d50d85129c241fe35b7af700a186b7401633cb506a43bf7b88cc5e58fd1) · [After (L53-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/382.js#L53-L99) · [Before (L436-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/382.js#L436-L450)

```diff
-       loadData(UU, jU, eU, OU) {
-         if (FU.IsValid(UU)) {
-           jU._invertVScale = !jU.invertY;
-           const nU = new FU(UU, 1),
-             OU = JU(nU.glInternalFormat);
-           null !== OU ? (jU.format = OU, jU._useSRGBBuffer = jU.ZH()._getUseSRGBBuffer(!0, !jU.generateMipMaps), jU._gammaSpace = !0) : jU.format = nU.glInternalFormat, eU(nU.pixelWidth, nU.pixelHeight, jU.generateMipMaps, !0, (() => {
-             nU.uploadLevels(jU, jU.generateMipMaps)
-           }), nU.isInvalid)
-         } else if (lU.IsValid(UU)) {
-           new lU(jU.ZH())._uploadAsync(UU, jU, OU).then((() => {
-             eU(jU.width, jU.height, jU.generateMipMaps, !0, (() => {}), !1)
-           }), (UU => {
-             nU.d.Warn(`Failed to load KTX2 texture data: ${UU.message}`), eU(0, 0, !1, !1, (() => {}), !0)
-           }))
-         } else nU.d.Error("texture missing KTX identifier"), eU(0, 0, !1, !1, (() => {}), !0)
+       loadData(ee, Pe, Ne) {
+         const Me = function(ee) {
+           const Pe = {
+               lines: new TextDecoder("utf-8").decode(ee).split("\n"),
+               index: 0
+             },
+             Ne = {
+               version: Pe.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (Pe.index = 1; Pe.lines.length > 0 && !Pe.lines[Pe.index].includes("TILT=");) Pe.index++;
+           Pe.lines[Pe.index].includes("INCLUDE"), Pe.index++;
+ ... (31 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/383.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/383.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8)

#### 1. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L4)

```diff
-   56344: (UU, jU, eU) => {
+   55620: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L6)

```diff
-       _TGATextureLoader: () => KU
+       _BasisTextureLoader: () => Xe
```

#### 3. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L8)

```diff
-     var nU = eU(43397);
+     var Me, qe = Ne(43243),
+       ye = Ne(42956),
+       Ye = Ne(45456),
+       te = Ne(42931);
```

#### 4. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L10-L25` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L13-L23) · [Before (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L10-L25)

```diff
-     function FU(UU) {
-       let jU = 0;
-       return {
-         id_length: UU[jU++],
-         colormap_type: UU[jU++],
-         image_type: UU[jU++],
-         colormap_index: UU[jU++] | UU[jU++] << 8,
-         colormap_length: UU[jU++] | UU[jU++] << 8,
-         colormap_size: UU[jU++],
-         origin: [UU[jU++] | UU[jU++] << 8, UU[jU++] | UU[jU++] << 8],
-         width: UU[jU++] | UU[jU++] << 8,
-         height: UU[jU++] | UU[jU++] << 8,
-         pixel_size: UU[jU++],
-         flags: UU[17]
-       }
-     }
+     function le() {
+       const ee = 0,
+         Pe = 1,
+         Ne = 2,
+         Me = 3,
+         qe = 6,
+         ye = 8,
+         Ye = 9,
+         te = 10,
+         le = 14;
+       let se = null;
```

#### 5. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L27-L66` → after: `L25-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L25-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L25-L58) · [Before (L27-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L27-L66)

```diff
-     function OU(UU, jU) {
-       if (jU.length < 19) return void nU.d.Error("Unable to load TGA file - Not enough data to contain header");
-       let eU = 18;
-       const OU = FU(jU);
-       if (OU.id_length + eU > jU.length) return void nU.d.Error("Unable to load TGA file - Not enough data");
-       eU += OU.id_length;
-       let KU, TU = !1,
-         wU = !1,
-         qU = !1;
-       switch (OU.image_type) {
-         case 9:
-           TU = !0;
-         case 1:
-           wU = !0;
-           break;
-         case 10:
- ... (24 more removed lines; see GitHub link above)
+       function Qe(ee, Pe, Ne, Me, qe) {
+         const ye = ee.getImageTranscodedSizeInBytes(Pe, Ne, Me);
+         let Ye = new Uint8Array(ye);
+         if (!ee.transcodeImage(Ye, Pe, Ne, Me, 1, 0)) return null;
+         if (qe) {
+           Ye = function(ee, Pe, Ne, Me) {
+             const qe = new Uint16Array(4),
+               ye = new Uint16Array(Ne * Me),
+               Ye = Ne / 4,
+               te = Me / 4;
+             for (let le = 0; le < te; le++)
+               for (let Me = 0; Me < Ye; Me++) {
+                 const te = Pe + 8 * (le * Ye + Me);
+                 qe[0] = ee[te] | ee[te + 1] << 8, qe[1] = ee[te + 2] | ee[te + 3] << 8, qe[2] = (2 * (31 & qe[0]) + 1 * (31 & qe[1])) / 3 | (2 * (2016 & qe[0]) + 1 * (2016 & qe[1])) / 3 & 2016 | (2 * (63488 & qe[0]) + 1 * (63488 & qe[1])) / 3 & 63488, qe[3] = (2 * (31 & qe[1]) +  … [truncated]
+                 for (let Pe = 0; Pe < 4; Pe++) {
+                   const Ye = ee[te + 4 + Pe];
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L68-L86` → after: `L60-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L60-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L60-L135) · [Before (L68-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L68-L86)

```diff
-       } else KU = jU.subarray(eU, eU + (wU ? OU.width * OU.height : AU));
-       switch ((48 & OU.flags) >> 4) {
-         default:
-         case 2:
-           JU = 0, aU = 1, tU = OU.width, WU = 0, zU = 1, fU = OU.height;
-           break;
-         case 0:
-           JU = 0, aU = 1, tU = OU.width, WU = OU.height - 1, zU = -1, fU = -1;
-           break;
-         case 3:
-           JU = OU.width - 1, aU = -1, tU = -1, WU = 0, zU = 1, fU = OU.height;
-           break;
-         case 1:
-           JU = OU.width - 1, aU = -1, tU = -1, WU = OU.height - 1, zU = -1, fU = -1
-       }
-       const HU = "_getImageData" + (qU ? "Grey" : "") + OU.pixel_size + "bits",
- ... (3 more removed lines; see GitHub link above)
+           se || (se = BASIS({
+             wasmBinary: xe.data.wasmBinary
+           })), null !== se && se.then((ee => {
+             BASIS = ee, ee.initializeBasis(), postMessage({
+               action: "init"
+             })
+           }))
+         } else if ("transcode" === xe.data.action) {
+           const se = xe.data.config,
+             Re = xe.data.imageData,
+             Le = new BASIS.BasisFile(Re),
+             me = function(ee) {
+               const Pe = ee.getHasAlpha(),
+                 Ne = ee.getNumImages(),
+                 Me = [];
+               for (let qe = 0; qe < Ne; qe++) {
+ ... (60 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L88-L98` → after: `L137-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L137-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L137-L233) · [Before (L88-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L88-L98)

```diff
-       GetTGAHeader: FU,
-       UploadContent: OU,
-       _getImageData8bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
-         const wU = eU,
-           qU = jU,
-           uU = UU.width,
-           AU = UU.height;
-         let lU, JU, WU, aU = 0;
-         const zU = new Uint8Array(uU * AU * 4);
-         for (WU = nU; WU !== OU; WU += FU)
-           for (JU = pU; JU !== TU; JU += KU, aU++) lU = wU[aU], zU[4 * (JU + uU * WU) + 3] = 255, zU[4 * (JU + uU * WU) + 2] = qU[3 * lU + 0], zU[4 * (JU + uU * WU) + 1] = qU[3 * lU + 1], zU[4 * (JU + uU * WU) + 0] = qU[3 * lU + 2];
+       JSModuleURL: `${qe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${qe.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let Qe = null,
+       xe = null,
+       Re = 0;
+     const Le = async () => (Qe || (Qe = new Promise(((ee, Pe) => {
+       xe ? ee(xe) : qe.f.LoadFileAsync(qe.f.GetBabylonScriptURL(se.WasmModuleURL)).then((Ne => {
+         if ("function" !== typeof URL) return Pe("Basis transcoder requires an environment with a URL constructor");
+         const Me = URL.createObjectURL(new Blob([`(${le})()`], {
+           type: "application/javascript"
+         }));
+         xe = new Worker(Me), async function(ee, Pe, Ne) {
+           return await new Promise(((Me, ye) => {
+             const Ye = Pe => {
+               "init" === Pe.data.action ? (ee.removeEventListener("message", Ye), Me(ee)) : "error" === Pe.data.action && ye(Pe.data.error || "error initializing worker")
+ ... (81 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L101-L156` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L236-L237) · [Before (L101-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L101-L156)

```diff
-       _getImageData16bits: function(UU, jU, eU, nU, FU, OU, pU, KU, TU) {
-         const wU = eU,
-           qU = UU.width,
-           uU = UU.height;
-         let AU, lU, JU, WU = 0;
-         const aU = new Uint8Array(qU * uU * 4);
-         for (JU = nU; JU !== OU; JU += FU)
-           for (lU = pU; lU !== TU; lU += KU, WU += 2) {
-             AU = wU[WU + 0] + (wU[WU + 1] << 8);
-             const UU = 255 * ((31744 & AU) >> 10) / 31 | 0,
-               jU = 255 * ((992 & AU) >> 5) / 31 | 0,
-               eU = 255 * (31 & AU) / 31 | 0;
-             aU[4 * (lU + qU * JU) + 0] = UU, aU[4 * (lU + qU * JU) + 1] = jU, aU[4 * (lU + qU * JU) + 2] = eU, aU[4 * (lU + qU * JU) + 3] = 32768 & AU ? 0 : 255
-           }
-         return aU
-       },
- ... (40 more removed lines; see GitHub link above)
+       TranscodeAsync: me,
+       LoadTextureFromTranscodeResult: ue
```

#### 9. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L162-L163` → after: `L243-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L243-L261) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L162-L163)

```diff
-       loadCubeData() {
-         throw ".env not supported in Cube."
+       loadCubeData(ee, Pe, Ne, Me, ye) {
+         if (Array.isArray(ee)) return;
+         const Ye = Pe.IH().getCaps(),
+           te = {
+             supportedCompressionFormats: {
+               etc1: !!Ye.etc1,
+               s3tc: !!Ye.s3tc,
+               pvrtc: !!Ye.pvrtc,
+               etc2: !!Ye.etc2,
+               astc: !!Ye.astc,
+               bc7: !!Ye.bptc
+             }
+           };
+         me(ee, te).then((ee => {
+           const Ne = ee.fileInfo.images[0].levels.length > 1 && Pe.generateMipMaps;
+           ue(Pe, ee), Pe.IH()._setCubeMapTextureParams(Pe, Ne), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), Me && Me()
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/383.js` (Changed code · before: `L166-L169` → after: `L264-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-75e63f634b798a31e9f458cf894c02b1e4c27d55e609d80618a431e1bf441de8) · [After (L264-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/383.js#L264-L282) · [Before (L166-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/383.js#L166-L169)

```diff
-         const nU = new Uint8Array(UU.buffer, UU.byteOffset, UU.byteLength),
-           pU = FU(nU);
-         eU(pU.width, pU.height, jU.generateMipMaps, !1, (() => {
-           OU(jU, nU)
+         const Me = Pe.IH().getCaps(),
+           ye = {
+             supportedCompressionFormats: {
+               etc1: !!Me.etc1,
+               s3tc: !!Me.s3tc,
+               pvrtc: !!Me.pvrtc,
+               etc2: !!Me.etc2,
+               astc: !!Me.astc,
+               bc7: !!Me.bptc
+             }
+           };
+         me(ee, ye).then((ee => {
+           const Me = ee.fileInfo.images[0].levels[0],
+             qe = ee.fileInfo.images[0].levels.length > 1 && Pe.generateMipMaps;
+           Ne(Me.width, Me.height, qe, -1 !== ee.format, (() => {
+             ue(Pe, ee)
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/384.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/384.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd)

#### 1. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L4)

```diff
-   56348: (UU, jU, eU) => {
+   55639: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L6-L7)

```diff
-       ReadExrDataAsync: () => uj,
-       _ExrTextureLoader: () => qj
+       _HDRTextureLoader: () => Qe
```

#### 3. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L9-L26` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L8-L75) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L9-L26)

```diff
-     var nU = eU(43397),
-       FU = eU(43562),
-       OU = eU(43644);
-     const pU = 4,
-       KU = 4,
-       TU = 1,
-       wU = 2,
-       qU = 8,
-       uU = 65536,
-       AU = uU >> 3,
-       lU = 14,
-       JU = 65537,
-       WU = 1 << lU,
-       aU = WU - 1,
-       zU = 59,
-       fU = 63,
- ... (2 more removed lines; see GitHub link above)
+     var Me = Ne(43110);
+     class qe {
+       static ConvertPanoramaToCubemap(ee, Pe, Ne, Me) {
+         let qe, ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           Ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!ee) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (ee.length != Pe * Ne * 3) {
+           if (ee.length != Pe * Ne * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           qe = 4
+         } else qe = 3;
+         return {
+           front: this.CreateCubemapTexture(Me, this.FACE_FRONT, ee, Pe, Ne, ye, Ye, qe),
+           back: this.CreateCubemapTexture(Me, this.FACE_BACK, ee, Pe, Ne, ye, Ye, qe),
+           left: this.CreateCubemapTexture(Me, this.FACE_LEFT, ee, Pe, Ne, ye, Ye, qe),
+           right: this.CreateCubemapTexture(Me, this.FACE_RIGHT, ee, Pe, Ne, ye, Ye, qe),
+           up: this.CreateCubemapTexture(Me, this.FACE_UP, ee, Pe, Ne, ye, Ye, qe),
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L28-L33` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L77-L80) · [Before (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L28-L33)

```diff
-     function RU(UU, jU) {
-       const eU = new Uint8Array(UU);
-       let nU = 0;
-       for (; 0 != eU[jU.value + nU];) nU += 1;
-       const FU = (new TextDecoder).decode(eU.slice(jU.value, jU.value + nU));
-       return jU.value = jU.value + nU + 1, FU
+     function ye(ee, Pe, Ne, Me, qe, ye) {
+       qe > 0 ? (qe = function(ee, Pe) {
+         return Pe > 1023 ? ee * Math.pow(2, 1023) * Math.pow(2, Pe - 1023) : Pe < -1074 ? ee * Math.pow(2, -1074) * Math.pow(2, Pe + 1074) : ee * Math.pow(2, Pe)
+       }(1, qe - 136), ee[ye + 0] = Pe * qe, ee[ye + 1] = Ne * qe, ee[ye + 2] = Me * qe) : (ee[ye + 0] = 0, ee[ye + 1] = 0, ee[ye + 2] = 0)
```

#### 5. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L37-L164` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L84-L86) · [Before (L37-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L37-L164)

```diff
-       const eU = UU.getInt32(jU.value, !0);
-       return jU.value += pU, eU
-     }
- 
-     function SU(UU, jU) {
-       const eU = UU.getUint32(jU.value, !0);
-       return jU.value += pU, eU
-     }
- 
-     function cU(UU, jU) {
-       const eU = UU.getUint8(jU.value);
-       return jU.value += TU, eU
-     }
- 
-     function NU(UU, jU) {
-       const eU = UU.getUint16(jU.value, !0);
- ... (112 more removed lines; see GitHub link above)
+       let Ne, Me = "";
+       for (let qe = Pe; qe < ee.length - Pe && (Ne = String.fromCharCode(ee[qe]), "\n" != Ne); qe++) Me += Ne;
+       return Me
```

#### 6. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L168-L170` → after: `L90-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L90-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L90-L108) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L168-L170)

```diff
-       for (let jU = 1; jU < UU.length; jU++) {
-         const eU = UU[jU - 1] + UU[jU] - 128;
-         UU[jU] = eU
+       let Pe = Ye(ee, 0);
+       if ("#" != Pe[0] || "?" != Pe[1]) throw "Bad HDR Format.";
+       let Ne = !1,
+         Me = !1,
+         qe = 0;
+       do {
+         qe += Pe.length + 1, Pe = Ye(ee, qe), "FORMAT=32-bit_rle_rgbe" == Pe ? Me = !0 : 0 == Pe.length && (Ne = !0)
+       } while (!Ne);
+       if (!Me) throw "HDR Bad header format, unsupported FORMAT";
+       qe += Pe.length + 1, Pe = Ye(ee, qe);
+       const ye = /^-Y (.*) \+X (.*)$/g.exec(Pe);
+       if (!ye || ye.length < 3) throw "HDR Bad header format, no size";
+       const te = parseInt(ye[2]),
+         le = parseInt(ye[1]);
+       if (te < 8 || te > 32767) throw "HDR Bad header format, unsupported size";
+       return qe += Pe.length + 1, {
+ ... (3 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L175-L274` → after: `L113-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L113-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L113-L133) · [Before (L175-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L175-L274)

```diff
-       let eU = 0,
-         nU = Math.floor((UU.length + 1) / 2),
-         FU = 0;
-       const OU = UU.length - 1;
-       for (; !(FU > OU) && (jU[FU++] = UU[eU++], !(FU > OU));) jU[FU++] = UU[nU++]
-     }! function(UU) {
-       UU[UU.NO_COMPRESSION = 0] = "NO_COMPRESSION", UU[UU.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", UU[UU.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", UU[UU.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", UU[UU.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", UU[UU.PXR24_COMPRESSION = 5] = "PX … [truncated]
-     }(HU || (HU = {})),
-     function(UU) {
-       UU[UU.INCREASING_Y = 0] = "INCREASING_Y", UU[UU.DECREASING_Y = 1] = "DECREASING_Y"
-     }(DU || (DU = {}));
-     const GU = 20000630;
- 
-     function hU(UU, jU) {
-       if (UU.getUint32(0, !0) != GU) throw new Error("Incorrect OpenEXR format");
-       const eU = UU.getUint8(4),
- ... (84 more removed lines; see GitHub link above)
+       return function(ee, Pe) {
+         let Ne = Pe.height;
+         const Me = Pe.width;
+         let qe, Ye, te, le, Qe, xe, Re, Le, me = Pe.dataPosition;
+         const he = new ArrayBuffer(4 * Me),
+           ue = new Uint8Array(he),
+           He = new ArrayBuffer(Pe.width * Pe.height * 4 * 3),
+           Xe = new Float32Array(He);
+         for (; Ne > 0;) {
+           if (qe = ee[me++], Ye = ee[me++], te = ee[me++], le = ee[me++], 2 != qe || 2 != Ye || 128 & te || Pe.width < 8 || Pe.width > 32767) return se(ee, Pe);
+           if ((te << 8 | le) != Me) throw "HDR Bad header format, wrong scan line width";
+           for (xe = 0, Le = 0; Le < 4; Le++)
+             for (Re = (Le + 1) * Me; xe < Re;)
+               if (qe = ee[me++], Ye = ee[me++], qe > 128) {
+                 if (Qe = qe - 128, 0 == Qe || Qe > Re - xe) throw "HDR Bad Format, bad scanline data (run)";
+                 for (; Qe-- > 0;) ue[xe++] = Ye
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L277-L388` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L136-L137) · [Before (L277-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L277-L388)

```diff
-       }! function(UU) {
-         for (let eU = 0; eU <= 58; ++eU) CU[eU] = 0;
-         for (let eU = 0; eU < JU; ++eU) CU[UU[eU]] += 1;
-         let jU = 0;
-         for (let eU = 58; eU > 0; --eU) {
-           const UU = jU + CU[eU] >> 1;
-           CU[eU] = jU, jU = UU
-         }
-         for (let eU = 0; eU < JU; ++eU) {
-           const jU = UU[eU];
-           jU > 0 && (UU[eU] = jU | CU[jU]++ << 6)
-         }
-       }(OU)
-     }
- 
-     function kU(UU) {
- ... (96 more removed lines; see GitHub link above)
+         return Xe
+       }(ee, Pe)
```

#### 9. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L392-L454` → after: `L141-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L141-L148) · [Before (L392-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L392-L454)

```diff
-       const eU = xU(UU),
-         nU = xU(jU),
-         FU = eU + (1 & nU) + (nU >> 1);
-       return {
-         a: FU,
-         b: FU - nU
-       }
-     }
- 
-     function PU(UU, jU) {
-       const eU = MU(UU),
-         nU = MU(jU),
-         FU = eU - (nU >> 1) & yU;
-       return {
-         a: nU + FU - VU & yU,
-         b: FU
- ... (47 more removed lines; see GitHub link above)
+       let Ne = Pe.height;
+       const Me = Pe.width;
+       let qe, Ye, te, le, se, Qe = Pe.dataPosition;
+       const xe = new ArrayBuffer(Pe.width * Pe.height * 4 * 3),
+         Re = new Float32Array(xe);
+       for (; Ne > 0;) {
+         for (se = 0; se < Pe.width; se++) qe = ee[Qe++], Ye = ee[Qe++], te = ee[Qe++], le = ee[Qe++], ye(Re, qe, Ye, te, le, (Pe.height - Ne) * Me * 3 + 3 * se);
+         Ne--
```

#### 10. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L458-L720` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L152) · [Before (L458-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L458-L720)

```diff
- 
-     function Uj(UU) {
-       return new DataView(UU.array.buffer, UU.offset.value, UU.size)
-     }
- 
-     function jj(UU) {
-       const jU = UU.viewer.buffer.slice(UU.offset.value, UU.offset.value + UU.size),
-         eU = new Uint8Array(function(UU) {
-           let jU = UU.byteLength;
-           const eU = [];
-           let nU = 0;
-           const FU = new DataView(UU);
-           for (; jU > 0;) {
-             const UU = FU.getInt8(nU++);
-             if (UU < 0) {
-               const OU = -UU;
- ... (247 more removed lines; see GitHub link above)
+     qe.FACE_LEFT = [new Me.q(-1, -1, -1), new Me.q(1, -1, -1), new Me.q(-1, 1, -1), new Me.q(1, 1, -1)], qe.FACE_RIGHT = [new Me.q(1, -1, 1), new Me.q(-1, -1, 1), new Me.q(1, 1, 1), new Me.q(-1, 1, 1)], qe.FACE_FRONT = [new Me.q(1, -1, -1), new Me.q(1, -1, 1), new Me.q(1, 1, -1), … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L725-L726` → after: `L157-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L157-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L157-L158) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L725-L726)

```diff
-       loadCubeData(UU, jU, eU, nU, FU) {
-         throw ".exr not supported in Cube."
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
```

#### 12. `bundles/bloxd.io/chunks/js/384.js` (Changed code · before: `L729-L743` → after: `L161-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbdR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f9bc6d75c3f5de3edc765c40dc136df4e9ee75c35fdb707772873c28a521abbd) · [After (L161-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/384.js#L161-L169) · [Before (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/384.js#L729-L743)

```diff
-         const FU = new DataView(UU.buffer),
-           OU = {
-             value: 0
-           },
-           pU = hU(FU, OU);
-         Tj(pU, FU, OU, Kj.DefaultOutputType).then((UU => {
-           wj(UU, pU, FU, OU);
-           const nU = pU.dataWindow.xMax - pU.dataWindow.xMin + 1,
-             KU = pU.dataWindow.yMax - pU.dataWindow.yMin + 1;
-           eU(nU, KU, jU.generateMipMaps, !1, (() => {
-             const eU = jU.ZH();
-             jU.format = pU.format, jU.type = UU.textureType, jU.invertY = !1, jU._gammaSpace = !pU.linearSpace, UU.byteArray && eU._uploadDataToTextureDirectly(jU, UU.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((UU => {
-           nU.d.Error("Failed to load EXR texture: ", UU)
+         const Me = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
+           qe = te(Me),
+           ye = le(Me, qe),
+           Ye = qe.width * qe.height,
+           se = new Float32Array(4 * Ye);
+         for (let te = 0; te < Ye; te += 1) se[4 * te] = ye[3 * te], se[4 * te + 1] = ye[3 * te + 1], se[4 * te + 2] = ye[3 * te + 2], se[4 * te + 3] = 1;
+         Ne(qe.width, qe.height, Pe.generateMipMaps, !1, (() => {
+           const ee = Pe.IH();
+           Pe.type = 1, Pe.format = 5, Pe._gammaSpace = !1, ee._uploadDataToTextureDirectly(Pe, se)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/385.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/385.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4)

#### 1. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L4-L163` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L4-L6) · [Before (L4-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L4-L163)

```diff
-   56431: (UU, jU, eU) => {
-     eU.d(jU, {
-       e: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "bakedVertexAnimation",
-       OU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56386: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
- ... (144 more removed lines; see GitHub link above)
+   55644: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       _KTXTextureLoader: () => he
```

#### 2. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L165-L171` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L8-L47) · [Before (L165-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L165-L171)

```diff
-     var nU = eU(43404);
-     const FU = "logDepthDeclaration",
-       OU = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+     var Me = Ne(42956);
+     class qe {
+       constructor(ee, Pe) {
+         if (this.data = ee, this.isInvalid = !1, !qe.IsValid(ee)) return this.isInvalid = !0, void Me.c.Error("texture missing KTX identifier");
+         const Ne = Uint32Array.BYTES_PER_ELEMENT,
+           ye = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * Ne),
+           Ye = 67305985 === ye.getUint32(0, !0);
+         return this.glType = ye.getUint32(1 * Ne, Ye), this.glTypeSize = ye.getUint32(2 * Ne, Ye), this.glFormat = ye.getUint32(3 * Ne, Ye), this.glInternalFormat = ye.getUint32(4 * Ne, Ye), this.glBaseInternalFormat = ye.getUint32(5 * Ne, Ye), this.pixelWidth = ye.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(ee, Pe) {
+         switch (this.loadType) {
+           case qe.COMPRESSED_2D:
+             this._upload2DCompressedLevels(ee, Pe);
+           case qe.TEX_2D:
+           case qe.COMPRESSED_3D:
+           case qe.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L173-L184` → after: `L49-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L49-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L49-L78) · [Before (L173-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L173-L184)

```diff
-   },
-   56446: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "logDepthVertex",
-       OU = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+     qe.HEADER_LEN = 64, qe.COMPRESSED_2D = 0, qe.COMPRESSED_3D = 1, qe.TEX_2D = 2, qe.TEX_3D = 3;
+     class ye {
+       constructor(ee) {
+         this._pendingActions = new Array, this._workerInfos = ee.map((ee => ({
+           workerPromise: Promise.resolve(ee),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const ee of this._workerInfos) ee.workerPromise.then((ee => {
+           ee.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(ee) {
+         this._executeOnIdleWorker(ee) || this._pendingActions.push(ee)
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L186-L197` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L80-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L80-L106) · [Before (L186-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L186-L197)

```diff
-   },
-   56399: (UU, jU, eU) => {
-     eU.d(jU, {
-       e: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "mainUVVaryingDeclaration",
-       OU = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+     class Ye extends ye {
+       constructor(ee, Pe) {
+         let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Ye.DefaultOptions;
+         super([]), this._maxWorkers = ee, this._createWorkerAsync = Pe, this._options = Ne
+       }
+       push(ee) {
+         if (!this._executeOnIdleWorker(ee))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const Pe = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(Pe), this._execute(Pe, ee)
+           } else this._pendingActions.push(ee)
+       }
+       _execute(ee, Pe) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L199-L210` → after: `L108-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L108-L115) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L199-L210)

```diff
-   },
-   56366: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "meshUboDeclaration",
-       OU = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+     Ye.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var te, le, se, Qe = Ne(43243);
+ 
+     function xe(ee, Pe) {
+       const Ne = Pe?.jsDecoderModule || KTX2DECODER;
+       ee && (ee.wasmBaseUrl && (Ne.Transcoder.WasmBaseUrl = ee.wasmBaseUrl), ee.wasmUASTCToASTC && (Ne.LiteTranscoder_UASTC_ASTC.WasmModuleURL = ee.wasmUASTCToASTC), ee.wasmUASTCToBC7 && (Ne.LiteTranscoder_UASTC_BC7.WasmModuleURL = ee.wasmUASTCToBC7), ee.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L212-L223` → after: `L117-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L117-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L117-L302) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L212-L223)

```diff
-   },
-   56359: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "sceneUboDeclaration",
-       OU = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+ 
+     function Re(ee) {
+       let Pe;
+       "undefined" === typeof ee && "undefined" !== typeof KTX2DECODER && (ee = KTX2DECODER), onmessage = Ne => {
+         if (Ne.data) switch (Ne.data.action) {
+           case "init": {
+             const Me = Ne.data.urls;
+             Me && (Me.jsDecoderModule && "undefined" === typeof ee && (importScripts(Me.jsDecoderModule), ee = KTX2DECODER), xe(Me)), Ne.data.wasmBinaries && xe(void 0, {
+               ...Ne.data.wasmBinaries,
+               jsDecoderModule: ee
+             }), Pe = new ee.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+ ... (170 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L225-L236` → after: `L304-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L304-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L304-L350) · [Before (L225-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L225-L236)

```diff
-   },
-   56440: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "vertexColorMixing",
-       OU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+ 
+     function me(ee) {
+       switch (ee) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L238-L385` → after: `L352-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L352-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L352-L420) · [Before (L238-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L238-L385)

```diff
-   },
-   56356: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       defaultVertexShader: () => Xj
-     });
-     var nU = eU(43404);
-     const FU = "decalVertexDeclaration",
-       OU = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-         name: FU,
-         shader: OU
-       },
-       KU = "defaultVertexDeclaration",
-       TU = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
-     nU.e.IncludesShadersStore[KU] || (nU.e.IncludesShadersStore[KU] = TU);
- ... (132 more removed lines; see GitHub link above)
+     Le.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, Le.DefaultNumWorkers = Le.GetDefaultNumWorkers(), Le.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/385.js` (Changed code · before: `L387-L395` → after: `L422-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d3fab561a295df5110a9258862189fd598d99f3746c4388da573367abad31af4) · [After (L422-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/385.js#L422-L451) · [Before (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/385.js#L387-L395)

```diff
-     var Lj = eU(56446);
-     const Sj = "defaultVertexShader",
-       cj = "#define CUSTOM_VERTEX_EXTENSION\n#include<__decl__defaultVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#endif\n#ifdef UV1\nattribute vec2 uv;\n#endif\n#include<uv … [truncated]
-     nU.e.ShadersStore[Sj] || (nU.e.ShadersStore[Sj] = cj);
-     const Nj = [pU, wU, qU.b, uU.b, AU.d, WU, aU.d, zU.b, fU.b, tU.b, RU, LU.e, NU, EU, BU.b, ZU.e, IU, VU, gU, mU, kU.b, MU, PU, dU.d, Uj.d, jj.e, Fj, Kj, qj, lj, Jj.d, Wj.d, fj, tj.b, Rj, Lj.b];
-     for (const oj of Nj) nU.e.IncludesShadersStore[oj.name] || (nU.e.IncludesShadersStore[oj.name] = oj.shader);
-     const Xj = {
-       name: Sj,
-       shader: cj
+     class he {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(ee, Pe, Ne, Me) {
+         if (Array.isArray(ee)) return;
+         Pe._invertVScale = !Pe.invertY;
+         const ye = Pe.IH(),
+           Ye = new qe(ee, 6),
+           te = me(Ye.glInternalFormat);
+         null !== te ? (Pe.format = te, Pe._useSRGBBuffer = ye._getUseSRGBBuffer(!0, !Pe.generateMipMaps), Pe._gammaSpace = !0) : Pe.format = Ye.glInternalFormat;
+         const le = Ye.numberOfMipmapLevels > 1 && Pe.generateMipMaps;
+         ye._unpackFlipY(!0), Ye.uploadLevels(Pe, Pe.generateMipMaps), Pe.width = Ye.pixelWidth, Pe.height = Ye.pixelHeight, ye._setCubeMapTextureParams(Pe, le, Ye.numberOfMipmapLevels - 1), Pe.isReady = !0, Pe.onLoadedObservable.notifyObservers(Pe), Pe.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(ee, Pe, Ne, ye) {
+         if (qe.IsValid(ee)) {
+ ... (14 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/386.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/386.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff)

#### 1. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L4-L33` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/386.js#L4-L6) · [Before (L4-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/386.js#L4-L33)

```diff
-   56371: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
-     });
-     var nU = eU(43404);
-     eU(56359), eU(56366);
-     const FU = "defaultUboDeclaration",
-       OU = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56399: (UU, jU, eU) => {
-     eU.d(jU, {
- ... (14 more removed lines; see GitHub link above)
+   55646: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       _TGATextureLoader: () => te
```

#### 2. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L35-L41` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/386.js#L8-L24) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/386.js#L35-L41)

```diff
-     var nU = eU(43404);
-     const FU = "meshUboDeclaration",
-       OU = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+     var Me = Ne(42956);
+ 
+     function qe(ee) {
+       let Pe = 0;
+       return {
+         id_length: ee[Pe++],
+         colormap_type: ee[Pe++],
+         image_type: ee[Pe++],
+         colormap_index: ee[Pe++] | ee[Pe++] << 8,
+         colormap_length: ee[Pe++] | ee[Pe++] << 8,
+         colormap_size: ee[Pe++],
+         origin: [ee[Pe++] | ee[Pe++] << 8, ee[Pe++] | ee[Pe++] << 8],
+         width: ee[Pe++] | ee[Pe++] << 8,
+         height: ee[Pe++] | ee[Pe++] << 8,
+         pixel_size: ee[Pe++],
+         flags: ee[17]
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L43-L54` → after: `L26-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L26-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/386.js#L26-L85) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/386.js#L43-L54)

```diff
-   },
-   56359: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "sceneUboDeclaration",
-       OU = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
+ 
+     function ye(ee, Pe) {
+       if (Pe.length < 19) return void Me.c.Error("Unable to load TGA file - Not enough data to contain header");
+       let Ne = 18;
+       const ye = qe(Pe);
+       if (ye.id_length + Ne > Pe.length) return void Me.c.Error("Unable to load TGA file - Not enough data");
+       Ne += ye.id_length;
+       let te, le = !1,
+         se = !1,
+         Qe = !1;
+       switch (ye.image_type) {
+         case 9:
+           le = !0;
+         case 1:
+           se = !0;
+           break;
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L73-L74` → after: `L88-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L88-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/386.js#L88-L156) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/386.js#L73-L74)

```diff
-       name: KU,
-       shader: TU
+       GetTGAHeader: qe,
+       UploadContent: ye,
+       _getImageData8bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+         const se = Ne,
+           Qe = Pe,
+           xe = ee.width,
+           Re = ee.height;
+         let Le, me, he, ue = 0;
+         const He = new Uint8Array(xe * Re * 4);
+         for (he = Me; he !== ye; he += qe)
+           for (me = Ye; me !== le; me += te, ue++) Le = se[ue], He[4 * (me + xe * he) + 3] = 255, He[4 * (me + xe * he) + 2] = Qe[3 * Le + 0], He[4 * (me + xe * he) + 1] = Qe[3 * Le + 1], He[4 * (me + xe * he) + 0] = Qe[3 * Le + 2];
+         return He
+       },
+       _getImageData16bits: function(ee, Pe, Ne, Me, qe, ye, Ye, te, le) {
+         const se = Ne,
+           Qe = ee.width,
+ ... (53 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/386.js` (Changed code · before: `L76-L231` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cffR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-60ea2e124153d73779fe337a7733cafe52f026c0aef2d5d68994ccdf8b697cff) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/386.js#L158-L171) · [Before (L76-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/386.js#L76-L231)

```diff
-     var qU = eU(56359),
-       uU = eU(56366),
-       AU = eU(56371),
-       lU = eU(56462),
-       JU = eU(56464);
-     const WU = "oitDeclaration",
-       aU = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#extension GL_EXT_draw_buffers : require\nlayout(location=0) out vec2 depth; \nlayout(location=1) out vec4 frontColor;layout(location=2) out vec4 backColor;\n#define MAX_DEPTH 99999.0\nhighp vec4 gl_FragColor;uniform sampler2D oi … [truncated]
-     nU.e.IncludesShadersStore[WU] || (nU.e.IncludesShadersStore[WU] = aU);
-     const zU = {
-       name: WU,
-       shader: aU
-     };
-     var fU = eU(56399),
-       tU = eU(56373);
-     const HU = "lightFragmentDeclaration",
-       DU = "#ifdef LIGHT{X}\nuniform vec4 vLightData{X};uniform vec4 vLightDiffuse{X};\n#ifdef SPECULARTERM\nuniform vec4 vLightSpecular{X};\n#else\nvec4 vLightSpecular{X}=vec4(0.);\n#endif\n#ifdef SHADOW{X}\n#ifdef SHADOWCSM{X}\nuniform mat4 lightMatrix{X}[SHADOWCSMNUM_CASCADES{ … [truncated]
- ... (140 more removed lines; see GitHub link above)
+     class te {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(ee, Pe, Ne) {
+         const Me = new Uint8Array(ee.buffer, ee.byteOffset, ee.byteLength),
+           Ye = qe(Me);
+         Ne(Ye.width, Ye.height, Pe.generateMipMaps, !1, (() => {
+           ye(Pe, Me)
+         }))
+       }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/387.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/387.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be)

#### 1. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/387.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/387.js#L4-L6)

```diff
-   56487: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
+   55648: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       ReadExrDataAsync: () => xP,
+       _ExrTextureLoader: () => QP
```

#### 2. `bundles/bloxd.io/chunks/js/387.js` (Changed code · before: `L8-L145` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100beR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-466ec9dd30affa852e3572b52fd199a96ddff9a63822409c8f7e176bc8c100be) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/387.js#L9-L771) · [Before (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/387.js#L8-L145)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneFragment",
-       OU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56479: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "clipPlaneFragmentDeclaration",
-       OU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var Me = Ne(42956),
+       qe = Ne(43127),
+       ye = Ne(43220);
+     const Ye = 4,
+       te = 4,
+       le = 1,
+       se = 2,
+       Qe = 8,
+       xe = 65536,
+       Re = xe >> 3,
+       Le = 14,
+       me = 65537,
+       he = 1 << Le,
+       ue = he - 1,
+       He = 59,
+       Xe = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/388.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/388.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a)

#### 1. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L4)

```diff
-   56487: (UU, jU, eU) => {
+   55729: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimation",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55678: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L8-L10` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L21-L23) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L8-L10)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneFragment",
-       OU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimationDeclaration",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L17` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L30) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L17)

```diff
-   56479: (UU, jU, eU) => {
+   55671: (ee, Pe, Ne) => {
```

#### 4. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L21-L23` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L34-L36) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L21-L23)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneFragmentDeclaration",
-       OU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     var Me = Ne(42965);
+     const qe = "bonesDeclaration",
+       ye = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L30` → after: `L43-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L43-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L43-L56) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L30)

```diff
-   56496: (UU, jU, eU) => {
+   55721: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "bonesVertex",
+       ye = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55732: (ee, Pe, Ne) => {
```

#### 6. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L34-L36` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L60-L62) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L34-L36)

```diff
-     var nU = eU(43404);
-     const FU = "fogFragment",
-       OU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L43` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L69) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L43)

```diff
-   56482: (UU, jU, eU) => {
+   55696: (ee, Pe, Ne) => {
```

#### 8. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L45` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L71) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L45)

```diff
-       c: () => pU
+       d: () => Ye
```

#### 9. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L47-L49` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L73-L75) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L47-L49)

```diff
-     var nU = eU(43404);
-     const FU = "fogFragmentDeclaration",
-       OU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertexDeclaration",
+       ye = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L56` → after: `L82-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L82-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L82-L109) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L56)

```diff
-   56373: (UU, jU, eU) => {
+   55664: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     Ne(55659), Ne(55661);
+     const qe = "defaultUboDeclaration",
+       ye = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55736: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+ ... (12 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L60` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L113-L126) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L60)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
+     const qe = "fogVertexDeclaration",
+       ye = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55668: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
```

#### 12. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L69` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L135) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L69)

```diff
-   56414: (UU, jU, eU) => {
+   55683: (ee, Pe, Ne) => {
```

#### 13. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L71` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L137) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L71)

```diff
-       b: () => pU
+       d: () => Ye
```

#### 14. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L73` → after: `L139-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L139-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L139-L165) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L73)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
+     const qe = "instancesDeclaration",
+       ye = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55718: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "instancesVertex",
+       ye = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L82` → after: `L174-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L174-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L174-L187) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L82)

```diff
-   56489: (UU, jU, eU) => {
+   55745: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "logDepthVertex",
+       ye = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55689: (ee, Pe, Ne) => {
```

#### 16. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L86-L88` → after: `L191-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L191-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L191-L206) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L86-L88)

```diff
-     var nU = eU(43404);
-     const FU = "logDepthFragment",
-       OU = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "mainUVVaryingDeclaration",
+       ye = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55661: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "meshUboDeclaration",
+       ye = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
```

#### 17. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L95` → after: `L213-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L213-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L213-L239) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L95)

```diff
-   69073: (UU, jU, eU) => {
+   55659: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "sceneUboDeclaration",
+       ye = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55740: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+ ... (11 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L97` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L241) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L97)

```diff
-       skyPixelShader: () => zU
+       defaultVertexShader: () => WP
```

#### 19. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L99-L108` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L243-L245) · [Before (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L99-L108)

```diff
-     var nU = eU(43404),
-       FU = eU(56479),
-       OU = eU(56414),
-       pU = eU(56482),
-       KU = eU(56373),
-       TU = eU(56487),
-       wU = eU(56489),
-       qU = eU(56496);
-     const uU = "imageProcessingCompatibility",
-       AU = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "decalVertexDeclaration",
+       ye = "#ifdef DECAL\nuniform vec4 vDecalInfos;uniform mat4 decalMatrix;\n#endif\n";
```

#### 20. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L114-L115` → after: `L251-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L251-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L251-L389) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L114-L115)

```diff
-       JU = "skyPixelShader",
-       WU = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
+       te = "defaultVertexDeclaration",
+       le = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nuniform mat4 view;\n#ifdef DIFFUSE\nuniform mat4 diffuseMatrix;uniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform mat4 ambientMatrix;uniform vec2 vAmbientInfos;\n#endif\n#ifdef O … [truncated]
+     Me.e.IncludesShadersStore[te] || (Me.e.IncludesShadersStore[te] = le);
+     const se = {
+       name: te,
+       shader: le
+     };
+     var Qe = Ne(55659),
+       xe = Ne(55661),
+       Re = Ne(55664);
+     const Le = "uvAttributeDeclaration",
+       me = "#ifdef UV{X}\nattribute vec2 uv{X};\n#endif\n";
+     Me.e.IncludesShadersStore[Le] || (Me.e.IncludesShadersStore[Le] = me);
+     const he = {
+       name: Le,
+       shader: me
+ ... (123 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/388.js` (Changed code · before: `L117` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424aR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-a33194d5dba4d79fb1ab13f41b817a2ebcbe3026a33fd067ea5b5e377ad7424a) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/388.js#L391) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/388.js#L117)

```diff
-     const aU = [FU.b, OU.b, pU.c, KU.d, TU.b, wU.c, qU.e, lU];
+     const zP = [Ye, se, Qe.c, xe.e, Re.b, he, ue.e, He.b, Xe.b, de.d, Se, Ze.c, ze, De, Je.d, ve.d, ne, Ee, ge, Be, Ce.d, ie, ae, be.d, eP.b, PP.c, qP, tP, QP, LP, mP.e, hP.e, XP, dP.d, SP, ZP.e];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/389.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/389.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4)

#### 1. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/389.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/389.js#L4)

```diff
-   56373: (UU, jU, eU) => {
+   55664: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/389.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/389.js#L6)

```diff
-       d: () => pU
+       b: () => Ye
```

#### 3. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L8-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/389.js#L8-L11) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/389.js#L8-L10)

```diff
-     var nU = eU(43404);
-     const FU = "helperFunctions",
-       OU = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     var Me = Ne(42965);
+     Ne(55659), Ne(55661);
+     const qe = "defaultUboDeclaration",
+       ye = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L17` → after: `L18-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L18-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/389.js#L18-L57) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/389.js#L17)

```diff
-   67230: (UU, jU, eU) => {
+   55689: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "mainUVVaryingDeclaration",
+       ye = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55661: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+ ... (24 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L19` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/389.js#L59) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/389.js#L19)

```diff
-       rgbdDecodePixelShader: () => TU
+       defaultPixelShader: () => AP
```

#### 6. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L21-L24` → after: `L61-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L61-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/389.js#L61-L225) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/389.js#L21-L24)

```diff
-     var nU = eU(43404),
-       FU = eU(56373);
-     const OU = "rgbdDecodePixelShader",
-       pU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
+     var Me = Ne(42965);
+     const qe = "decalFragmentDeclaration",
+       ye = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+         name: qe,
+         shader: ye
+       },
+       te = "defaultFragmentDeclaration",
+       le = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
+     Me.e.IncludesShadersStore[te] || (Me.e.IncludesShadersStore[te] = le);
+     const se = {
+       name: te,
+       shader: le
+     };
+     var Qe = Ne(55659),
+ ... (149 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/389.js` (Changed code · before: `L26` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-8a5d2fb446e1251d6ec533bee6a49be1bc8d024feaf53df359185fd143c9cff4) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/389.js#L227) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/389.js#L26)

```diff
-     const KU = [FU.d];
+     const pP = [Ye, se, Qe.c, xe.e, Re.b, Le.b, me.e, He, Xe.c, de.e, Se, Ke, ke, ve, ne, Ee, ge, Be, Ie, ie.e, Oe.d, be, NP, yP, YP.c, tP.d, lP.d, sP.b, RP, hP, XP, FP, jP, KP.c, zP.b, DP];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/390.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/390.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061)

#### 1. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/390.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/390.js#L4)

```diff
-   56373: (UU, jU, eU) => {
+   55797: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       b: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55783: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       c: () => Ye
+ ... (24 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L8` → after: `L47-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L47-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/390.js#L47-L60) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/390.js#L8)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
+     const qe = "fogFragmentDeclaration",
+       ye = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55668: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
```

#### 3. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L17-L19` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/390.js#L69-L71) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/390.js#L17-L19)

```diff
-   67246: (UU, jU, eU) => {
-     eU.r(jU), eU.d(jU, {
-       rgbdEncodePixelShader: () => TU
+   55770: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
```

#### 4. `bundles/bloxd.io/chunks/js/390.js` (Changed code · before: `L21-L27` → after: `L73-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d819d87df71b9b8501e4cff8d13c2d1ead0b75e34a765c27549ce4b4589b7061) · [After (L73-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/390.js#L73-L142) · [Before (L21-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/390.js#L21-L27)

```diff
-     var nU = eU(43404),
-       FU = eU(56373);
-     const OU = "rgbdEncodePixelShader",
-       pU = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     nU.e.ShadersStore[OU] || (nU.e.ShadersStore[OU] = pU);
-     const KU = [FU.d];
-     for (const wU of KU) nU.e.IncludesShadersStore[wU.name] || (nU.e.IncludesShadersStore[wU.name] = wU.shader);
+     var Me = Ne(42965);
+     const qe = "imageProcessingDeclaration",
+       ye = "#ifdef EXPOSURE\nuniform float exposureLinear;\n#endif\n#ifdef CONTRAST\nuniform float contrast;\n#endif\n#ifdef WHITEBALANCE\nuniform mat3 whiteBalanceMatrix;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vec2 vInverseScreenSize;\n#endif\n#ifdef VIGNETTE … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55777: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "imageProcessingFunctions",
+       ye = "#if defined(COLORGRADING) && !defined(COLORGRADING3D)\n/** \n* Polyfill for SAMPLE_TEXTURE_3D,which is unsupported in WebGL.\n* sampler3dSetting.x=textureOffset (0.5/textureSize).\n* sampler3dSetting.y=textureSize.\n*/\n#define inline\nvec3 sampleTexture3D(sampler2D c … [truncated]
+ ... (54 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/391.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/391.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982)

#### 1. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L4)

```diff
-   56431: (UU, jU, eU) => {
+   55797: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L6)

```diff
-       e: () => pU
+       b: () => Ye
```

#### 3. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L8-L10)

```diff
-     var nU = eU(43404);
-     const FU = "bakedVertexAnimation",
-       OU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragment",
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L17)

```diff
-   56386: (UU, jU, eU) => {
+   55783: (ee, Pe, Ne) => {
```

#### 5. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L19)

```diff
-       b: () => pU
+       c: () => Ye
```

#### 6. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L21-L23)

```diff
-     var nU = eU(43404);
-     const FU = "bakedVertexAnimationDeclaration",
-       OU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     var Me = Ne(42965);
+     const qe = "clipPlaneFragmentDeclaration",
+       ye = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L30)

```diff
-   56382: (UU, jU, eU) => {
+   55802: (ee, Pe, Ne) => {
```

#### 8. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L34-L36)

```diff
-     var nU = eU(43404);
-     const FU = "bonesDeclaration",
-       OU = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     var Me = Ne(42965);
+     const qe = "fogFragment",
+       ye = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
```

#### 9. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L43)

```diff
-   56423: (UU, jU, eU) => {
+   55791: (ee, Pe, Ne) => {
```

#### 10. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L47-L49)

```diff
-     var nU = eU(43404);
-     const FU = "bonesVertex",
-       OU = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     var Me = Ne(42965);
+     const qe = "fogFragmentDeclaration",
+       ye = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L56)

```diff
-   56435: (UU, jU, eU) => {
+   55668: (ee, Pe, Ne) => {
```

#### 12. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L58)

```diff
-       d: () => pU
+       e: () => Ye
```

#### 13. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L60-L62)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneVertex",
-       OU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L69)

```diff
-   56404: (UU, jU, eU) => {
+   55711: (ee, Pe, Ne) => {
```

#### 15. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L71)

```diff
-       b: () => pU
+       d: () => Ye
```

#### 16. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L73-L75` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L73-L75) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L73-L75)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneVertexDeclaration",
-       OU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     var Me = Ne(42965);
+     const qe = "logDepthDeclaration",
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
```

#### 17. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L82)

```diff
-   56438: (UU, jU, eU) => {
+   55800: (ee, Pe, Ne) => {
```

#### 18. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L84)

```diff
-       d: () => pU
+       c: () => Ye
```

#### 19. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L86-L88` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L86-L88) · [Before (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L86-L88)

```diff
-     var nU = eU(43404);
-     const FU = "fogVertex",
-       OU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "logDepthFragment",
+       ye = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
```

#### 20. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L95-L97` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L95-L97) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L95-L97)

```diff
-   56408: (UU, jU, eU) => {
-     eU.d(jU, {
-       e: () => pU
+   68497: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       skyPixelShader: () => He
```

#### 21. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L99-L101` → after: `L99-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L99-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L99-L108) · [Before (L99-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L99-L101)

```diff
-     var nU = eU(43404);
-     const FU = "fogVertexDeclaration",
-       OU = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     var Me = Ne(42965),
+       qe = Ne(55783),
+       ye = Ne(55711),
+       Ye = Ne(55791),
+       te = Ne(55668),
+       le = Ne(55797),
+       se = Ne(55800),
+       Qe = Ne(55802);
+     const xe = "imageProcessingCompatibility",
+       Re = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
```

#### 22. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L104-L164` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L111-L115) · [Before (L104-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L104-L164)

```diff
-       name: FU,
-       shader: OU
-     }
-   },
-   56395: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "instancesDeclaration",
-       OU = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
- ... (45 more removed lines; see GitHub link above)
+         name: xe,
+         shader: Re
+       },
+       me = "skyPixelShader",
+       he = "precision highp float;varying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvarying vec4 vColor;\n#endif\n#include<clipPlaneFragmentDeclaration>\nuniform vec3 cameraPosition;uniform vec3 cameraOffset;uniform vec3 up;uniform float luminance;uniform float turbidity;uniform floa … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/391.js` (Changed code · before: `L166` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-714ba6a9495081202611c791206c3f6ff898cacac4ee3d7b9ecaca7486b3d982) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/391.js#L117) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/391.js#L166)

```diff
-     const zU = [FU.b, OU.b, pU.b, KU.e, TU.b, wU.d, qU.d, uU.e, AU.d, lU.d, JU.b];
+     const ue = [qe.c, ye.d, Ye.d, te.e, le.b, se.c, Qe.b, Le];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/392.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/392.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d)

#### 1. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/392.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/392.js#L4)

```diff
-   56435: (UU, jU, eU) => {
+   55668: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/392.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/392.js#L6)

```diff
-       d: () => pU
+       e: () => Ye
```

#### 3. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/392.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/392.js#L8-L10)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneVertex",
-       OU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/392.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/392.js#L17-L19)

```diff
-   56404: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
+   66627: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       rgbdDecodePixelShader: () => le
```

#### 5. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L21-L94` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/392.js#L21-L24) · [Before (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/392.js#L21-L94)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneVertexDeclaration",
-       OU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56438: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "fogVertex",
-       OU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
- ... (58 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55668);
+     const ye = "rgbdDecodePixelShader",
+       Ye = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
```

#### 6. `bundles/bloxd.io/chunks/js/392.js` (Changed code · before: `L96` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-3e5c341659ac0c77a55083c0f5ab80951160319507b2d2a2be5db2c8df4e270d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/392.js#L26) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/392.js#L96)

```diff
-     const AU = [FU.b, OU.e, pU.b, KU.d, TU.d, wU.b];
+     const te = [qe.e];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/393.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/393.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234)

#### 1. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/393.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/393.js#L4)

```diff
-   56435: (UU, jU, eU) => {
+   55668: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/393.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/393.js#L6)

```diff
-       d: () => pU
+       e: () => Ye
```

#### 3. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/393.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/393.js#L8-L10)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneVertex",
-       OU = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     var Me = Ne(42965);
+     const qe = "helperFunctions",
+       ye = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L17-L19` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/393.js#L17-L19) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/393.js#L17-L19)

```diff
-   56404: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
+   66652: (ee, Pe, Ne) => {
+     Ne.r(Pe), Ne.d(Pe, {
+       rgbdEncodePixelShader: () => le
```

#### 5. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L21-L94` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/393.js#L21-L24) · [Before (L21-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/393.js#L21-L94)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneVertexDeclaration",
-       OU = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     nU.e.IncludesShadersStore[FU] || (nU.e.IncludesShadersStore[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56438: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "fogVertex",
-       OU = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
- ... (58 more removed lines; see GitHub link above)
+     var Me = Ne(42965),
+       qe = Ne(55668);
+     const ye = "rgbdEncodePixelShader",
+       Ye = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
```

#### 6. `bundles/bloxd.io/chunks/js/393.js` (Changed code · before: `L96` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-20308f96532870f3a051a9138f9b7a1e4e2a11e7b9633b8731fa631449caf234) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/393.js#L26) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/393.js#L96)

```diff
-     const AU = [FU.b, OU.b, pU.e, KU.d, TU.b, wU.d];
+     const te = [qe.e];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/394.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/394.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239)

#### 1. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L4)

```diff
-   56487: (UU, jU, eU) => {
+   55729: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L6)

```diff
-       b: () => pU
+       c: () => Ye
```

#### 3. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L8-L10)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneFragment",
-       OU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimation",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L17)

```diff
-   56479: (UU, jU, eU) => {
+   55678: (ee, Pe, Ne) => {
```

#### 5. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L21-L23` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L21-L23) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L21-L23)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneFragmentDeclaration",
-       OU = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     var Me = Ne(42965);
+     const qe = "bakedVertexAnimationDeclaration",
+       ye = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L30)

```diff
-   56496: (UU, jU, eU) => {
+   55671: (ee, Pe, Ne) => {
```

#### 7. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L32)

```diff
-       e: () => pU
+       b: () => Ye
```

#### 8. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L34-L36` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L34-L36) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L34-L36)

```diff
-     var nU = eU(43404);
-     const FU = "fogFragment",
-       OU = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     var Me = Ne(42965);
+     const qe = "bonesDeclaration",
+       ye = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L43)

```diff
-   56482: (UU, jU, eU) => {
+   55721: (ee, Pe, Ne) => {
```

#### 10. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L45)

```diff
-       c: () => pU
+       b: () => Ye
```

#### 11. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L47-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L47-L49) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L47-L49)

```diff
-     var nU = eU(43404);
-     const FU = "fogFragmentDeclaration",
-       OU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     var Me = Ne(42965);
+     const qe = "bonesVertex",
+       ye = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L56` → after: `L56-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L56-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L56-L147) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L56)

```diff
-   56690: (UU, jU, eU) => {
+   55732: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       e: () => Ye
+     });
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
+     const Ye = {
+       name: qe,
+       shader: ye
+     }
+   },
+   55696: (ee, Pe, Ne) => {
+     Ne.d(Pe, {
+       d: () => Ye
+ ... (76 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L58` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L149) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L58)

```diff
-       colorPixelShader: () => uU
+       colorVertexShader: () => Xe
```

#### 14. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L60-L66` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L151-L164) · [Before (L60-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L60-L66)

```diff
-     var nU = eU(43404),
-       FU = eU(56479),
-       OU = eU(56482),
-       pU = eU(56487),
-       KU = eU(56496);
-     const TU = "colorPixelShader",
-       wU = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
+     var Me = Ne(42965),
+       qe = Ne(55671),
+       ye = Ne(55678),
+       Ye = Ne(55696),
+       te = Ne(55704),
+       le = Ne(55683),
+       se = Ne(55718),
+       Qe = Ne(55721),
+       xe = Ne(55729),
+       Re = Ne(55732),
+       Le = Ne(55736),
+       me = Ne(55740);
+     const he = "colorVertexShader",
+       ue = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/394.js` (Changed code · before: `L68` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-597404c30f9730379880935b3eaa855def22325a0daac664ae2b9f2dc19ab239) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/394.js#L166) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/394.js#L68)

```diff
-     const qU = [FU.b, OU.c, pU.b, KU.e];
+     const He = [qe.b, ye.b, Ye.d, te.d, le.d, se.d, Qe.b, xe.c, Re.e, Le.e, me.d];
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/395.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/395.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec)

#### 1. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L4-L56` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L4) · [Before (L4-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L4-L56)

```diff
-   56567: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "bakedVertexAnimation",
-       OU = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56523: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
- ... (37 more removed lines; see GitHub link above)
+   55732: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L60` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L8) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L60)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 3. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L62-L63` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L10-L11) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L62-L63)

```diff
-       OU = "#ifdef CLIPPLANE\nvertexOutputs.fClipDistance=dot(worldPos,uniforms.vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nvertexOutputs.fClipDistance2=dot(worldPos,uniforms.vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nvertexOutputs.fClipDistance3=dot(worldPos,uniforms.vClipPlane3);\n … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 4. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L69` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L17) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L69)

```diff
-   56539: (UU, jU, eU) => {
+   55696: (ee, Pe, Ne) => {
```

#### 5. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L71` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L19) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L71)

```diff
-       b: () => pU
+       d: () => Ye
```

#### 6. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L73` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L21) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L73)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 7. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L75-L90` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L23-L24) · [Before (L75-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L75-L90)

```diff
-       OU = "#ifdef CLIPPLANE\nuniform vClipPlane: vec4<f32>;varying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nuniform vClipPlane2: vec4<f32>;varying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nuniform vClipPlane3: vec4<f32>;varying fClipDistance3: f32;\n#endif\n#ifdef  … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56511: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => pU
-     });
-     var nU = eU(43404);
-     eU(56504), eU(56508);
-     const FU = "defaultUboDeclaration",
-       OU = "uniform diffuseLeftColor: vec4f;uniform diffuseRightColor: vec4f;uniform opacityParts: vec4f;uniform reflectionLeftColor: vec4f;uniform reflectionRightColor: vec4f;uniform refractionLeftColor: vec4f;uniform refractionRightColor: vec4f;uniform emissiveLeftColor: vec4f; … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 8. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L96` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L30) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L96)

```diff
-   56581: (UU, jU, eU) => {
+   55736: (ee, Pe, Ne) => {
```

#### 9. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L98` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L32) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L98)

```diff
-       c: () => pU
+       e: () => Ye
```

#### 10. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L100` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L34) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L100)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 11. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L102-L103` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L36-L37) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L102-L103)

```diff
-       OU = "#ifdef FOG\n#ifdef SCENE_UBO\nvertexOutputs.vFogDistance=(scene.view*worldPos).xyz;\n#else\nvertexOutputs.vFogDistance=(uniforms.view*worldPos).xyz;\n#endif\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 12. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L109` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L43) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L109)

```diff
-   56541: (UU, jU, eU) => {
+   55704: (ee, Pe, Ne) => {
```

#### 13. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L113` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L47) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L113)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 14. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L115-L129` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L49-L50) · [Before (L115-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L115-L129)

```diff
-       OU = "#ifdef FOG\nvarying vFogDistance: vec3f;\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56515: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "helperFunctions",
-       OU = "const PI: f32=3.1415926535897932384626433832795;const TWO_PI: f32=6.283185307179586;const HALF_PI: f32=1.5707963267948966;const RECIPROCAL_PI: f32=0.3183098861837907;const RECIPROCAL_PI2: f32=0.15915494309189535;const RECIPROCAL_PI4: f32=0.07957747154594767;const HALF … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 15. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L135` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L56) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L135)

```diff
-   56531: (UU, jU, eU) => {
+   55711: (ee, Pe, Ne) => {
```

#### 16. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L137-L163` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L58) · [Before (L137-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L137-L163)

```diff
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "instancesDeclaration",
-       OU = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56555: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
- ... (11 more removed lines; see GitHub link above)
+       d: () => Ye
```

#### 17. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L165` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L60) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L165)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 18. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L167-L168` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L62-L63) · [Before (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L167-L168)

```diff
-       OU = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 19. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L174` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L69) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L174)

```diff
-   56587: (UU, jU, eU) => {
+   55745: (ee, Pe, Ne) => {
```

#### 20. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L176` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L71) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L176)

```diff
-       b: () => pU
+       e: () => Ye
```

#### 21. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L178` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L73) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L178)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 22. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L180-L207` → after: `L75-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L75-L76) · [Before (L180-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L180-L207)

```diff
-       OU = "#ifdef LOGARITHMICDEPTH\nvertexOutputs.vFragmentDepth=1.0+vertexOutputs.position.w;vertexOutputs.position.z=log2(max(0.000001,vertexOutputs.vFragmentDepth))*uniforms.logarithmicDepthConstant;\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56536: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "mainUVVaryingDeclaration",
-       OU = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
- ... (12 more removed lines; see GitHub link above)
+       ye = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 23. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L213-L239` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L82) · [Before (L213-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L213-L239)

```diff
-   56504: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "sceneUboDeclaration",
-       OU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56585: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
- ... (11 more removed lines; see GitHub link above)
+   68477: (ee, Pe, Ne) => {
```

#### 24. `bundles/bloxd.io/chunks/js/395.js` (Changed code · before: `L241-L385` → after: `L84-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceecR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-22d9fe7d368f667c90947d6b270ff468357439949ae7209c4b6ca108927cceec) · [After (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/395.js#L84-L97) · [Before (L241-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/395.js#L241-L385)

```diff
-       defaultVertexShaderWGSL: () => Sj
-     });
-     var nU = eU(43404),
-       FU = eU(56504),
-       OU = eU(56508),
-       pU = eU(56511);
-     const KU = "uvAttributeDeclaration",
-       TU = "#if defined(UV{X}) && !defined(USE_VERTEX_PULLING)\nattribute uv{X}: vec2f;\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[KU] || (nU.e.IncludesShadersStoreWGSL[KU] = TU);
-     const wU = {
-       name: KU,
-       shader: TU
-     };
-     var qU = eU(56515),
-       uU = eU(56517),
-       AU = eU(56523),
- ... (129 more removed lines; see GitHub link above)
+       particlesVertexShader: () => Le
+     });
+     var Me = Ne(42965),
+       qe = Ne(55696),
+       ye = Ne(55704),
+       Ye = Ne(55711),
+       te = Ne(55732),
+       le = Ne(55736),
+       se = Ne(55745);
+     const Qe = "particlesVertexShader",
+       xe = "attribute vec3 position;attribute vec4 color;attribute float angle;attribute vec2 size;\n#ifdef ANIMATESHEET\nattribute float cellIndex;\n#endif\n#ifndef BILLBOARD\nattribute vec3 direction;\n#endif\n#ifdef BILLBOARDSTRETCHED\nattribute vec3 direction;\n#endif\n#ifdef … [truncated]
+     Me.e.ShadersStore[Qe] || (Me.e.ShadersStore[Qe] = xe);
+     const Re = [qe.d, ye.d, Ye.d, te.e, le.e, se.e];
+     for (const me of Re) Me.e.IncludesShadersStore[me.name] || (Me.e.IncludesShadersStore[me.name] = me.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/396.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/396.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7)

#### 1. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L4)

```diff
-   56630: (UU, jU, eU) => {
+   55732: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L8-L11)

```diff
-     var nU = eU(43404);
-     const FU = "clipPlaneFragment",
-       OU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertex",
+       ye = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 3. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L17-L44` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L17) · [Before (L17-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L17-L44)

```diff
-   56620: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "clipPlaneFragmentDeclaration",
-       OU = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56511: (UU, jU, eU) => {
-     eU.d(jU, {
-       c: () => pU
- ... (12 more removed lines; see GitHub link above)
+   55696: (ee, Pe, Ne) => {
```

#### 4. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L48-L77` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L21-L24) · [Before (L48-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L48-L77)

```diff
-     var nU = eU(43404);
-     const FU = "fogFragment",
-       OU = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56624: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "fogFragmentDeclaration",
-       OU = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
- ... (14 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "clipPlaneVertexDeclaration",
+       ye = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 5. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L83` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L30) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L83)

```diff
-   56608: (UU, jU, eU) => {
+   55736: (ee, Pe, Ne) => {
```

#### 6. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L87-L116` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L34-L37) · [Before (L87-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L87-L116)

```diff
-     var nU = eU(43404);
-     const FU = "imageProcessingDeclaration",
-       OU = "#ifdef EXPOSURE\nuniform exposureLinear: f32;\n#endif\n#ifdef CONTRAST\nuniform contrast: f32;\n#endif\n#ifdef WHITEBALANCE\nuniform whiteBalanceMatrix: mat3x3f;\n#endif\n#if defined(VIGNETTE) || defined(DITHER)\nuniform vInverseScreenSize: vec2f;\n#endif\n#ifdef VIGN … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56617: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "imageProcessingFunctions",
-       OU = "#if TONEMAPPING==3\nconst PBRNeutralStartCompression: f32=0.8-0.04;const PBRNeutralDesaturation: f32=0.15;fn PBRNeutralToneMapping( color: vec3f )->vec3f {var x: f32=min(color.r,min(color.g,color.b));var offset: f32=select(0.04,x-6.25*x*x,x<0.08);var result=color;resu … [truncated]
- ... (14 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "fogVertex",
+       ye = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 7. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L122` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L43) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L122)

```diff
-   56638: (UU, jU, eU) => {
+   55704: (ee, Pe, Ne) => {
```

#### 8. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L124-L150` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L45) · [Before (L124-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L124-L150)

```diff
-       c: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "logDepthFragment",
-       OU = "#ifdef LOGARITHMICDEPTH\nfragmentOutputs.fragDepth=log2(fragmentInputs.vFragmentDepth)*uniforms.logarithmicDepthConstant*0.5;\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56536: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
- ... (11 more removed lines; see GitHub link above)
+       d: () => Ye
```

#### 9. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L152-L155` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L47-L50) · [Before (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L152-L155)

```diff
-     var nU = eU(43404);
-     const FU = "meshBlendTagFragmentOutput",
-       OU = "#if SCENE_MRT_COUNT>{X}\n#if defined(PREPASS_MESH_BLEND_TAG) && PREPASS_MESH_BLEND_TAG_INDEX=={X}\nfragmentOutputs.fragData{X}=meshBlendTagOutput;\n#else\nfragmentOutputs.fragData{X}=fragData[{X}];\n#endif\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+     var Me = Ne(42965);
+     const qe = "fogVertexDeclaration",
+       ye = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 10. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L161` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L56) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L161)

```diff
-   56508: (UU, jU, eU) => {
+   55711: (ee, Pe, Ne) => {
```

#### 11. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L165-L168` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L60-L63) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L165-L168)

```diff
-     var nU = eU(43404);
-     const FU = "meshUboDeclaration",
-       OU = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+     var Me = Ne(42965);
+     const qe = "logDepthDeclaration",
+       ye = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 12. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L174` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L69) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L174)

```diff
-   56595: (UU, jU, eU) => {
+   55745: (ee, Pe, Ne) => {
```

#### 13. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L178-L195` → after: `L73-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L73-L76) · [Before (L178-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L178-L195)

```diff
-     var nU = eU(43404);
-     const FU = "objectIdFunctions",
-       OU = "fn encodeObjectId(objectId: f32)->vec4f {\n#ifdef PREPASS_OBJECT_ID_R8\nreturn vec4f(objectId/255.0,0.0,0.0,1.0);\n#else\nlet id=i32(objectId);let encodedId=vec3f(\nf32((id>>16) & 0xFF),\nf32((id>>8) & 0xFF),\nf32(id & 0xFF)\n)/255.0;return vec4f(encodedId,select(0.0, … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56602: (UU, jU, eU) => {
-     eU.d(jU, {
-       b: () => pU
-     });
-     var nU = eU(43404);
-     eU(56595);
-     const FU = "prePassDeclaration",
- ... (2 more removed lines; see GitHub link above)
+     var Me = Ne(42965);
+     const qe = "logDepthVertex",
+       ye = "#ifdef LOGARITHMICDEPTH\nvFragmentDepth=1.0+gl_Position.w;gl_Position.z=log2(max(0.000001,vFragmentDepth))*logarithmicDepthConstant;\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 14. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L201-L214` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L82) · [Before (L201-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L201-L214)

```diff
-   56504: (UU, jU, eU) => {
-     eU.d(jU, {
-       d: () => pU
-     });
-     var nU = eU(43404);
-     const FU = "sceneUboDeclaration",
-       OU = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
-     const pU = {
-       name: FU,
-       shader: OU
-     }
-   },
-   56591: (UU, jU, eU) => {
+   68491: (ee, Pe, Ne) => {
```

#### 15. `bundles/bloxd.io/chunks/js/396.js` (Changed code · before: `L216-L372` → after: `L84-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-1ab362876e52db5d309239495380271a7df7b312697b4671e347f0f7d4073fc7) · [After (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/396.js#L84-L97) · [Before (L216-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/396.js#L216-L372)

```diff
-       defaultPixelShaderWGSL: () => oj
-     });
-     var nU = eU(43404),
-       FU = eU(56504),
-       OU = eU(56508),
-       pU = eU(56511),
-       KU = eU(56595),
-       TU = eU(56602);
-     const wU = "oitDeclaration",
-       qU = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[wU] || (nU.e.IncludesShadersStoreWGSL[wU] = qU);
-     const uU = {
-       name: wU,
-       shader: qU
-     };
-     var AU = eU(56536),
- ... (141 more removed lines; see GitHub link above)
+       skyVertexShader: () => Le
+     });
+     var Me = Ne(42965),
+       qe = Ne(55711),
+       ye = Ne(55696),
+       Ye = Ne(55704),
+       te = Ne(55732),
+       le = Ne(55745),
+       se = Ne(55736);
+     const Qe = "skyVertexShader",
+       xe = "precision highp float;attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\nuniform mat4 world;uniform mat4 view;uniform mat4 viewProjection;\n#ifdef POINTSIZE\nuniform float pointSize;\n#endif\nvarying vec3 vPositionW;\n#ifdef VERTEXCOLOR\nvary … [truncated]
+     Me.e.ShadersStore[Qe] || (Me.e.ShadersStore[Qe] = xe);
+     const Re = [qe.d, ye.d, Ye.d, te.e, le.e, se.e];
+     for (const me of Re) Me.e.IncludesShadersStore[me.name] || (Me.e.IncludesShadersStore[me.name] = me.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/397.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/397.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f)

#### 1. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L4)

```diff
-   56630: (UU, jU, eU) => {
+   55797: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L6)

```diff
-       e: () => pU
+       b: () => Ye
```

#### 3. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L8)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 4. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L10-L11)

```diff
-       OU = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 5. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L17)

```diff
-   56620: (UU, jU, eU) => {
+   55783: (ee, Pe, Ne) => {
```

#### 6. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L19)

```diff
-       b: () => pU
+       c: () => Ye
```

#### 7. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L21)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 8. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L23-L24)

```diff
-       OU = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```

#### 9. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L30)

```diff
-   56645: (UU, jU, eU) => {
+   55802: (ee, Pe, Ne) => {
```

#### 10. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L32)

```diff
-       d: () => pU
+       b: () => Ye
```

#### 11. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L34)

```diff
-     var nU = eU(43404);
+     var Me = Ne(42965);
```

#### 12. `bundles/bloxd.io/chunks/js/397.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-f7f7c7c89c5eed442844b0be110897a8ec194635b63fe394f73e7579d9be711f) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/397.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/397.js#L36-L37)

```diff
-       OU = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     nU.e.IncludesShadersStoreWGSL[FU] || (nU.e.IncludesShadersStoreWGSL[FU] = OU);
+       ye = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     Me.e.IncludesShadersStore[qe] || (Me.e.IncludesShadersStore[qe] = ye);
```
