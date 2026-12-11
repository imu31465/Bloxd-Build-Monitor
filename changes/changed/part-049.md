# Changed — Bundle Modifications Report (Part 049 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `49 / 117` (**290** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/327.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/327.js` (705 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042)

#### 114. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3120-L3122` → after: `L2598-L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2598-L2599) · [Before (L3120-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3120-L3122)

```diff
- 
-       function KI(ff, tf) {
-         return OI(ff, tf)
+       hasWrappers() {
+         return this.wrappers.length > 0
```

#### 115. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3124-L3126` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2601-L2602) · [Before (L3124-L3126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3124-L3126)

```diff
- 
-       function lI(ff, tf) {
-         return ff === tf ? 0 : void 0 === ff ? -1 : void 0 === tf ? 1 : ff < tf ? -1 : 1
+       getName(xx) {
+         return this.termNames ? this.termNames[xx] : String(xx <= this.maxNode && this.nodeSet.types[xx].name || xx)
```

#### 116. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3128-L3130` → after: `L2604-L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2604-L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2604-L2605) · [Before (L3128-L3130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3128-L3130)

```diff
- 
-       function BI(ff, tf) {
-         return lI(ff, tf)
+       get eofTerm() {
+         return this.maxNode + 1
```

#### 117. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3132-L3134` → after: `L2607-L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2607-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2607-L2608) · [Before (L3132-L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3132-L3134)

```diff
- 
-       function QI(ff, tf) {
-         return BI(null == ff ? void 0 : ff.start, null == tf ? void 0 : tf.start) || BI(null == ff ? void 0 : ff.length, null == tf ? void 0 : tf.length)
+       get topNode() {
+         return this.nodeSet.types[this.top[1]]
```

#### 118. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3136-L3139` → after: `L2610-L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2610-L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2610-L2612) · [Before (L3136-L3139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3136-L3139)

```diff
- 
-       function YI(ff, tf, If) {
-         for (let bf = 0; bf < ff.length; bf++) tf = Math.max(tf, If(ff[bf]));
-         return tf
+       dynamicPrecedence(xx) {
+         let Ex = this.dynamicPrecedences;
+         return null == Ex ? 0 : Ex[xx] || 0
```

#### 119. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3141-L3143` → after: `L2614-L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2614-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2614-L2629) · [Before (L3141-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3141-L3143)

```diff
- 
-       function AI(ff, tf) {
-         return Vt(ff, ((ff, If) => -1 === tf(ff, If) ? ff : If))
+       parseDialect(xx) {
+         let Ex = Object.keys(this.dialects),
+           Hx = Ex.map((() => !1));
+         if (xx)
+           for (let rx of xx.split(" ")) {
+             let xx = Ex.indexOf(rx);
+             xx >= 0 && (Hx[xx] = !0)
+           }
+         let Kx = null;
+         for (let rx = 0; rx < Ex.length; rx++)
+           if (!Hx[rx])
+             for (let xx, Hx = this.dialects[Ex[rx]]; 65535 != (xx = this.data[Hx++]);)(Kx || (Kx = new Uint8Array(this.maxTerm + 1)))[xx] = 1;
+         return new bx(xx, Hx, Kx)
+       }
+       static deserialize(xx) {
+         return new nx(xx)
```

#### 120. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3146-L3148` → after: `L2633-L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2633-L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2633-L2635) · [Before (L3146-L3148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3146-L3148)

```diff
-       function SI(ff, tf) {
-         return ff === tf ? 0 : void 0 === ff ? -1 : void 0 === tf ? 1 : (ff = ff.toUpperCase()) < (tf = tf.toUpperCase()) ? -1 : ff > tf ? 1 : 0
-       }
+     function wx(xx, Ex) {
+       return xx[Ex] | xx[Ex + 1] << 16
+     }
```

#### 121. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3150-L3151` → after: `L2637-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2637-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2637-L2640) · [Before (L3150-L3151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3150-L3151)

```diff
-       function VI(ff, tf) {
-         return ff === tf ? 0 : void 0 === ff ? -1 : void 0 === tf ? 1 : (ff = ff.toLowerCase()) < (tf = tf.toLowerCase()) ? -1 : ff > tf ? 1 : 0
+     function Dx(xx) {
+       if (xx.external) {
+         let Ex = xx.extend ? 1 : 0;
+         return (Hx, Kx) => xx.external(Hx, Kx) << 1 | Ex
```

#### 122. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3154-L3156` → after: `L2692-L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2692-L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2692-L2993) · [Before (L3154-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3154-L3156)

```diff
-       function jI(ff, tf) {
-         return lI(ff, tf)
-       }
+     function yx(xx, Ex) {
+       return xx >= 65 && xx <= 90 || xx >= 97 && xx <= 122 || 95 == xx || xx >= 192 || !Ex && xx >= 48 && xx <= 57
+     }
+     const Ux = new Zx(((xx, Ex) => {
+         if (60 != xx.next || !Ex.dialectEnabled(0)) return;
+         if (xx.advance(), 47 == xx.next) return;
+         let Hx = 0;
+         for (; Xx.indexOf(xx.next) > -1;) xx.advance(), Hx++;
+         if (yx(xx.next, !0)) {
+           for (xx.advance(), Hx++; yx(xx.next, !1);) xx.advance(), Hx++;
+           for (; Xx.indexOf(xx.next) > -1;) xx.advance(), Hx++;
+           if (44 == xx.next) return;
+           for (let Ex = 0;; Ex++) {
+             if (7 == Ex) {
+               if (!yx(xx.next, !0)) return;
+               break
+ ... (286 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3158-L3174` → after: `L2995-L2999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R2995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L2995-L2999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L2995-L2999) · [Before (L3158-L3174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3158-L3174)

```diff
-       function RI(ff) {
-         return ff ? SI : jI
-       }
-       var PI, yI, mI = (() => function(ff) {
-         const tf = new Intl.Collator(ff, {
-           usage: "sort",
-           sensitivity: "variant",
-           numeric: !0
-         }).compare;
-         return (ff, If) => function(ff, tf, If) {
-           if (ff === tf) return 0;
-           if (void 0 === ff) return -1;
-           if (void 0 === tf) return 1;
-           const bf = If(ff, tf);
-           return bf < 0 ? -1 : bf > 0 ? 1 : 0
-         }(ff, If, tf)
- ... (1 more removed lines; see GitHub link above)
+     function KE(xx, Ex) {
+       let Hx = Cx.get(Ex);
+       if (Hx) return Hx;
+       let rx = [],
+         vx = !0;
```

#### 124. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3176-L3177` → after: `L3001-L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3001-L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3001-L3006) · [Before (L3176-L3177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3176-L3177)

```diff
-       function hI() {
-         return yI
+       function Bx(Ex, Hx) {
+         let Kx = xx.sliceString(Ex.from, Ex.to);
+         rx.push({
+           label: Kx,
+           type: Hx
+         })
```

#### 125. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3179-L3181` → after: `L3008-L3283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3008-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3008-L3283) · [Before (L3179-L3181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3179-L3181)

```diff
- 
-       function vI(ff) {
-         yI !== ff && (yI = ff, PI = void 0)
+       return Ex.cursor(Kx.f.IncludeAnonymous).iterate((Ex => {
+         if (vx) vx = !1;
+         else if (Ex.name) {
+           let xx = HE[Ex.name];
+           if (xx && xx(Ex, Bx) || sx.has(Ex.name)) return !1
+         } else if (Ex.to - Ex.from > 8192) {
+           for (let Hx of KE(xx, Ex.node)) rx.push(Hx);
+           return !1
+         }
+       })), Cx.set(Ex, rx), rx
+     }
+     const rE = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
+       vE = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", … [truncated]
+ 
+     function BE(xx) {
+       let Ex = (0, Lx.sb)(xx.state).resolveInner(xx.pos, -1);
+ ... (260 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3183-L3185` → after: `L3285-L3286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3285-L3286) · [Before (L3183-L3185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3183-L3185)

```diff
- 
-       function NI(ff, tf) {
-         return PI ?? (PI = mI(yI)), PI(ff, tf)
+       isActiveAt(xx, Ex) {
+         return Px(xx, Ex, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(cx) == this.data
```

#### 127. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3187-L3189` → after: `L3288-L3325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3288-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3288-L3325) · [Before (L3187-L3189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3187-L3189)

```diff
- 
-       function GI(ff, tf, If, bf) {
-         return ff === tf ? 0 : void 0 === ff ? -1 : void 0 === tf ? 1 : bf(ff[If], tf[If])
+       findRegions(xx) {
+         let Ex = xx.facet(Qx);
+         if ((null === Ex || void 0 === Ex ? void 0 : Ex.data) == this.data) return [{
+           from: 0,
+           to: xx.doc.length
+         }];
+         if (!Ex || !Ex.allowsNesting) return [];
+         let Hx = [],
+           Kx = (xx, Ex) => {
+             if (xx.prop(cx) == this.data) return void Hx.push({
+               from: Ex,
+               to: Ex + xx.length
+             });
+             let vx = xx.prop(rx.i.mounted);
+             if (vx) {
+               if (vx.tree.prop(cx) == this.data) {
+ ... (22 more added lines; see GitHub link above)
```

#### 128. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3191-L3193` → after: `L3327-L3328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3327-L3328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3327-L3328) · [Before (L3191-L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3191-L3193)

```diff
- 
-       function ZI(ff, tf) {
-         return BI(ff ? 1 : 0, tf ? 1 : 0)
+       get allowsNesting() {
+         return !0
```

#### 129. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3195-L3206` → after: `L3330-L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3330-L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3330-L3438) · [Before (L3195-L3206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3195-L3206)

```diff
- 
-       function xI(ff, tf, If) {
-         const bf = Math.max(2, Math.floor(.34 * ff.length));
-         let ef, Lf = Math.floor(.4 * ff.length) + 1;
-         for (const nf of tf) {
-           const tf = If(nf);
-           if (void 0 !== tf && Math.abs(tf.length - ff.length) <= bf) {
-             if (tf === ff) continue;
-             if (tf.length < 3 && tf.toLowerCase() !== ff.toLowerCase()) continue;
-             const If = iI(ff, tf, Lf - .1);
-             if (void 0 === If) continue;
-             Jb.assert(If < Lf), Lf = If, ef = nf
+     }
+ 
+     function Px(xx, Ex, Hx) {
+       let Kx = xx.facet(Qx),
+         vx = jx(xx).topNode;
+       if (!Kx || Kx.allowsNesting)
+         for (let Bx = vx; Bx; Bx = Bx.enter(Ex, Hx, rx.f.ExcludeBuffers | rx.f.EnterBracketed)) Bx.type.isTop && (vx = Bx);
+       return vx
+     }
+     hx.setState = vx.L.define();
+     class Zx extends hx {
+       constructor(xx, Ex, Hx) {
+         super(xx, Ex, [], Hx), this.parser = Ex
+       }
+       static define(xx) {
+         let Ex = Tx(xx.languageData);
+ ... (93 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3211-L3227` → after: `L3461-L3488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3461-L3488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3461-L3488) · [Before (L3211-L3227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3211-L3227)

```diff
- 
-       function iI(ff, tf, If) {
-         let bf = new Array(tf.length + 1),
-           ef = new Array(tf.length + 1);
-         const Lf = If + .01;
-         for (let Ef = 0; Ef <= tf.length; Ef++) bf[Ef] = Ef;
-         for (let Ef = 1; Ef <= ff.length; Ef++) {
-           const nf = ff.charCodeAt(Ef - 1),
-             af = Math.ceil(Ef > If ? Ef - If : 1),
-             df = Math.floor(tf.length > If + Ef ? If + Ef : tf.length);
-           ef[0] = Ef;
-           let sf = Ef;
-           for (let ff = 1; ff < af; ff++) ef[ff] = Lf;
-           for (let If = af; If <= df; If++) {
-             const Lf = ff[Ef - 1].toLowerCase() === tf[If - 1].toLowerCase() ? bf[If - 1] + .1 : bf[If - 1] + 2,
-               af = nf === tf.charCodeAt(If - 1) ? bf[If - 1] : Math.min(bf[If] + 1, ef[If - 1] + 1, Lf);
- ... (1 more removed lines; see GitHub link above)
+       changes(xx, Ex) {
+         let {
+           fragments: Hx,
+           tree: Kx,
+           treeLen: vx,
+           viewport: Bx,
+           skipped: ox
+         } = this;
+         if (this.takeTree(), !xx.empty) {
+           let Ex = [];
+           if (xx.iterChangedRanges(((xx, Hx, Kx, rx) => Ex.push({
+               fromA: xx,
+               toA: Hx,
+               fromB: Kx,
+               toB: rx
+             }))), Hx = rx.v.applyChanges(Hx, Ex), Kx = rx.y.empty, vx = 0, Bx = {
+ ... (12 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3234-L3235` → after: `L3491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3491) · [Before (L3234-L3235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3234-L3235)

```diff
-         const nf = bf[tf.length];
-         return nf > If ? void 0 : nf
+         return new ux(this.parser, Ex, Hx, Kx, vx, Bx, ox, this.scheduleOn)
```

#### 132. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3237-L3240` → after: `L3493-L3504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3493-L3504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3493-L3504) · [Before (L3237-L3240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3237-L3240)

```diff
- 
-       function MI(ff, tf, If) {
-         const bf = ff.length - tf.length;
-         return bf >= 0 && (If ? kI(ff.slice(bf), tf) : ff.indexOf(tf, bf) === bf)
+       updateViewport(xx) {
+         if (this.viewport.from == xx.from && this.viewport.to == xx.to) return !1;
+         this.viewport = xx;
+         let Ex = this.skipped.length;
+         for (let Hx = 0; Hx < this.skipped.length; Hx++) {
+           let {
+             from: Ex,
+             to: Kx
+           } = this.skipped[Hx];
+           Ex < xx.to && Kx > xx.from && (this.fragments = ax(this.fragments, Ex, Kx), this.skipped.splice(Hx--, 1))
+         }
+         return !(this.skipped.length >= Ex) && (this.reset(), !0)
```

#### 133. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3242-L3244` → after: `L3506-L3507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3506-L3507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3506-L3507) · [Before (L3242-L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3242-L3244)

```diff
- 
-       function WI(ff, tf) {
-         return MI(ff, tf) ? ff.slice(0, ff.length - tf.length) : ff
+       reset() {
+         this.parse && (this.takeTree(), this.parse = null)
```

#### 134. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3246-L3248` → after: `L3509-L3513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3509-L3513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3509-L3513) · [Before (L3246-L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3246-L3248)

```diff
- 
-       function qI(ff, tf) {
-         return MI(ff, tf) ? ff.slice(0, ff.length - tf.length) : void 0
+       skipUntilInView(xx, Ex) {
+         this.skipped.push({
+           from: xx,
+           to: Ex
+         })
```

#### 135. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3250-L3263` → after: `L3515-L3532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3515-L3532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3515-L3532) · [Before (L3250-L3263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3250-L3263)

```diff
- 
-       function gI(ff) {
-         let tf = ff.length;
-         for (let If = tf - 1; If > 0; If--) {
-           let bf = ff.charCodeAt(If);
-           if (bf >= 48 && bf <= 57)
-             do {
-               --If, bf = ff.charCodeAt(If)
-             } while (If > 0 && bf >= 48 && bf <= 57);
-           else {
-             if (!(If > 4) || 110 !== bf && 78 !== bf) break;
-             if (--If, bf = ff.charCodeAt(If), 105 !== bf && 73 !== bf) break;
-             if (--If, bf = ff.charCodeAt(If), 109 !== bf && 77 !== bf) break;
-             --If, bf = ff.charCodeAt(If)
+       static getSkippingParser(xx) {
+         return new class extends rx.r {
+           createParse(Ex, Hx, Kx) {
+             let vx = Kx[0].from,
+               Bx = Kx[Kx.length - 1].to;
+             return {
+               parsedPos: vx,
+               advance() {
+                 let Ex = Gx;
+                 if (Ex) {
+                   for (let xx of Kx) Ex.tempSkipped.push(xx);
+                   xx && (Ex.scheduleOn = Ex.scheduleOn ? Promise.all([Ex.scheduleOn, xx]) : xx)
+                 }
+                 return this.parsedPos = Bx, new rx.y(rx.n.none, [], [], Bx - vx)
+               },
+               stoppedAt: null,
+ ... (2 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3270-L3274` → after: `L3536-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3536-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3536-L3539) · [Before (L3270-L3274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3270-L3274)

```diff
- 
-       function pI(ff, tf) {
-         for (let If = 0; If < ff.length; If++)
-           if (ff[If] === tf) return FI(ff, If), !0;
-         return !1
+       isDone(xx) {
+         xx = Math.min(xx, this.state.doc.length);
+         let Ex = this.fragments;
+         return this.treeLen >= xx && Ex.length && 0 == Ex[0].from && Ex[0].to >= xx
```

#### 137. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3276-L3279` → after: `L3541-L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3541-L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3541-L3542) · [Before (L3276-L3279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3276-L3279)

```diff
- 
-       function FI(ff, tf) {
-         for (let If = tf; If < ff.length - 1; If++) ff[If] = ff[If + 1];
-         ff.pop()
+       static get() {
+         return Gx
```

#### 138. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3282-L3283` → after: `L3669-L3690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3669-L3690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3669-L3690) · [Before (L3282-L3283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3282-L3283)

```diff
-       function HI(ff, tf) {
-         ff[tf] = ff[ff.length - 1], ff.pop()
+     function Fx(xx) {
+       let Ex = xx.facet(Dx);
+       return 9 == Ex.charCodeAt(0) ? xx.tabSize * Ex.length : Ex.length
+     }
+ 
+     function Xx(xx, Ex) {
+       let Hx = "",
+         Kx = xx.tabSize,
+         rx = xx.facet(Dx)[0];
+       if ("\t" == rx) {
+         for (; Ex >= Kx;) Hx += "\t", Ex -= Kx;
+         rx = " "
+       }
+       for (let vx = 0; vx < Ex; vx++) Hx += rx;
+       return Hx
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3285-L3291` → after: `L3692-L3710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3692-L3710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3692-L3710) · [Before (L3285-L3291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3285-L3291)

```diff
- 
-       function fb(ff, tf) {
-         return function(ff, tf) {
-           for (let If = 0; If < ff.length; If++)
-             if (tf(ff[If])) return HI(ff, If), !0;
-           return !1
-         }(ff, (ff => ff === tf))
+       let Hx = jx(xx.state);
+       return Hx.length >= Ex ? function(xx, Ex, Hx) {
+         let Kx = Ex.resolveStack(Hx),
+           rx = Ex.resolveInner(Hx, -1).resolve(Hx, 0).enterUnfinishedNodesBefore(Hx);
+         if (rx != Kx.node) {
+           let xx = [];
+           for (let Ex = rx; Ex && !(Ex.from < Kx.node.from || Ex.to > Kx.node.to || Ex.from == Kx.node.from && Ex.type == Kx.node.type); Ex = Ex.parent) xx.push(Ex);
+           for (let Ex = xx.length - 1; Ex >= 0; Ex--) Kx = {
+             node: xx[Ex],
+             next: Kx
+           }
+         }
+         return Ix(Kx, xx, Hx)
+       }(xx, Hx, Ex) : null
+     }
+     class gx {
+ ... (3 more added lines; see GitHub link above)
```

#### 140. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3293-L3295` → after: `L3712-L3728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3712-L3728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3712-L3728) · [Before (L3293-L3295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3293-L3295)

```diff
- 
-       function tb(ff) {
-         return ff ? XI : wI
+       lineAt(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           Hx = this.state.doc.lineAt(xx),
+           {
+             simulateBreak: Kx,
+             simulateDoubleBreak: rx
+           } = this.options;
+         return null != Kx && Kx >= Hx.from && Kx <= Hx.to ? rx && Kx == xx ? {
+           text: "",
+           from: xx
+         } : (Ex < 0 ? Kx < xx : Kx <= xx) ? {
+           text: Hx.text.slice(Kx - Hx.from),
+           from: Kx
+         } : {
+           text: Hx.text.slice(0, Kx - Hx.from),
+           from: Hx.from
+ ... (1 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3297-L3298` → after: `L3730-L3732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3730-L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3730-L3732) · [Before (L3297-L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3297-L3298)

```diff
- 
-       function Ib(ff) {
+       textAfterPos(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         if (this.options.simulateDoubleBreak && xx == this.options.simulateBreak) return "";
```

#### 142. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3300-L3307` → after: `L3734-L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3734-L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3734-L3737) · [Before (L3300-L3307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3300-L3307)

```diff
-           prefix: tf,
-           suffix: If
-         } = ff;
-         return `${tf}*${If}`
-       }
- 
-       function bb(ff, tf) {
-         return Jb.assert(ab(ff, tf)), tf.substring(ff.prefix.length, tf.length - ff.suffix.length)
+           text: Hx,
+           from: Kx
+         } = this.lineAt(xx, Ex);
+         return Hx.slice(xx - Kx, Math.min(Hx.length, xx + 100 - Kx))
```

#### 143. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3309-L3315` → after: `L3739-L3762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3739-L3762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3739-L3762) · [Before (L3309-L3315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3309-L3315)

```diff
- 
-       function eb(ff, tf, If) {
-         let bf, ef = -1;
-         for (let Lf = 0; Lf < ff.length; Lf++) {
-           const nf = ff[Lf],
-             Ef = tf(nf);
-           Ef.prefix.length > ef && ab(Ef, If) && (ef = Ef.prefix.length, bf = nf)
+       column(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           {
+             text: Hx,
+             from: Kx
+           } = this.lineAt(xx, Ex),
+           rx = this.countColumn(Hx, xx - Kx),
+           vx = this.options.overrideIndentation ? this.options.overrideIndentation(Kx) : -1;
+         return vx > -1 && (rx += vx - this.countColumn(Hx, Hx.search(/\S|$/))), rx
+       }
+       countColumn(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx.length;
+         return (0, vx.fb)(xx, this.state.tabSize, Ex)
+       }
+       lineIndent(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+ ... (8 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3317-L3321` → after: `L3764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3764) · [Before (L3317-L3321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3317-L3321)

```diff
-         return bf
-       }
- 
-       function Lb(ff, tf, If) {
-         return If ? kI(ff.slice(0, tf.length), tf) : 0 === ff.lastIndexOf(tf, 0)
+         return this.countColumn(Hx, Hx.search(/\S|$/))
```

#### 145. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3323-L3325` → after: `L3766-L3767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3766-L3767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3766-L3767) · [Before (L3323-L3325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3323-L3325)

```diff
- 
-       function nb(ff, tf) {
-         return Lb(ff, tf) ? ff.substr(tf.length) : ff
+       get simulatedBreak() {
+         return this.options.simulateBreak || null
```

#### 146. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3328-L3330` → after: `L3772-L3775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3772-L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3772-L3775) · [Before (L3328-L3330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3328-L3330)

```diff
-       function Eb(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XI;
-         return Lb(If(ff), If(tf)) ? ff.substring(tf.length) : void 0
+     function Ix(xx, Ex, Hx) {
+       for (let Kx = xx; Kx; Kx = Kx.next) {
+         let xx = lx(Kx.node);
+         if (xx) return xx(Ux.create(Ex, Hx, Kx))
```

#### 147. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3333-L3338` → after: `L3780-L3789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3780-L3789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3780-L3789) · [Before (L3333-L3338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3333-L3338)

```diff
-       function ab(ff, tf) {
-         let {
-           prefix: If,
-           suffix: bf
-         } = ff;
-         return tf.length >= If.length + bf.length && Lb(tf, If) && MI(tf, bf)
+     function lx(xx) {
+       let Ex = xx.type.prop(Vx);
+       if (Ex) return Ex;
+       let Hx, Kx = xx.firstChild;
+       if (Kx && (Hx = Kx.type.prop(rx.i.closedBy))) {
+         let Ex = xx.lastChild,
+           Kx = Ex && Hx.indexOf(Ex.name) > -1;
+         return xx => Jx(xx, !0, 1, void 0, Kx && ! function(xx) {
+           return xx.pos == xx.options.simulateBreak && xx.options.simulateDoubleBreak
+         }(xx) ? Ex.from : void 0)
```

#### 148. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3341-L3342` → after: `L3794-L3799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3794-L3799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3794-L3799) · [Before (L3341-L3342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3341-L3342)

```diff
-       function db(ff, tf) {
-         return If => ff(If) && tf(If)
+     function yx() {
+       return 0
+     }
+     class Ux extends gx {
+       constructor(xx, Ex, Hx) {
+         super(xx.state, xx.options), this.base = xx, this.pos = Ex, this.context = Hx
```

#### 149. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3344-L3352` → after: `L3801-L3802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3801-L3802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3801-L3802) · [Before (L3344-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3344-L3352)

```diff
- 
-       function cb() {
-         for (var ff = arguments.length, tf = new Array(ff), If = 0; If < ff; If++) tf[If] = arguments[If];
-         return function() {
-           let ff;
-           for (const If of tf)
-             if (ff = If(...arguments), ff) return ff;
-           return ff
-         }
+       get node() {
+         return this.context.node
```

#### 150. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3354-L3358` → after: `L3804-L3805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3804-L3805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3804-L3805) · [Before (L3354-L3358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3354-L3358)

```diff
- 
-       function sb(ff) {
-         return function() {
-           return !ff(...arguments)
-         }
+       static create(xx, Ex, Hx) {
+         return new Ux(xx, Ex, Hx)
```

#### 151. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3360-L3364` → after: `L3807-L3808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3807-L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3807-L3808) · [Before (L3360-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3360-L3364)

```diff
- 
-       function Db(ff) {}
- 
-       function zb(ff) {
-         return void 0 === ff ? void 0 : [ff]
+       get textAfter() {
+         return this.textAfterPos(this.pos)
```

#### 152. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3366-L3381` → after: `L3810-L3811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3810-L3811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3810-L3811) · [Before (L3366-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3366-L3381)

```diff
- 
-       function ub(ff, tf, If, bf, ef, Lf) {
-         Lf ?? (Lf = sI);
-         let nf = 0,
-           Ef = 0;
-         const af = ff.length,
-           df = tf.length;
-         let sf = !1;
-         for (; nf < af && Ef < df;) {
-           const af = ff[nf],
-             df = tf[Ef],
-             Df = If(af, df); - 1 === Df ? (bf(af), nf++, sf = !0) : 1 === Df ? (ef(df), Ef++, sf = !0) : (Lf(df, af), nf++, Ef++)
-         }
-         for (; nf < af;) bf(ff[nf++]), sf = !0;
-         for (; Ef < df;) ef(tf[Ef++]), sf = !0;
-         return sf
+       get baseIndent() {
+         return this.baseIndentFor(this.node)
```

#### 153. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3384-L3386` → after: `L3873-L3880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3873-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3873-L3880) · [Before (L3384-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3384-L3386)

```diff
-       function Xb(ff) {
-         const tf = [];
-         return ob(ff, tf, void 0, 0), tf
+     function mx() {
+       let {
+         except: xx,
+         units: Ex = 1
+       } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+       return Hx => {
+         let Kx = xx && xx.test(Hx.textAfter);
+         return Hx.baseIndent + (Kx ? 0 : Ex * Hx.unit)
```

#### 154. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3389-L3392` → after: `L3885-L3916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3885-L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3885-L3916) · [Before (L3389-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3389-L3392)

```diff
-       function ob(ff, tf, If, bf) {
-         for (const ef of ff[bf]) {
-           let Lf;
-           If ? (Lf = If.slice(), Lf.push(ef)) : Lf = [ef], bf === ff.length - 1 ? tf.push(Lf) : ob(ff, tf, Lf, bf + 1)
+     function Ox() {
+       return vx.p.transactionFilter.of((xx => {
+         if (!xx.docChanged || !xx.isUserEvent("input.type") && !xx.isUserEvent("input.complete")) return xx;
+         let Ex = xx.startState.languageDataAt("indentOnInput", xx.startState.selection.main.head);
+         if (!Ex.length) return xx;
+         let Hx = xx.newDoc,
+           {
+             head: Kx
+           } = xx.newSelection.main,
+           rx = Hx.lineAt(Kx);
+         if (Kx > rx.from + Lx) return xx;
+         let vx = Hx.sliceString(rx.from, Kx);
+         if (!Ex.some((xx => xx.test(vx)))) return xx;
+         let {
+           state: Bx
+         } = xx, ox = -1, fx = [];
+ ... (16 more added lines; see GitHub link above)
```

#### 155. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3395-L3401` → after: `L3946-L3958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3946-L3958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3946-L3958) · [Before (L3395-L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3395-L3401)

```diff
- 
-       function Cb(ff, tf) {
-         if (void 0 !== ff) {
-           const If = ff.length;
-           let bf = 0;
-           for (; bf < If && tf(ff[bf]);) bf++;
-           return ff.slice(0, bf)
+       return function(xx, Ex, Hx) {
+         let Kx = jx(xx);
+         if (Kx.length < Hx) return null;
+         let rx = null;
+         for (let vx = Kx.resolveStack(Hx, 1); vx; vx = vx.next) {
+           let Bx = vx.node;
+           if (Bx.to <= Hx || Bx.from > Hx) continue;
+           if (rx && Bx.from < Ex) break;
+           let ox = Bx.type.prop(ix);
+           if (ox && (Bx.to < Kx.length - 50 || Kx.length == xx.doc.length || !Nx(Bx))) {
+             let Kx = ox(Bx, xx);
+             Kx && Kx.from <= Hx && Kx.from >= Ex && Kx.to > Hx && (rx = Kx)
+           }
```

#### 156. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3403` → after: `L3960-L3977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3960-L3977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3960-L3977) · [Before (L3403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3403)

```diff
-       }
+         return rx
+       }(xx, Ex, Hx)
+     }
+ 
+     function sx(xx, Ex) {
+       let Hx = Ex.mapPos(xx.from, 1),
+         Kx = Ex.mapPos(xx.to, -1);
+       return Hx >= Kx ? void 0 : {
+         from: Hx,
+         to: Kx
+       }
+     }
+     const xE = vx.L.define({
+         map: sx
+       }),
+       EE = vx.L.define({
+ ... (2 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3405-L3410` → after: `L3979-L4078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R3979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L3979-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L3979-L4078) · [Before (L3405-L3410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3405-L3410)

```diff
-       function wb(ff, tf) {
-         if (void 0 !== ff) {
-           const If = ff.length;
-           let bf = 0;
-           for (; bf < If && tf(ff[bf]);) bf++;
-           return ff.slice(bf)
+     function HE(xx) {
+       let Ex = [];
+       for (let {
+           head: Hx
+         }
+         of xx.state.selection.Ph) Ex.some((xx => xx.from <= Hx && xx.to >= Hx)) || Ex.push(xx.lineBlockAt(Hx));
+       return Ex
+     }
+     const KE = vx.P.define({
+       create: () => Bx.c.none,
+       update(xx, Ex) {
+         Ex.isUserEvent("delete") && Ex.changes.iterChangedRanges(((Ex, Hx) => xx = rE(xx, Ex, Hx))), xx = xx.map(Ex.changes);
+         for (let Hx of Ex.effects)
+           if (Hx.is(xE) && !BE(xx, Hx.value.from, Hx.value.to)) {
+             let {
+               preparePlaceholder: Kx
+ ... (84 more added lines; see GitHub link above)
```

#### 158. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3412-L3422` → after: `L4080-L4092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4080-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4080-L4092) · [Before (L3412-L3422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3412-L3422)

```diff
-       }
- 
-       function Ub() {
-         return "undefined" !== typeof process && !!process.nextTick && !process.browser && !0
-       }
-       var Jb, rb = (ff => (ff[ff.Off = 0] = "Off", ff[ff.Error = 1] = "Error", ff[ff.Warning = 2] = "Warning", ff[ff.Info = 3] = "Info", ff[ff.Verbose = 4] = "Verbose", ff))(rb || {});
-       (ff => {
-         let tf = 0;
- 
-         function If(tf) {
-           return ff.currentLogLevel <= tf
+       }, {
+         key: "Ctrl-Shift-]",
+         mac: "Cmd-Alt-]",
+         run: xx => {
+           if (!xx.state.field(KE, !1)) return !1;
+           let Ex = [];
+           for (let Hx of HE(xx)) {
+             let Kx = vE(xx.state, Hx.from, Hx.to);
+             Kx && Ex.push(EE.of(Kx), fE(xx, Kx, !1))
+           }
+           return Ex.length && xx.dispatch({
+             effects: Ex
+           }), Ex.length > 0
```

#### 159. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3424-L3426` → after: `L4094-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4094-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4094-L4122) · [Before (L3424-L3426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3424-L3426)

```diff
- 
-         function bf(tf, bf) {
-           ff.loggingHost && If(tf) && ff.loggingHost.log(tf, bf)
+       }, {
+         key: "Ctrl-Alt-[",
+         run: xx => {
+           let {
+             state: Ex
+           } = xx, Hx = [];
+           for (let Kx = 0; Kx < Ex.doc.length;) {
+             let rx = xx.lineBlockAt(Kx),
+               vx = Cx(Ex, rx.from, rx.to);
+             vx && Hx.push(xE.of(vx)), Kx = (vx ? xx.lineBlockAt(vx.to) : rx).to + 1
+           }
+           return Hx.length && xx.dispatch({
+             effects: oE(xx.state, Hx)
+           }), !!Hx.length
+         }
+       }, {
+ ... (13 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3429-L3442` → after: `L4134-L4258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4134-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4134-L4258) · [Before (L3429-L3442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3429-L3442)

```diff
-         function ef(ff) {
-           bf(3, ff)
-         }
-         var Lf;
-         ff.currentLogLevel = 2, ff.isDebugging = !1, ff.shouldLog = If, ff.log = ef, (Lf = ef = ff.log || (ff.log = {})).error = function(ff) {
-           bf(1, ff)
-         }, Lf.warn = function(ff) {
-           bf(2, ff)
-         }, Lf.log = function(ff) {
-           bf(3, ff)
-         }, Lf.trace = function(ff) {
-           bf(4, ff)
-         };
-         const nf = {};
+     function hE(xx) {
+       let Ex = [KE, GE];
+       return xx && Ex.push(pE.of(xx)), Ex
+     }
+ 
+     function PE(xx, Ex) {
+       let {
+         state: Hx
+       } = xx, Kx = Hx.facet(pE), rx = Ex => {
+         let Hx = xx.lineBlockAt(xx.posAtDOM(Ex.target)),
+           Kx = vE(xx.state, Hx.from, Hx.to);
+         Kx && xx.dispatch({
+           effects: EE.of(Kx)
+         }), Ex.preventDefault()
+       };
+       if (Kx.placeholderDOM) return Kx.placeholderDOM(xx, rx, Ex);
+ ... (109 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3445-L3465` → after: `L4261-L4262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4261-L4262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4261-L4262) · [Before (L3445-L3465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3445-L3465)

```diff
-           return tf >= ff
-         }
- 
-         function af(tf, If) {
-           return !!Ef(tf) || (nf[If] = {
-             level: tf,
-             assertion: ff[If]
-           }, ff[If] = sI, !1)
-         }
- 
-         function df(ff, tf) {
-           const If = new Error(ff ? `Debug Failure. ${ff}` : "Debug Failure.");
-           throw Error.captureStackTrace && Error.captureStackTrace(If, tf || df), If
-         }
- 
-         function sf(ff, tf, If, bf) {
- ... (5 more removed lines; see GitHub link above)
+           let Ex = fx.b.newName();
+           return (Hx || (Hx = Object.create(null)))["." + Ex] = xx, Ex
```

#### 162. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3468-L3470` → after: `L4285-L4408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4285-L4408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4285-L4408) · [Before (L3468-L3470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3468-L3470)

```diff
-         function zf(ff, tf, If) {
-           for (const bf of ff) Df(bf, tf, If || zf)
-         }
+     function tE(xx) {
+       let Ex = xx.facet(aE);
+       return Ex.length ? Ex : xx.facet(RE)
+     }
+ 
+     function AE(xx, Ex) {
+       let Hx, Kx = [QE];
+       return xx instanceof uE && (xx.module && Kx.push(Bx.h.styleModule.of(xx.module)), Hx = xx.themeType), (null === Ex || void 0 === Ex ? void 0 : Ex.fallback) ? Kx.push(RE.of(xx)) : Hx ? Kx.push(aE.computeN([Bx.h.darkTheme], (Ex => Ex.facet(Bx.h.darkTheme) == ("dark" == Hx) ?  … [truncated]
+     }
+     class bE {
+       constructor(xx) {
+         this.markCache = Object.create(null), this.tree = jx(xx.state), this.mK = this.buildDeco(xx, tE(xx.state)), this.decoratedTo = xx.viewport.to
+       }
+       update(xx) {
+         let Ex = jx(xx.state),
+           Hx = tE(xx.state),
+ ... (108 more added lines; see GitHub link above)
```

#### 163. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3472-L3474` → after: `L4410-L4468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4410-L4468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4410-L4468) · [Before (L3472-L3474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3472-L3474)

```diff
-         function uf(ff) {
-           let tf = arguments.length > 2 ? arguments[2] : void 0;
-           return df(`${arguments.length>1&&void 0!==arguments[1]?arguments[1]:"Illegal value:"} ${"object"===typeof ff&&Rt(ff,"kind")&&Rt(ff,"pos")?"SyntaxKind: "+rf(ff.kind):JSON.stringify(ff)}`, tf || uf)
+     function VE(xx) {
+       let Ex = [],
+         Hx = xx.matched ? qE : gE;
+       return Ex.push(Hx.range(xx.start.from, xx.start.to)), xx.end && Ex.push(Hx.range(xx.end.from, xx.end.to)), Ex
+     }
+ 
+     function IE(xx) {
+       let Ex = [],
+         Hx = xx.facet(XE);
+       for (let Kx of xx.selection.Ph) {
+         if (!Kx.empty) continue;
+         let rx = JE(xx, Kx.head, -1, Hx) || Kx.head > 0 && JE(xx, Kx.head - 1, 1, Hx) || Hx.afterCursor && (JE(xx, Kx.head, 1, Hx) || Kx.head < xx.doc.length && JE(xx, Kx.head + 1, -1, Hx));
+         rx && (Ex = Ex.concat(Hx.renderMatch(rx, xx)))
+       }
+       return Bx.c.set(Ex, !0)
+     }
+ ... (43 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3476-L3485` → after: `L4470-L4500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4470-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4470-L4500) · [Before (L3476-L3485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3476-L3485)

```diff
- 
-         function Xf(ff) {}
- 
-         function of(ff) {
-           if ("function" !== typeof ff) return "";
-           if (Rt(ff, "name")) return ff.name;
-           {
-             const tf = Function.prototype.toString.call(ff),
-               If = /^function\s+([\w$]+)\s*\(/.exec(tf);
-             return If ? If[1] : ""
+       }
+       return function(xx, Ex, Hx, Kx, rx, vx, Bx) {
+         if (Hx < 0 ? !Ex : Ex == xx.doc.length) return null;
+         let ox = Hx < 0 ? xx.sliceDoc(Ex - 1, Ex) : xx.sliceDoc(Ex, Ex + 1),
+           fx = Bx.indexOf(ox);
+         if (fx < 0 || fx % 2 == 0 != Hx > 0) return null;
+         let cx = {
+             from: Hx < 0 ? Ex - 1 : Ex,
+             to: Hx > 0 ? Ex + 1 : Ex
+           },
+           Tx = xx.doc.iterRange(Ex, Hx > 0 ? xx.doc.length : 0),
+           px = 0;
+         for (let hx = 0; !Tx.next().done && hx <= vx;) {
+           let xx = Tx.value;
+           Hx < 0 && (hx += xx.length);
+           let vx = Ex + hx * Hx;
+ ... (15 more added lines; see GitHub link above)
```

#### 165. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3489-L3498` → after: `L4511-L4531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4511-L4531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4511-L4531) · [Before (L3489-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3489-L3498)

```diff
-         function Cf() {
-           let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             tf = arguments.length > 2 ? arguments[2] : void 0;
-           const If = function(ff) {
-             const tf = Uf.get(ff);
-             if (tf) return tf;
-             const If = [];
-             for (const ef in ff) {
-               const tf = ff[ef];
-               "number" === typeof tf && If.push([tf, ef])
+     function eE(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       let ox = Kx.parent,
+         fx = {
+           from: rx.from,
+           to: rx.to
+         },
+         cx = 0,
+         Tx = null === ox || void 0 === ox ? void 0 : ox.cursor();
+       if (Tx && (Hx < 0 ? Tx.childBefore(Kx.from) : Tx.childAfter(Kx.to)))
+         do {
+           if (Hx < 0 ? Tx.to <= Kx.from : Tx.from >= Kx.to) {
+             if (0 == cx && vx.indexOf(Tx.type.name) > -1 && Tx.from < Tx.to) {
+               let xx = ME(Tx);
+               return {
+                 start: fx,
+                 end: xx ? {
+ ... (5 more added lines; see GitHub link above)
```

#### 166. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3500-L3509` → after: `L4533-L4546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4533-L4546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4533-L4546) · [Before (L3500-L3509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3500-L3509)

```diff
-             const bf = ot(If, ((ff, tf) => BI(ff[0], tf[0])));
-             return Uf.set(ff, bf), bf
-           }(arguments.length > 1 ? arguments[1] : void 0);
-           if (0 === ff) return If.length > 0 && 0 === If[0][0] ? If[0][1] : "0";
-           if (tf) {
-             const tf = [];
-             let bf = ff;
-             for (const [ef, Lf] of If) {
-               if (ef > ff) break;
-               0 !== ef && ef & ff && (tf.push(Lf), bf &= ~ef)
+             if (kE(Tx.type, Hx, Bx)) cx++;
+             else if (kE(Tx.type, -Hx, Bx)) {
+               if (0 == cx) {
+                 let xx = ME(Tx);
+                 return {
+                   start: fx,
+                   end: xx && xx.from < xx.to ? {
+                     from: xx.from,
+                     to: xx.to
+                   } : void 0,
+                   matched: !1
+                 }
+               }
+               cx--
```

#### 167. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3511-L3524` → after: `L4548-L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4548-L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4548-L4644) · [Before (L3511-L3524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3511-L3524)

```diff
-             if (0 === bf) return tf.join("|")
-           } else
-             for (const [bf, ef] of If)
-               if (bf === ff) return ef;
-           return ff.toString()
-         }
-         ff.getAssertionLevel = function() {
-           return tf
-         }, ff.setAssertionLevel = function(If) {
-           const bf = tf;
-           if (tf = If, If > bf)
-             for (const tf of yt(nf)) {
-               const bf = nf[tf];
-               void 0 !== bf && ff[tf] !== bf.assertion && If >= bf.level && (ff[tf] = bf, nf[tf] = void 0)
+           }
+         } while (Hx < 0 ? Tx.prevSibling() : Tx.nextSibling());
+       return {
+         start: fx,
+         matched: !1
+       }
+     }
+     const mE = Object.create(null),
+       LE = [rx.n.none],
+       OE = [],
+       WE = Object.create(null),
+       iE = Object.create(null);
+     for (let [CE, sE] of [
+         ["variable", "variableName"],
+         ["variable-2", "variableName.special"],
+         ["string-2", "string.special"],
+ ... (81 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3526-L3530` → after: `L4646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4646) · [Before (L3526-L3530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3526-L3530)

```diff
-         }, ff.shouldAssert = Ef, ff.fail = df, ff.failBadSyntaxKind = function ff(tf, If, bf) {
-           return df(`${If||"Unexpected node."}\r\nNode ${rf(tf.kind)} was unexpected.`, bf || ff)
-         }, ff.assert = sf, ff.assertEqual = function ff(tf, If, bf, ef, Lf) {
-           if (tf !== If) {
-             df(`Expected ${tf} === ${If}. ${bf?ef?`${bf} ${ef}`:bf:""}`, Lf || ff)
+             Tx.push(Hx), rx++, Ex = Math.min(Hx.to, Ex)
```

#### 169. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3532-L3564` → after: `L4648-L4676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4648-L4676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4648-L4676) · [Before (L3532-L3564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3532-L3564)

```diff
-         }, ff.assertLessThan = function ff(tf, If, bf, ef) {
-           tf >= If && df(`Expected ${tf} < ${If}. ${bf||""}`, ef || ff)
-         }, ff.assertLessThanOrEqual = function ff(tf, If, bf) {
-           tf > If && df(`Expected ${tf} <= ${If}`, bf || ff)
-         }, ff.assertGreaterThanOrEqual = function ff(tf, If, bf) {
-           tf < If && df(`Expected ${tf} >= ${If}`, bf || ff)
-         }, ff.assertIsDefined = Df, ff.checkDefined = function ff(tf, If, bf) {
-           return Df(tf, If, bf || ff), tf
-         }, ff.assertEachIsDefined = zf, ff.checkEachDefined = function ff(tf, If, bf) {
-           return zf(tf, If, bf || ff), tf
-         }, ff.assertNever = uf, ff.assertEachNode = function ff(tf, If, bf, ef) {
-           af(1, "assertEachNode") && sf(void 0 === If || Jf(tf, If), bf || "Unexpected node.", (() => `Node array did not pass test '${of(If)}'.`), ef || ff)
-         }, ff.assertNode = function ff(tf, If, bf, ef) {
-           af(1, "assertNode") && sf(void 0 !== tf && (void 0 === If || If(tf)), bf || "Unexpected node.", (() => `Node ${rf(null==tf?void 0:tf.kind)} did not pass test '${of(If)}'.`), ef || ff)
-         }, ff.assertNotNode = function ff(tf, If, bf, ef) {
-           af(1, "assertNotNode") && sf(void 0 === tf || void 0 === If || !If(tf), bf || "Unexpected node.", (() => `Node ${rf(tf.kind)} should not have passed test '${of(If)}'.`), ef || ff)
- ... (17 more removed lines; see GitHub link above)
+           Ex = Math.min(Ex, Zx);
+           let vx = !1;
+           if (Tx.some((Hx => Hx.from == xx && (Hx.to == Ex || Ex == Zx))) && (vx = xx == Ex, !vx && Ex - xx < 10)) {
+             let Hx = xx - (Px + hx.value.length);
+             Hx > 0 && (hx.next(Hx), Px = xx);
+             for (let Kx = xx;;) {
+               if (Kx >= Ex) {
+                 vx = !0;
+                 break
+               }
+               if (!hx.lineBreak && Px + hx.value.length > Kx) break;
+               Kx = Px + hx.value.length, Px += hx.value.length, hx.next()
+             }
+           }
+           let ox = gx(Tx);
+           if (vx) cx.add(xx, xx, Kx.c.widget({
+ ... (13 more added lines; see GitHub link above)
```

#### 170. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3567-L3569` → after: `L4683-L4737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4683-L4737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4683-L4737) · [Before (L3567-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3567-L3569)

```diff
-         function Of(ff) {
-           return Cf(ff, Be, !0)
-         }
+     function fx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         Kx = null;
+       return xx.between(Hx, 1e9, ((xx, Hx, rx) => {
+         let {
+           spec: vx
+         } = rx;
+         if (!(Ex && vx.diagnostics.indexOf(Ex) < 0))
+           if (Kx) {
+             if (vx.diagnostics.indexOf(Kx.diagnostic) < 0) return !1;
+             Kx = new Bx(Kx.from, Hx, Kx.diagnostic)
+           } else Kx = new Bx(xx, Hx, Ex || vx.diagnostics[0])
+       })), Kx
+     }
+ 
+ ... (39 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3571-L3572` → after: `L4739-L4797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4739-L4797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4739-L4797) · [Before (L3571-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3571-L3572)

```diff
-         function kf(ff) {
-           return Cf(ff, mL, !0)
+     function Yx(xx, Ex, Hx) {
+       let Kx, {
+           diagnostics: rx
+         } = xx.state.field(Zx),
+         vx = -1,
+         Bx = -1;
+       rx.between(Ex - (Hx < 0 ? 1 : 0), Ex + (Hx > 0 ? 1 : 0), ((xx, rx, ox) => {
+         let {
+           spec: fx
+         } = ox;
+         if (Ex >= xx && Ex <= rx && (xx == rx || (Ex > xx || Hx > 0) && (Ex < rx || Hx < 0))) return Kx = fx.diagnostics, vx = xx, Bx = rx, !1
+       }));
+       let ox = xx.state.facet(ax).tooltipFilter;
+       return Kx && ox && (Kx = ox(Kx, xx.state)), Kx ? {
+         pos: vx,
+         end: Bx,
+ ... (43 more added lines; see GitHub link above)
```

#### 172. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3574-L3576` → after: `L4799-L4834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4799-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4799-L4834) · [Before (L3574-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3574-L3576)

```diff
- 
-         function Kf(ff) {
-           return Cf(ff, vL, !0)
+       }],
+       ux = Kx.m.fromClass(class {
+         constructor(xx) {
+           this.view = xx, this.timeout = -1, this.set = !0;
+           let {
+             delay: Ex
+           } = xx.state.facet(ax);
+           this.lintTime = Date.now() + Ex, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, Ex)
+         }
+         run() {
+           clearTimeout(this.timeout);
+           let xx = Date.now();
+           if (xx < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - xx);
+           else {
+             this.set = !1;
+             let {
+ ... (20 more added lines; see GitHub link above)
```

#### 173. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3578-L3580` → after: `L4836-L4838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4836-L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4836-L4838) · [Before (L3578-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3578-L3580)

```diff
- 
-         function lf(ff) {
-           return Cf(ff, tL, !0)
+         update(xx) {
+           let Ex = xx.state.facet(ax);
+           (xx.docChanged || Ex != xx.startState.facet(ax) || Ex.needsRefresh && Ex.needsRefresh(xx)) && (this.lintTime = Date.now() + Ex.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, Ex.delay)))
```

#### 174. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3582-L3584` → after: `L4840-L4841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4840-L4841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4840-L4841) · [Before (L3582-L3584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3582-L3584)

```diff
- 
-         function Bf(ff) {
-           return Cf(ff, LL, !0)
+         force() {
+           this.set && (this.lintTime = Date.now(), this.run())
```

#### 175. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3586-L3588` → after: `L4843-L4844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4843-L4844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4843-L4844) · [Before (L3586-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3586-L3588)

```diff
- 
-         function Qf(ff) {
-           return Cf(ff, zL, !0)
+         destroy() {
+           clearTimeout(this.timeout)
```

#### 176. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3590-L3592` → after: `L4846-L4882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4846-L4882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4846-L4882) · [Before (L3590-L3592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3590-L3592)

```diff
- 
-         function Yf(ff) {
-           return Cf(ff, nL, !0)
+       });
+     const ax = rx.s.define({
+       combine: xx => ({
+         sources: xx.map((xx => xx.source)).filter((xx => null != xx)),
+         ...(0, rx.bb)(xx.map((xx => xx.config)), {
+           delay: 750,
+           markerFilter: null,
+           tooltipFilter: null,
+           needsRefresh: null,
+           hideOn: () => null
+         }, {
+           delay: Math.max,
+           markerFilter: Rx,
+           tooltipFilter: Rx,
+           needsRefresh: (xx, Ex) => xx ? Ex ? Hx => xx(Hx) || Ex(Hx) : xx : Ex,
+           hideOn: (xx, Ex) => xx ? Ex ? (Hx, Kx, rx) => xx(Hx, Kx, rx) || Ex(Hx, Kx, rx) : xx : Ex,
+ ... (21 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3594-L3596` → after: `L4884-L4890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4884-L4890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4884-L4890) · [Before (L3594-L3596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3594-L3596)

```diff
- 
-         function Af(ff) {
-           return Cf(ff, Re, !0)
+         of xx) {
+         for (let xx = 0; xx < Hx.length; xx++) {
+           let Kx = Hx[xx];
+           if (/[a-zA-Z]/.test(Kx) && !Ex.some((xx => xx.toLowerCase() == Kx.toLowerCase()))) {
+             Ex.push(Kx);
+             continue xx
+           }
```

#### 178. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3598-L3613` → after: `L4892-L4895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4892-L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4892-L4895) · [Before (L3598-L3613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3598-L3613)

```diff
-         ff.formatSyntaxKind = rf, ff.formatSnippetKind = function(ff) {
-           return Cf(ff, hL, !1)
-         }, ff.formatScriptKind = function(ff) {
-           return Cf(ff, SL, !1)
-         }, ff.formatNodeFlags = Tf, ff.formatNodeCheckFlags = function(ff) {
-           return Cf(ff, eL, !0)
-         }, ff.formatModifierFlags = Of, ff.formatTransformFlags = kf, ff.formatEmitFlags = Kf, ff.formatSymbolFlags = lf, ff.formatTypeFlags = Bf, ff.formatSignatureFlags = Qf, ff.formatObjectFlags = Yf, ff.formatFlowFlags = Af, ff.formatRelationComparisonResult = function(ff) {
-           return Cf(ff, Ye, !0)
-         }, ff.formatCheckMode = function(ff) {
-           return Cf(ff, MZ, !0)
-         }, ff.formatSignatureCheckMode = function(ff) {
-           return Cf(ff, WZ, !0)
-         }, ff.formatTypeFacts = function(ff) {
-           return Cf(ff, xZ, !0)
-         };
-         let Vf, jf, Rf = !1;
+         Ex.push("")
+       }
+       return Ex
+     }
```

#### 179. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3615-L3631` → after: `L4897-L4973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4897-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4897-L4973) · [Before (L3615-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3615-L3631)

```diff
-         function Pf(ff) {
-           "__debugFlowFlags" in ff || Object.defineProperties(ff, {
-             __tsDebuggerDisplay: {
-               value() {
-                 const ff = 2 & this.flags ? "FlowStart" : 4 & this.flags ? "FlowBranchLabel" : 8 & this.flags ? "FlowLoopLabel" : 16 & this.flags ? "FlowAssignment" : 32 & this.flags ? "FlowTrueCondition" : 64 & this.flags ? "FlowFalseCondition" : 128 & this.flags ? "FlowSwitchCl … [truncated]
-                   tf = -2048 & this.flags;
-                 return `${ff}${tf?` (${Af(tf)})`:""}`
-               }
-             },
-             __debugFlowFlags: {
-               get() {
-                 return Cf(this.flags, Re, !0)
-               }
-             },
-             __debugToString: {
-               value() {
- ... (1 more removed lines; see GitHub link above)
+     function bx(xx, Ex, Hx) {
+       var Kx;
+       let rx = Hx ? Ax(Ex.actions) : [];
+       return (0, vx.e)("li", {
+         class: "cm-diagnostic cm-diagnostic-" + Ex.severity
+       }, (0, vx.e)("span", {
+         class: "cm-diagnosticText"
+       }, Ex.renderMessage ? Ex.renderMessage(xx) : Ex.message), null === (Kx = Ex.actions) || void 0 === Kx ? void 0 : Kx.map(((Hx, Kx) => {
+         let Bx = !1,
+           ox = Kx => {
+             if (Kx.preventDefault(), Bx) return;
+             Bx = !0;
+             let rx = fx(xx.state.field(Zx).diagnostics, Ex);
+             rx && Hx.apply(xx, rx.from, rx.to)
+           },
+           {
+ ... (61 more added lines; see GitHub link above)
```

#### 180. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3634-L3862` → after: `L4977-L4979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4977-L4979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4977-L4979) · [Before (L3634-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3634-L3862)

```diff
-           })
-         }
- 
-         function yf(ff) {
-           "__tsDebuggerDisplay" in ff || Object.defineProperties(ff, {
-             __tsDebuggerDisplay: {
-               value: ff => `NodeArray ${ff=String(ff).replace(/(?:,[\s\w]+:[^,]+)+\]$/,"]")}`
-             }
-           })
-         }
-         ff.attachFlowNodeDebugInfo = function(ff) {
-           return Rf && ("function" === typeof Object.setPrototypeOf ? (Vf || (Vf = Object.create(Object.prototype), Pf(Vf)), Object.setPrototypeOf(ff, Vf)) : Pf(ff)), ff
-         }, ff.attachNodeArrayDebugInfo = function(ff) {
-           Rf && ("function" === typeof Object.setPrototypeOf ? (jf || (jf = Object.create(Array.prototype), yf(jf)), Object.setPrototypeOf(ff, jf)) : yf(ff))
-         }, ff.enableDebugInfo = function() {
-           if (Rf) return;
- ... (213 more removed lines; see GitHub link above)
+           },
+           onclick: xx => {
+             for (let Ex = 0; Ex < this.items.length; Ex++) this.items[Ex].dom.contains(xx.target) && this.moveSelection(Ex)
```

#### 181. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3864-L3868` → after: `L4981-L5033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R4981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L4981-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L4981-L5033) · [Before (L3864-L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3864-L3868)

```diff
- 
-           function Xf(ff) {
-             const tf = [];
-             for (const If of ff.edges) If.target === ff && tf.push(If.source);
-             return tf
+         }), this.dom = (0, vx.e)("div", {
+           class: "cm-panel-lint"
+         }, this.list, (0, vx.e)("button", {
+           type: "button",
+           name: "close",
+           "aria-label": this.view.state.phrase("close"),
+           onclick: () => dx(this.view)
+         }, "\xd7")), this.update()
+       }
+       get selectedIndex() {
+         let xx = this.view.state.field(Zx).selected;
+         if (!xx) return -1;
+         for (let Ex = 0; Ex < this.items.length; Ex++)
+           if (this.items[Ex].diagnostic == xx.diagnostic) return Ex;
+         return -1
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 182. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3871-L3901` → after: `L5040-L5066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5040-L5066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5040-L5066) · [Before (L3871-L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3871-L3901)

```diff
-           function of(ff, tf) {
-             const If = bf(ff);
-             let ef = Ef[If];
-             if (ef && tf.has(ff)) return ef.circular = !0, ef = {
-               id: -1,
-               flowNode: ff,
-               edges: [],
-               text: "",
-               lane: -1,
-               endLane: -1,
-               level: -1,
-               circular: "circularity"
-             }, af.push(ef), ef;
-             if (tf.add(ff), !ef)
-               if (Ef[If] = ef = {
-                   id: If,
- ... (15 more removed lines; see GitHub link above)
+         function Ex() {
+           let Ex = xx;
+           xx = Ex.nextSibling, Ex.remove()
+         }
+         for (let Hx of this.items)
+           if (Hx.dom.parentNode == this.list) {
+             for (; xx != Hx.dom;) Ex();
+             xx = Hx.dom.nextSibling
+           } else this.list.insertBefore(Hx.dom, xx);
+         for (; xx;) Ex()
+       }
+       moveSelection(xx) {
+         if (this.selectedIndex < 0) return;
+         let Ex = fx(this.view.state.field(Zx).diagnostics, this.items[xx].diagnostic);
+         Ex && this.view.dispatch({
+           selection: {
+ ... (11 more added lines; see GitHub link above)
```

#### 183. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3903-L3910` → after: `L5068-L5070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5068-L5070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5068-L5070) · [Before (L3903-L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3903-L3910)

```diff
-           function Cf(ff, tf, If) {
-             const bf = of(tf, If),
-               ef = {
-                 source: ff,
-                 target: bf
-               };
-             df.push(ef), ff.edges.push(ef), bf.edges.push(ef)
-           }
+     function Dx(xx) {
+       return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(xx)}</svg>')`
+     }
```

#### 184. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3912-L3917` → after: `L5072-L5201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5072-L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5072-L5201) · [Before (L3912-L3917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3912-L3917)

```diff
-           function wf(ff) {
-             if (-1 !== ff.level) return ff.level;
-             let tf = 0;
-             for (const If of Xf(ff)) tf = Math.max(tf, wf(If) + 1);
-             return ff.level = tf
-           }
+     function Fx(xx) {
+       return Dx(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${xx}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
+     }
+     const Xx = Kx.h.baseTheme({
+       ".cm-diagnostic": {
+         padding: "3px 6px 3px 8px",
+         marginLeft: "-1px",
+         display: "block",
+         whiteSpace: "pre-wrap"
+       },
+       ".cm-diagnostic-error": {
+         borderLeft: "5px solid #d11"
+       },
+       ".cm-diagnostic-warning": {
+         borderLeft: "5px solid orange"
+       },
+ ... (114 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3919-L3921` → after: `L5203-L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5203-L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5203-L5205) · [Before (L3919-L3921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3919-L3921)

```diff
-           function Uf(ff) {
-             return Yu(eu(ff), ff, !1)
-           }
+     function qx(xx) {
+       return "error" == xx ? 4 : "warning" == xx ? 3 : "info" == xx ? 2 : 1
+     }
```

#### 186. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3923-L3947` → after: `L5207-L5273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5207-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5207-L5273) · [Before (L3923-L3947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3923-L3947)

```diff
-           function Jf(ff, tf) {
-             let If = function(ff) {
-               if (2 & ff) return "Start";
-               if (4 & ff) return "Branch";
-               if (8 & ff) return "Loop";
-               if (16 & ff) return "Assignment";
-               if (32 & ff) return "True";
-               if (64 & ff) return "False";
-               if (128 & ff) return "SwitchClause";
-               if (256 & ff) return "ArrayMutation";
-               if (512 & ff) return "Call";
-               if (1024 & ff) return "ReduceLabel";
-               if (1 & ff) return "Unreachable";
-               throw new Error
-             }(ff.flags);
-             if (tf && (If = `${If}#${bf(ff)}`), 128 & ff.flags) {
- ... (9 more removed lines; see GitHub link above)
+     function gx(xx) {
+       let Ex = "hint",
+         Hx = 1;
+       for (let Kx of xx) {
+         let xx = qx(Kx.severity);
+         xx > Hx && (Hx = xx, Ex = Kx.severity)
+       }
+       return Ex
+     }
+     Kx.k;
+     const Vx = [Zx, Kx.h.mK.compute([Zx], (xx => {
+       let {
+         selected: Ex,
+         panel: Hx
+       } = xx.field(Zx);
+       return Ex && Hx && Ex.from != Ex.to ? Kx.c.set([jx.range(Ex.from, Ex.to)]) : Kx.c.none
+ ... (51 more added lines; see GitHub link above)
```

#### 187. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3949-L3979` → after: `L5275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5275) · [Before (L3949-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3949-L3979)

```diff
-               If += ` (${tf.join(", ")})`
-             } else(function(ff) {
-               return !!(882 & ff.flags)
-             })(ff) && ff.node && (If += ` (${Uf(ff.node)})`);
-             return "circularity" === tf ? `Circular(${If})` : If
-           }
- 
-           function rf(ff) {
-             switch (ff) {
-               case 3:
-                 return "\u2502";
-               case 12:
-                 return "\u2500";
-               case 5:
-                 return "\u256f";
-               case 9:
- ... (15 more removed lines; see GitHub link above)
+               vx == Hx && rx < Ex.length && Ex.charCodeAt(rx) == xx && vx++
```

#### 188. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3981` → after: `L5277-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5277-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5277-L5334) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3981)

```diff
-             return " "
+         }
+       }
+       match(xx, Ex, Hx) {
+         let Kx = null;
+         for (let rx = 0; rx < this.matches.length; rx += 2) {
+           let Ex = this.matches[rx],
+             vx = !1;
+           this.query.charCodeAt(Ex) == xx && (Ex == this.query.length - 1 ? Kx = {
+             from: this.matches[rx + 1],
+             to: Hx
+           } : (this.matches[rx]++, vx = !0)), vx || (this.matches.splice(rx, 2), rx -= 2)
+         }
+         return this.query.charCodeAt(0) == xx && (1 == this.query.length ? Kx = {
+           from: Ex,
+           to: Hx
+         } : this.matches.push(1, Ex)), Kx && this.test && !this.test(Kx.from, Kx.to, this.buffer, this.bufferStart) && (Kx = null), Kx
+ ... (42 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3984-L3989` → after: `L5410-L5419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5410-L5419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5410-L5419) · [Before (L3984-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3984-L3989)

```diff
-           function Tf(ff, tf) {
-             if (ff.fill) ff.fill(tf);
-             else
-               for (let If = 0; If < ff.length; If++) ff[If] = tf;
-             return ff
-           }
+     function Sx(xx) {
+       let Ex = [Rx, ax];
+       return xx && Ex.push(Yx.of(xx)), Ex
+     }
+     const dx = Kx.c.mark({
+         class: "cm-selectionMatch"
+       }),
+       Gx = Kx.c.mark({
+         class: "cm-selectionMatch cm-selectionMatch-main"
+       });
```

#### 190. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3991-L3996` → after: `L5421-L5426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5421-L5426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5421-L5426) · [Before (L3991-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3991-L3996)

```diff
-           function Of(ff, tf) {
-             if (ff.repeat) return tf > 0 ? ff.repeat(tf) : "";
-             let If = "";
-             for (; If.length < tf;) If += ff;
-             return If
-           }
+     function ux(xx, Ex, Hx, Kx) {
+       return (0 == Hx || xx(Ex.sliceDoc(Hx - 1, Hx)) != rx.k.Word) && (Kx == Ex.doc.length || xx(Ex.sliceDoc(Kx, Kx + 1)) != rx.k.Word)
+     }
+     const ax = Kx.m.fromClass(class {
+         constructor(xx) {
+           this.mK = this.getDeco(xx)
```

#### 191. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L3998-L4106` → after: `L5428-L5429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5428-L5429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5428-L5429) · [Before (L3998-L4106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L3998-L4106)

```diff
-         ff.DebugTypeMapper = mf, ff.attachDebugPrototypeIfDebug = function(tf) {
-           return ff.isDebugging ? Object.setPrototypeOf(tf, mf.prototype) : tf
-         }, ff.printControlFlowGraph = function(ff) {
-           return console.log(hf(ff))
-         }, ff.formatControlFlowGraph = hf
-       })(Jb || (Jb = {}));
-       var Tb = /^(0|[1-9]\d*)(?:\.(0|[1-9]\d*)(?:\.(0|[1-9]\d*)(?:-([a-z0-9-.]+))?(?:\+([a-z0-9-.]+))?)?)?$/i,
-         Ob = /^(?:0|[1-9]\d*|[a-z-][a-z0-9-]*)(?:\.(?:0|[1-9]\d*|[a-z-][a-z0-9-]*))*$/i,
-         kb = /^(?:0|[1-9]\d*|[a-z-][a-z0-9-]*)$/i,
-         Kb = /^[a-z0-9-]+(?:\.[a-z0-9-]+)*$/i,
-         lb = /^[a-z0-9-]+$/i,
-         Bb = /^(?:0|[1-9]\d*)$/,
-         Qb = class ff {
-           constructor(ff) {
-             let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-               If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
- ... (93 more removed lines; see GitHub link above)
+         update(xx) {
+           (xx.selectionSet || xx.docChanged || xx.viewportChanged) && (this.mK = this.getDeco(xx.view))
```

#### 192. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4108-L4111` → after: `L5431-L5452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5431-L5452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5431-L5452) · [Before (L4108-L4111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4108-L4111)

```diff
-       }
-       var Sb = class ff {
-           constructor(ff) {
-             this._alternatives = ff ? Jb.checkDefined(mb(ff), "Invalid range spec.") : df
+         getDeco(xx) {
+           let Ex = xx.state.facet(Yx),
+             {
+               state: Hx
+             } = xx,
+             vx = Hx.selection;
+           if (vx.Ph.length > 1) return Kx.c.none;
+           let Bx, fx = vx.main,
+             cx = null;
+           if (fx.empty) {
+             if (!Ex.highlightWordAroundCursor) return Kx.c.none;
+             let xx = Hx.wordAt(fx.head);
+             if (!xx) return Kx.c.none;
+             cx = Hx.charCategorizer(fx.head), Bx = Hx.sliceDoc(xx.from, xx.to)
+           } else {
+             let xx = fx.to - fx.from;
+ ... (6 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4113-L4117` → after: `L5454-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5454-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5454-L5462) · [Before (L4113-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4113-L4117)

```diff
-           static tryParse(tf) {
-             const If = mb(tf);
-             if (If) {
-               const tf = new ff("");
-               return tf._alternatives = If, tf
+           let Tx = [];
+           for (let rx of xx.crx) {
+             let xx = new ox(Hx.doc, Bx, rx.from, rx.to);
+             for (; !xx.next().done;) {
+               let {
+                 from: rx,
+                 to: vx
+               } = xx.value;
+               if ((!cx || ux(cx, Hx, rx, vx)) && (fx.empty && rx <= fx.from && vx >= fx.to ? Tx.push(Gx.range(rx, vx)) : (rx >= fx.to || vx <= fx.from) && Tx.push(dx.range(rx, vx)), Tx.length > Ex.maxMatches)) return Kx.c.none
```

#### 194. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4120-L4131` → after: `L5465-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5465-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5465-L5472) · [Before (L4120-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4120-L4131)

```diff
-           test(ff) {
-             return "string" === typeof ff && (ff = new Yb(ff)),
-               function(ff, tf) {
-                 if (0 === tf.length) return !0;
-                 for (const If of tf)
-                   if (xb(ff, If)) return !0;
-                 return !1
-               }(ff, this._alternatives)
-           }
-           toString() {
-             return Sf(this._alternatives, Mb).join(" || ") || "*"
-           }
+           return Kx.c.set(Tx)
+         }
+       }, {
+         mK: xx => xx.mK
+       }),
+       Rx = Kx.h.baseTheme({
+         ".cm-selectionMatch": {
+           backgroundColor: "#99ff7780"
```

#### 195. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4133-L4153` → after: `L5474-L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5474-L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5474-L5475) · [Before (L4133-L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4133-L4153)

```diff
-         Vb = /\|\|/,
-         jb = /\s+/,
-         Rb = /^([x*0]|[1-9]\d*)(?:\.([x*0]|[1-9]\d*)(?:\.([x*0]|[1-9]\d*)(?:-([a-z0-9-.]+))?(?:\+([a-z0-9-.]+))?)?)?$/i,
-         Pb = /^\s*([a-z0-9-+.*]+)\s+-\s+([a-z0-9-+.*]+)\s*$/i,
-         yb = /^([~^<>=]|<=|>=)?\s*([a-z0-9-+.*]+)$/i;
- 
-       function mb(ff) {
-         const tf = [];
-         for (let If of ff.trim().split(Vb)) {
-           if (!If) continue;
-           const ff = [];
-           If = If.trim();
-           const bf = Pb.exec(If);
-           if (bf) {
-             if (!vb(bf[1], bf[2], ff)) return
-           } else
- ... (5 more removed lines; see GitHub link above)
+         ".cm-searchMatch .cm-selectionMatch": {
+           backgroundColor: "transparent"
```

#### 196. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4155` → after: `L5477-L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5477-L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5477-L5497) · [Before (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4155)

```diff
-         return tf
+       });
+     const tx = rx.s.define({
+       combine: xx => (0, rx.bb)(xx, {
+         top: !1,
+         caseSensitive: !1,
+         literal: !1,
+         regexp: !1,
+         wholeWord: !1,
+         createPanel: xx => new xE(xx),
+         scrollToMatch: xx => Kx.h.scrollIntoView(xx)
+       })
+     });
+     class Ax {
+       constructor(xx) {
+         this.search = xx.search, this.caseSensitive = !!xx.caseSensitive, this.literal = !!xx.literal, this.regexp = !!xx.regexp, this.replace = xx.replace || "", this.valid = !!this.search && (!this.regexp || function(xx) {
+           try {
+ ... (5 more added lines; see GitHub link above)
```

#### 197. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4157-L4167` → after: `L5499-L5500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5499-L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5499-L5500) · [Before (L4157-L4167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4157-L4167)

```diff
- 
-       function hb(ff) {
-         const tf = Rb.exec(ff);
-         if (!tf) return;
-         const [, If, bf = "*", ef = "*", Lf, nf] = tf;
-         return {
-           version: new Yb(Gb(If) ? 0 : parseInt(If, 10), Gb(If) || Gb(bf) ? 0 : parseInt(bf, 10), Gb(If) || Gb(bf) || Gb(ef) ? 0 : parseInt(ef, 10), Lf, nf),
-           major: If,
-           minor: bf,
-           patch: ef
-         }
+       unquote(xx) {
+         return this.literal ? xx : xx.replace(/\\([nrt\\])/g, ((xx, Ex) => "n" == Ex ? "\n" : "r" == Ex ? "\r" : "t" == Ex ? "\t" : "\\"))
```

#### 198. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4169-L4174` → after: `L5502-L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5502-L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5502-L5503) · [Before (L4169-L4174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4169-L4174)

```diff
- 
-       function vb(ff, tf, If) {
-         const bf = hb(ff);
-         if (!bf) return !1;
-         const ef = hb(tf);
-         return !!ef && (Gb(bf.major) || If.push(Zb(">=", bf.version)), Gb(ef.major) || If.push(Gb(ef.minor) ? Zb("<", ef.version.increment("major")) : Gb(ef.patch) ? Zb("<", ef.version.increment("minor")) : Zb("<=", ef.version)), !0)
+       eq(xx) {
+         return this.search == xx.search && this.replace == xx.replace && this.caseSensitive == xx.caseSensitive && this.regexp == xx.regexp && this.wholeWord == xx.wholeWord && this.test == xx.test
```

#### 199. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4176-L4219` → after: `L5505-L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5505-L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5505-L5506) · [Before (L4176-L4219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4176-L4219)

```diff
- 
-       function Nb(ff, tf, If) {
-         const bf = hb(tf);
-         if (!bf) return !1;
-         const {
-           version: ef,
-           major: Lf,
-           minor: nf,
-           patch: Ef
-         } = bf;
-         if (Gb(Lf)) "<" !== ff && ">" !== ff || If.push(Zb("<", Yb.zero));
-         else switch (ff) {
-           case "~":
-             If.push(Zb(">=", ef)), If.push(Zb("<", ef.increment(Gb(nf) ? "major" : "minor")));
-             break;
-           case "^":
- ... (28 more removed lines; see GitHub link above)
+       create() {
+         return this.regexp ? new Xx(this) : new nx(this)
```

#### 200. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4221-L4223` → after: `L5508-L5519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5508-L5519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5508-L5519) · [Before (L4221-L4223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4221-L4223)

```diff
- 
-       function Gb(ff) {
-         return "*" === ff || "x" === ff || "X" === ff
+       getCursor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           Hx = arguments.length > 2 ? arguments[2] : void 0,
+           Kx = xx.doc ? xx : rx.p.create({
+             doc: xx
+           });
+         return null == Hx && (Hx = Kx.doc.length), this.regexp ? wx(this, Kx, Ex, Hx) : Qx(this, Kx, Ex, Hx)
+       }
+     }
+     class bx {
+       constructor(xx) {
+         this.spec = xx
```

#### 201. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4226-L4229` → after: `L5523-L5554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5523-L5554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5523-L5554) · [Before (L4226-L4229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4226-L4229)

```diff
-       function Zb(ff, tf) {
-         return {
-           operator: ff,
-           operand: tf
+     function Qx(xx, Ex, Hx, Kx) {
+       let vx;
+       var Bx, fx;
+       return xx.wholeWord && (Bx = Ex.doc, fx = Ex.charCategorizer(Ex.selection.main.head), vx = (xx, Ex, Hx, Kx) => ((Kx > xx || Kx + Hx.length < Ex) && (Kx = Math.max(0, xx - 2), Hx = Bx.sliceString(Kx, Math.min(Bx.length, Ex + 2))), (fx(Dx(Hx, xx - Kx)) != rx.k.Word || fx(Fx(H … [truncated]
+         return (Kx, rx, vx, Bx) => {
+           if (Hx && !Hx(Kx, rx, vx, Bx)) return !1;
+           let ox = Kx >= Bx && rx <= Bx + vx.length ? vx.slice(Kx - Bx, rx - Bx) : Ex.doc.sliceString(Kx, rx);
+           return xx(ox, Ex, Kx, rx)
+         }
+       }(xx.test, Ex, vx)), new ox(Ex.doc, xx.unquoted, Hx, Kx, xx.caseSensitive ? void 0 : xx => xx.toLowerCase(), vx)
+     }
+     class nx extends bx {
+       constructor(xx) {
+         super(xx)
+       }
+       nextMatch(xx, Ex, Hx) {
+ ... (16 more added lines; see GitHub link above)
```

#### 202. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4232-L4236` → after: `L5557-L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5557-L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5557-L5559) · [Before (L4232-L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4232-L4236)

```diff
- 
-       function xb(ff, tf) {
-         for (const If of tf)
-           if (!ib(ff, If.operator, If.operand)) return !1;
-         return !0
+       prevMatch(xx, Ex, Hx) {
+         let Kx = this.prevMatchInRange(xx, 0, Ex);
+         return Kx || (Kx = this.prevMatchInRange(xx, Math.max(0, Hx - this.spec.unquoted.length), xx.doc.length)), !Kx || Kx.from == Ex && Kx.to == Hx ? null : Kx
```

#### 203. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4238-L4254` → after: `L5561-L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5561-L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5561-L5562) · [Before (L4238-L4254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4238-L4254)

```diff
- 
-       function ib(ff, tf, If) {
-         const bf = ff.compareTo(If);
-         switch (tf) {
-           case "<":
-             return bf < 0;
-           case "<=":
-             return bf <= 0;
-           case ">":
-             return bf > 0;
-           case ">=":
-             return bf >= 0;
-           case "=":
-             return 0 === bf;
-           default:
-             return Jb.assertNever(tf)
- ... (1 more removed lines; see GitHub link above)
+       getReplacement(xx) {
+         return this.spec.unquote(this.spec.replace)
```

#### 204. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4256-L4258` → after: `L5564-L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5564-L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5564-L5571) · [Before (L4256-L4258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4256-L4258)

```diff
- 
-       function Mb(ff) {
-         return Sf(ff, Wb).join(" ")
+       matchAll(xx, Ex) {
+         let Hx = Qx(this.spec, xx, 0, xx.doc.length),
+           Kx = [];
+         for (; !Hx.next().done;) {
+           if (Kx.length >= Ex) return null;
+           Kx.push(Hx.value)
+         }
+         return Kx
```

#### 205. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4260-L4293` → after: `L5573-L5632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5573-L5632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5573-L5632) · [Before (L4260-L4293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4260-L4293)

```diff
- 
-       function Wb(ff) {
-         return `${ff.operator}${ff.operand}`
-       }
-       var qb = function() {
-           const ff = function() {
-             if (Ub()) try {
-               const {
-                 performance: ff
-               } = If(53360);
-               if (ff) return {
-                 shouldWriteNativeEvents: !1,
-                 performance: ff
-               }
-             } catch {}
-             if ("object" === typeof performance) return {
- ... (18 more removed lines; see GitHub link above)
+       highlight(xx, Ex, Hx, Kx) {
+         let rx = Qx(this.spec, xx, Math.max(0, Ex - this.spec.unquoted.length), Math.min(Hx + this.spec.unquoted.length, xx.doc.length));
+         for (; !rx.next().done;) Kx(rx.value.from, rx.value.to)
+       }
+     }
+ 
+     function wx(xx, Ex, Hx, Kx) {
+       let vx;
+       var Bx;
+       return xx.wholeWord && (Bx = Ex.charCategorizer(Ex.selection.main.head), vx = (xx, Ex, Hx) => !Hx[0].length || (Bx(Dx(Hx.input, Hx.index)) != rx.k.Word || Bx(Fx(Hx.input, Hx.index)) != rx.k.Word) && (Bx(Fx(Hx.input, Hx.index + Hx[0].length)) != rx.k.Word || Bx(Dx(Hx.input,  … [truncated]
+         return (Kx, rx, vx) => (!Hx || Hx(Kx, rx, vx)) && xx(vx[0], Ex, Kx, rx)
+       }(xx.test, Ex, vx)), new Tx(Ex.doc, xx.search, {
+         ignoreCase: !xx.caseSensitive,
+         test: vx
+       }, Hx, Kx)
+     }
+ ... (44 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4296-L4297` → after: `L5635-L5693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5635-L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5635-L5693) · [Before (L4296-L4297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4296-L4297)

```diff
-       var Fb, Hb, fe = gb ? () => gb.now() : Date.now,
-         te = {};
+       highlight(xx, Ex, Hx, Kx) {
+         let rx = wx(this.spec, xx, Math.max(0, Ex - 250), Math.min(Hx + 250, xx.doc.length));
+         for (; !rx.next().done;) Kx(rx.value.from, rx.value.to)
+       }
+     }
+     const qx = rx.L.define(),
+       gx = rx.L.define(),
+       Vx = rx.P.define({
+         create: xx => new Ix(Wx(xx).create(), null),
+         update(xx, Ex) {
+           for (let Hx of Ex.effects) Hx.is(qx) ? xx = new Ix(Hx.value.create(), xx.panel) : Hx.is(gx) && (xx = new Ix(xx.query, Hx.value ? Ox : null));
+           return xx
+         },
+         provide: xx => Kx.ab.from(xx, (xx => xx.panel))
+       });
+     class Ix {
+ ... (43 more added lines; see GitHub link above)
```

#### 207. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4299-L4300` → after: `L5695-L5698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5695-L5698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5695-L5698) · [Before (L4299-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4299-L4300)

```diff
-       function Ie(ff, tf, If, bf) {
-         return ff ? be(tf, If, bf) : ne
+     function kx(xx) {
+       return Ex => {
+         let Hx = Ex.state.field(Vx, !1);
+         return Hx && Hx.query.spec.valid ? xx(Ex, Hx) : Nx(Ex)
```

#### 208. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4302-L4310` → after: `L5700-L5783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5700-L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5700-L5783) · [Before (L4302-L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4302-L4310)

```diff
- 
-       function be(ff, tf, If) {
-         let bf = 0;
-         return {
-           enter: function() {
-             1 === ++bf && De(tf)
-           },
-           exit: function() {
-             0 === --bf ? (De(If), ze(ff, tf, If)) : bf < 0 && Jb.fail("enter/exit count does not match.")
+     }
+     const Mx = kx(((xx, Ex) => {
+         let {
+           query: Hx
+         } = Ex, {
+           to: Kx
+         } = xx.state.selection.main, vx = Hx.nextMatch(xx.state, Kx, Kx);
+         if (!vx) return !1;
+         let Bx = rx.o.single(vx.from, vx.to),
+           ox = xx.state.facet(tx);
+         return xx.dispatch({
+           selection: Bx,
+           effects: [rE(xx, vx), ox.scrollToMatch(Bx.main, xx)],
+           userEvent: "select.search"
+         }), zx(xx), !0
+       })),
+ ... (68 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4313-L4332` → after: `L5928-L5974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5928-L5974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5928-L5974) · [Before (L4313-L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4313-L4332)

```diff
-       }
-       ef(te, {
-         clearMarks: () => Ue,
-         clearMeasures: () => we,
-         createTimer: () => be,
-         createTimerIf: () => Ie,
-         disable: () => Te,
-         enable: () => re,
-         forEachMark: () => Ce,
-         forEachMeasure: () => oe,
-         getCount: () => ue,
-         getDuration: () => Xe,
-         isEnabled: () => Je,
-         mark: () => De,
-         measure: () => ze,
-         nullTimer: () => ne
- ... (4 more removed lines; see GitHub link above)
+       }, {
+         key: "Mod-d",
+         run: xx => {
+           let {
+             state: Ex,
+             dispatch: Hx
+           } = xx, {
+             Ph: vx
+           } = Ex.selection;
+           if (vx.some((xx => xx.from === xx.to))) return (xx => {
+             let {
+               state: Ex,
+               dispatch: Hx
+             } = xx, {
+               selection: Kx
+             } = Ex, vx = rx.o.create(Kx.Ph.map((xx => Ex.wordAt(xx.head) || rx.o.cursor(xx.head))), Kx.mainIndex);
+ ... (31 more added lines; see GitHub link above)
```

#### 210. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4334-L4338` → after: `L5976-L5981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5976-L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5976-L5981) · [Before (L4334-L4338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4334-L4338)

```diff
-         Ee = !1,
-         ae = fe(),
-         de = new Map,
-         ce = new Map,
-         se = new Map;
+         preventDefault: !0
+       }];
+     class xE {
+       constructor(xx) {
+         this.view = xx;
+         let Ex = this.query = xx.state.field(Vx).query.spec;
```

#### 211. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4340-L4343` → after: `L5983-L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R5983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L5983-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L5983-L5989) · [Before (L4340-L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4340-L4343)

```diff
-       function De(ff) {
-         if (Ee) {
-           const tf = ce.get(ff) ?? 0;
-           ce.set(ff, tf + 1), de.set(ff, fe()), null == Hb || Hb.mark(ff), "function" === typeof onProfilerEvent && onProfilerEvent(ff)
+         function Hx(xx, Ex, Hx) {
+           return (0, vx.e)("button", {
+             class: "cm-button",
+             name: xx,
+             onclick: Ex,
+             type: "button"
+           }, Hx)
```

#### 212. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4347-L4352` → after: `L6071-L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6071-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6071-L6252) · [Before (L4347-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4347-L4352)

```diff
-       function ze(ff, tf, If) {
-         if (Ee) {
-           const bf = (void 0 !== If ? de.get(If) : void 0) ?? fe(),
-             ef = (void 0 !== tf ? de.get(tf) : void 0) ?? ae,
-             Lf = se.get(ff) || 0;
-           se.set(ff, Lf + (bf - ef)), null == Hb || Hb.measure(ff, tf, If)
+     function EE(xx, Ex) {
+       return xx.state.phrase(Ex)
+     }
+     const HE = 30,
+       KE = /[\s\.,:;?!]/;
+ 
+     function rE(xx, Ex) {
+       let {
+         from: Hx,
+         to: rx
+       } = Ex, vx = xx.state.doc.lineAt(Hx), Bx = xx.state.doc.lineAt(rx).to, ox = Math.max(vx.from, Hx - HE), fx = Math.min(Bx, rx + HE), cx = xx.state.sliceDoc(ox, fx);
+       if (ox != vx.from)
+         for (let Kx = 0; Kx < HE; Kx++)
+           if (!KE.test(cx[Kx + 1]) && KE.test(cx[Kx])) {
+             cx = cx.slice(Kx);
+             break
+ ... (166 more added lines; see GitHub link above)
```

#### 213. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4355-L4357` → after: `L6321-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6321-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6321-L6322) · [Before (L4355-L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4355-L4357)

```diff
- 
-       function ue(ff) {
-         return ce.get(ff) || 0
+       updateDOM(xx, Ex, Hx) {
+         return !1
```

#### 214. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4359-L4361` → after: `L6324-L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6324-L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6324-L6337) · [Before (L4359-L4361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4359-L4361)

```diff
- 
-       function Xe(ff) {
-         return se.get(ff) || 0
+       compare(xx) {
+         return this == xx || this.constructor == xx.constructor && this.eq(xx)
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       get lineBreaks() {
+         return 0
+       }
+       ignoreEvent(xx) {
+         return !0
+       }
+       coordsAt(xx, Ex, Hx) {
+         return null
```

#### 215. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4364-L4365` → after: `L6447-L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6447-L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6447-L6455) · [Before (L4364-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4364-L4365)

```diff
-       function oe(ff) {
-         se.forEach(((tf, If) => ff(If, tf)))
+     function Ix(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+         {
+           inclusiveStart: Hx,
+           inclusiveEnd: Kx
+         } = xx;
+       return null == Hx && (Hx = xx.inclusive), null == Kx && (Kx = xx.inclusive), {
+         start: null !== Hx && void 0 !== Hx ? Hx : Ex,
+         end: null !== Kx && void 0 !== Kx ? Kx : Ex
```

#### 216. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4368-L4369` → after: `L6459-L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6459-L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6459-L6473) · [Before (L4368-L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4368-L4369)

```diff
-       function Ce(ff) {
-         de.forEach(((tf, If) => ff(If)))
+     function lx(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+         rx = Hx.length - 1;
+       rx >= 0 && Hx[rx] + Kx >= xx ? Hx[rx] = Math.max(Hx[rx], Ex) : Hx.push(xx, Ex)
+     }
+     Vx.prototype.point = !0;
+     class yx extends Kx.H {
+       constructor(xx, Ex) {
+         super(), this.tagName = xx, this.attributes = Ex
+       }
+       eq(xx) {
+         return xx == this || xx instanceof yx && this.tagName == xx.tagName && Qx(this.attributes, xx.attributes)
+       }
+       static create(xx) {
+         return new yx(xx.tagName, xx.attributes || bx)
```

#### 217. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4372-L4373` → after: `L6481-L6601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6481-L6601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6481-L6601) · [Before (L4372-L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4372-L4373)

```diff
-       function we(ff) {
-         void 0 !== ff ? se.delete(ff) : se.clear(), null == Hb || Hb.clearMeasures(ff)
+     function Ux(xx) {
+       let Ex;
+       return Ex = 11 == xx.nodeType ? xx.getSelection ? xx : xx.ownerDocument : xx, Ex.getSelection()
+     }
+ 
+     function kx(xx, Ex) {
+       return !!Ex && (xx == Ex || xx.contains(1 != Ex.nodeType ? Ex.parentNode : Ex))
+     }
+ 
+     function Mx(xx, Ex) {
+       if (!Ex.anchorNode) return !1;
+       try {
+         return kx(xx, Ex.anchorNode)
+       } catch (Hx) {
+         return !1
+       }
+ ... (105 more added lines; see GitHub link above)
```

#### 218. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4376-L4377` → after: `L6606-L6670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6606-L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6606-L6670) · [Before (L4376-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4376-L4377)

```diff
-       function Ue(ff) {
-         void 0 !== ff ? (ce.delete(ff), de.delete(ff)) : (ce.clear(), de.clear()), null == Hb || Hb.clearMarks(ff)
+     function HE(xx) {
+       if (xx.setActive) return xx.setActive();
+       if (EE) return xx.focus(EE);
+       let Ex = [];
+       for (let Hx = xx; Hx && (Ex.push(Hx, Hx.scrollTop, Hx.scrollLeft), Hx != Hx.ownerDocument); Hx = Hx.parentNode);
+       if (xx.focus(null == EE ? {
+           get preventScroll() {
+             return EE = {
+               preventScroll: !0
+             }, !0
+           }
+         } : void 0), !EE) {
+         EE = !1;
+         for (let xx = 0; xx < Ex.length;) {
+           let Hx = Ex[xx++],
+             Kx = Ex[xx++],
+ ... (49 more added lines; see GitHub link above)
```

#### 219. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4380` → after: `L6674-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6674-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6674-L6749) · [Before (L4380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4380)

```diff
-       function Je() {
+     function oE(xx, Ex) {
+       for (let Hx = xx, Kx = Ex;;) {
+         if (3 == Hx.nodeType && Kx < Hx.nodeValue.length) return {
+           node: Hx,
+           offset: Kx
+         };
+         if (1 == Hx.nodeType && Kx < Hx.childNodes.length) {
+           if ("false" == Hx.contentEditable) return null;
+           Hx = Hx.childNodes[Kx], Kx = 0
+         } else {
+           if (!Hx.parentNode || Lx(Hx)) return null;
+           Kx = mx(Hx) + 1, Hx = Hx.parentNode
+         }
+       }
+     }
+     tx.safari && tx.safari_version >= 26 && (EE = !1);
+ ... (60 more added lines; see GitHub link above)
```

#### 220. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4384-L4387` → after: `L6754-L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6754-L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6754-L6759) · [Before (L4384-L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4384-L4387)

```diff
-       function re() {
-         let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kn;
-         var tf;
-         return Ee || (Ee = !0, Fb || (Fb = pb()), (null == Fb ? void 0 : Fb.performance) && (ae = Fb.performance.timeOrigin, (Fb.shouldWriteNativeEvents || (null == (tf = null == ff ? void 0 : ff.cpuProfilingEnabled) ? void 0 : tf.call(ff)) || (null == ff ? void 0 : ff.debugMode) … [truncated]
+     function uE(xx, Ex) {
+       if (xx.length != Ex.length) return !1;
+       for (let Hx = 0; Hx < xx.length; Hx++) {
+         let Kx = xx[Hx],
+           rx = Ex[Hx];
+         if (Kx.from != rx.from || Kx.to != rx.to || Kx.direction != rx.direction || !uE(Kx.inner, rx.inner)) return !1
```

#### 221. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4390-L4404` → after: `L6765-L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6765-L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6765-L6773) · [Before (L4390-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4390-L4404)

```diff
-       function Te() {
-         Ee && (de.clear(), ce.clear(), se.clear(), Hb = void 0, Ee = !1)
-       }(ff => {
-         let tf, bf, ef = 0,
-           Lf = 0;
-         const nf = [];
-         let Ef;
-         const af = [];
-         let df;
-         var sf;
-         ff.startTracing = function(df, sf, Df) {
-           if (Jb.assert(!ee, "Tracing already started"), void 0 === tf) try {
-             tf = If(53369)
-           } catch (Cf) {
-             throw new Error(`tracing requires having fs\n(original error: ${Cf.message||Cf})`)
+     function RE(xx, Ex, Hx, Kx, rx, vx, Bx) {
+       let ox = Kx % 2 ? 2 : 1;
+       if (Kx % 2 == rx % 2)
+         for (let fx = Ex, cx = 0; fx < Hx;) {
+           let Ex = !0,
+             Tx = !1;
+           if (cx == vx.length || fx < vx[cx].from) {
+             let xx = aE[fx];
+             xx != ox && (Ex = !1, Tx = 16 == xx)
```

#### 222. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4406-L4492` → after: `L6775-L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6775-L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6775-L6789) · [Before (L4406-L4492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4406-L4492)

```diff
-           bf = df, nf.length = 0, void 0 === Ef && (Ef = bE(sf, "legend.json")), tf.existsSync(sf) || tf.mkdirSync(sf, {
-             recursive: !0
-           });
-           const zf = "build" === bf ? `.${process.pid}-${++ef}` : "server" === bf ? `.${process.pid}` : "",
-             uf = bE(sf, `trace${zf}.json`),
-             Xf = bE(sf, `types${zf}.json`);
-           af.push({
-             configFilePath: Df,
-             tracePath: uf,
-             typesPath: Xf
-           }), Lf = tf.openSync(uf, "w"), ee = ff;
-           const of = {
-             cat: "__metadata",
-             ph: "M",
-             ts: 1e3 * fe(),
-             pid: 1,
- ... (71 more removed lines; see GitHub link above)
+           let px = Ex || 1 != ox ? null : [],
+             hx = Ex ? Kx : Kx + 1,
+             Px = fx;
+           xx: for (;;)
+             if (cx < vx.length && Px == vx[cx].from) {
+               if (Tx) break xx;
+               let Zx = vx[cx];
+               if (!Ex)
+                 for (let xx = Zx.to, Ex = cx + 1;;) {
+                   if (xx == Hx) break xx;
+                   if (!(Ex < vx.length && vx[Ex].from == xx)) {
+                     if (aE[xx] == ox) break xx;
+                     break
+                   }
+                   xx = vx[Ex++].to
```

#### 223. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4495-L4501` → after: `L6795-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6795-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6795-L6826) · [Before (L4495-L4501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4495-L4501)

```diff
-               let Pf = {};
-               if (1024 & Qf) {
-                 const ff = kf;
-                 Pf = {
-                   reverseMappedSourceType: null == (Xf = ff.source) ? void 0 : Xf.id,
-                   reverseMappedMappedType: null == (Cf = ff.mappedType) ? void 0 : Cf.id,
-                   reverseMappedConstraintType: null == (wf = ff.constraintType) ? void 0 : wf.id
+               Px = Zx.to
+             } else {
+               if (Px == Hx || (Ex ? aE[Px] != ox : aE[Px] == ox)) break;
+               Px++
+             } px ? RE(xx, fx, Px, Kx + 1, rx, px, Bx) : fx < Px && Bx.push(new GE(fx, Px, hx)), fx = Px
+         } else
+           for (let fx = Hx, cx = vx.length; fx > Ex;) {
+             let Hx = !0,
+               Tx = !1;
+             if (!cx || fx > vx[cx - 1].to) {
+               let xx = aE[fx - 1];
+               xx != ox && (Hx = !1, Tx = 16 == xx)
+             }
+             let px = Hx || 1 != ox ? null : [],
+               hx = Hx ? Kx : Kx + 1,
+               Px = fx;
+ ... (16 more added lines; see GitHub link above)
```

#### 224. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4504-L4510` → after: `L6880-L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6880-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6880-L6889) · [Before (L4504-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4504-L4510)

```diff
-               let yf, mf = {};
-               if (256 & Qf) {
-                 const ff = kf;
-                 mf = {
-                   evolvingArrayElementType: ff.elementType.id,
-                   evolvingArrayFinalType: null == (Uf = ff.finalArrayType) ? void 0 : Uf.id
-                 }
+           else if (2 == (Kx = aE[Bx]) || 1 == Kx) {
+             let xx = Kx == rx;
+             fx = xx ? 0 : 1;
+             for (let Ex = ox - 3; Ex >= 0; Ex -= 3) {
+               let Hx = YE[Ex + 2];
+               if (2 & Hx) break;
+               if (xx) YE[Ex + 2] |= 2;
+               else {
+                 if (4 & Hx) break;
+                 YE[Ex + 2] |= 4
```

#### 225. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4597-L4795` → after: `L6894-L7013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R6894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L6894-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L6894-L7013) · [Before (L4597-L4795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4597-L4795)

```diff
-         ff.dumpLegend = function() {
-           Ef && tf.writeFileSync(Ef, JSON.stringify(af))
-         }
-       })(Le || (Le = {}));
-       var Oe = Le.startTracing,
-         ke = Le.dumpLegend,
-         Ke = (ff => (ff[ff.Unknown = 0] = "Unknown", ff[ff.EndOfFileToken = 1] = "EndOfFileToken", ff[ff.SingleLineCommentTrivia = 2] = "SingleLineCommentTrivia", ff[ff.MultiLineCommentTrivia = 3] = "MultiLineCommentTrivia", ff[ff.NewLineTrivia = 4] = "NewLineTrivia", ff[ff.White … [truncated]
-         le = (ff => (ff[ff.None = 0] = "None", ff[ff.Let = 1] = "Let", ff[ff.Const = 2] = "Const", ff[ff.Using = 4] = "Using", ff[ff.AwaitUsing = 6] = "AwaitUsing", ff[ff.NestedNamespace = 8] = "NestedNamespace", ff[ff.Synthesized = 16] = "Synthesized", ff[ff.Namespace = 32] = "N … [truncated]
-         Be = (ff => (ff[ff.None = 0] = "None", ff[ff.Public = 1] = "Public", ff[ff.Private = 2] = "Private", ff[ff.Protected = 4] = "Protected", ff[ff.Readonly = 8] = "Readonly", ff[ff.Override = 16] = "Override", ff[ff.Export = 32] = "Export", ff[ff.Abstract = 64] = "Abstract",  … [truncated]
-         Qe = (ff => (ff[ff.None = 0] = "None", ff[ff.IntrinsicNamedElement = 1] = "IntrinsicNamedElement", ff[ff.IntrinsicIndexedElement = 2] = "IntrinsicIndexedElement", ff[ff.IntrinsicElement = 3] = "IntrinsicElement", ff))(Qe || {}),
-         Ye = (ff => (ff[ff.None = 0] = "None", ff[ff.Succeeded = 1] = "Succeeded", ff[ff.Failed = 2] = "Failed", ff[ff.ReportsUnmeasurable = 8] = "ReportsUnmeasurable", ff[ff.ReportsUnreliable = 16] = "ReportsUnreliable", ff[ff.ReportsMask = 24] = "ReportsMask", ff[ff.ComplexityO … [truncated]
-         Ae = (ff => (ff[ff.None = 0] = "None", ff[ff.Always = 1] = "Always", ff[ff.Never = 2] = "Never", ff[ff.Sometimes = 3] = "Sometimes", ff))(Ae || {}),
-         Se = (ff => (ff[ff.None = 0] = "None", ff[ff.Auto = 1] = "Auto", ff[ff.Loop = 2] = "Loop", ff[ff.Unique = 3] = "Unique", ff[ff.Node = 4] = "Node", ff[ff.KindMask = 7] = "KindMask", ff[ff.ReservedInNestedScopes = 8] = "ReservedInNestedScopes", ff[ff.Optimistic = 16] = "Opt … [truncated]
-         Ve = (ff => (ff[ff.None = 0] = "None", ff[ff.HasIndices = 1] = "HasIndices", ff[ff.Global = 2] = "Global", ff[ff.IgnoreCase = 4] = "IgnoreCase", ff[ff.Multiline = 8] = "Multiline", ff[ff.DotAll = 16] = "DotAll", ff[ff.Unicode = 32] = "Unicode", ff[ff.UnicodeSets = 64] = " … [truncated]
-         je = (ff => (ff[ff.None = 0] = "None", ff[ff.PrecedingLineBreak = 1] = "PrecedingLineBreak", ff[ff.PrecedingJSDocComment = 2] = "PrecedingJSDocComment", ff[ff.Unterminated = 4] = "Unterminated", ff[ff.ExtendedUnicodeEscape = 8] = "ExtendedUnicodeEscape", ff[ff.Scientific  … [truncated]
-         Re = (ff => (ff[ff.Unreachable = 1] = "Unreachable", ff[ff.Start = 2] = "Start", ff[ff.BranchLabel = 4] = "BranchLabel", ff[ff.LoopLabel = 8] = "LoopLabel", ff[ff.Assignment = 16] = "Assignment", ff[ff.TrueCondition = 32] = "TrueCondition", ff[ff.FalseCondition = 64] = "F … [truncated]
- ... (183 more removed lines; see GitHub link above)
+       }(xx, rx, vx, Kx, ox),
+       function(xx, Ex, Hx, Kx) {
+         for (let rx = 0, vx = Kx; rx <= Hx.length; rx++) {
+           let Bx = rx ? Hx[rx - 1].to : xx,
+             ox = rx < Hx.length ? Hx[rx].from : Ex;
+           for (let fx = Bx; fx < ox;) {
+             let Bx = aE[fx];
+             if (256 == Bx) {
+               let Bx = fx + 1;
+               for (;;)
+                 if (Bx == ox) {
+                   if (rx == Hx.length) break;
+                   Bx = Hx[rx++].to, ox = rx < Hx.length ? Hx[rx].from : Ex
+                 } else {
+                   if (256 != aE[Bx]) break;
+                   Bx++
+ ... (104 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4797-L4799` → after: `L7015-L7019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7015-L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7015-L7019) · [Before (L4797-L4799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4797-L4799)

```diff
- 
-       function HL() {
-         Error.stackTraceLimit < 100 && (Error.stackTraceLimit = 100)
+       of(xx) {
+         return this.baseExtensions.concat(iE.of({
+           plugin: this,
+           arg: xx
+         }))
```

#### 227. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4801-L4806` → after: `L7021-L7034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7021-L7034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7021-L7034) · [Before (L4801-L4806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4801-L4806)

```diff
-       var fn = (ff => (ff[ff.Created = 0] = "Created", ff[ff.Changed = 1] = "Changed", ff[ff.Deleted = 2] = "Deleted", ff))(fn || {}),
-         tn = (ff => (ff[ff.High = 2e3] = "High", ff[ff.Medium = 500] = "Medium", ff[ff.Low = 250] = "Low", ff))(tn || {}),
-         In = new Date(0);
- 
-       function bn(ff, tf) {
-         return ff.getModifiedTime(tf) || In
+       static define(xx, Ex) {
+         const {
+           eventHandlers: Hx,
+           eventObservers: Kx,
+           provide: rx,
+           mK: vx
+         } = Ex || {};
+         return new zE(WE++, xx, Hx, Kx, (xx => {
+           let Ex = [];
+           return vx && Ex.push(xH.of((Ex => {
+             let Hx = Ex.plugin(xx);
+             return Hx ? vx(Hx) : Xx.none
+           }))), rx && Ex.push(rx(xx)), Ex
+         }))
```

#### 228. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4808-L4814` → after: `L7036-L7037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7036-L7037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7036-L7037) · [Before (L4808-L4814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4808-L4814)

```diff
- 
-       function en(ff) {
-         return {
-           250: ff.Low,
-           500: ff.Medium,
-           2e3: ff.High
-         }
+       static fromClass(xx, Ex) {
+         return zE.define(((Ex, Hx) => new xx(Ex, Hx)), Ex)
```

#### 229. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4816-L4831` → after: `L7039-L7058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7039-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7039-L7058) · [Before (L4816-L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4816-L4831)

```diff
-       var Ln = {
-           Low: 32,
-           Medium: 64,
-           High: 256
-         },
-         nn = en(Ln),
-         En = en(Ln);
- 
-       function an(ff, tf, If, bf, ef) {
-         let Lf = If;
-         for (let Ef = tf.length; bf && Ef; nf(), Ef--) {
-           const nf = tf[If];
-           if (!nf) continue;
-           if (nf.isClosed) {
-             tf[If] = void 0;
-             continue
+     }
+     class NE {
+       constructor(xx) {
+         this.spec = xx, this.mustUpdate = null, this.value = null
+       }
+       get plugin() {
+         return this.spec && this.spec.plugin
+       }
+       update(xx) {
+         if (this.value) {
+           if (this.mustUpdate) {
+             let xx = this.mustUpdate;
+             if (this.mustUpdate = null, this.value.update) try {
+               this.value.update(xx)
+             } catch (Ex) {
+               if (LE(xx.state, Ex, "CodeMirror plugin crashed"), this.value.destroy) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 230. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4833-L4835` → after: `L7060-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7060-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7060-L7063) · [Before (L4833-L4835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4833-L4835)

```diff
-           bf--;
-           const Ef = Dn(nf, bn(ff, nf.fileName));
-           nf.isClosed ? tf[If] = void 0 : (null == ef || ef(nf, If, Ef), tf[If] && (Lf < If && (tf[Lf] = nf, tf[If] = void 0), Lf++))
+         } else if (this.spec) try {
+           this.value = this.spec.plugin.create(xx, this.spec.arg)
+         } catch (Ex) {
+           LE(xx.state, Ex, "CodeMirror plugin crashed"), this.deactivate()
```

#### 231. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4837-L4840` → after: `L7065-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7065-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7065-L7072) · [Before (L4837-L4840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4837-L4840)

```diff
-         return If;
- 
-         function nf() {
-           ++If === tf.length && (Lf < If && (tf.length = Lf), If = 0, Lf = 0)
+         return this
+       }
+       destroy(xx) {
+         var Ex;
+         if (null === (Ex = this.value) || void 0 === Ex ? void 0 : Ex.destroy) try {
+           this.value.destroy()
+         } catch (Hx) {
+           LE(xx.state, Hx, "CodeMirror plugin crashed")
```

#### 232. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4844-L4859` → after: `L7087-L7108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7087-L7108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7087-L7108) · [Before (L4844-L4859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4844-L4859)

```diff
-       function dn(ff) {
-         const tf = [],
-           If = [],
-           bf = nf(250),
-           ef = nf(500),
-           Lf = nf(2e3);
-         return function(If, bf, ef) {
-           const Lf = {
-             fileName: If,
-             callback: bf,
-             unchangedPolls: 0,
-             mtime: bn(ff, If)
-           };
-           return tf.push(Lf), Df(Lf, ef), {
-             close: () => {
-               Lf.isClosed = !0, fb(tf, Lf)
+     function vH(xx, Ex) {
+       let Hx = xx.state.facet(rH);
+       if (!Hx.length) return Hx;
+       let rx = Hx.map((Ex => Ex instanceof Function ? Ex(xx) : Ex)),
+         vx = [];
+       return Kx.D.spans(rx, Ex.from, Ex.to, {
+         point() {},
+         span(xx, Hx, Kx, rx) {
+           let Bx = xx - Ex.from,
+             ox = Hx - Ex.from,
+             fx = vx;
+           for (let vx = Kx.length - 1; vx >= 0; vx--, rx--) {
+             let xx, Hx = Kx[vx].spec.bidiIsolate;
+             if (null == Hx && (Hx = wE(Ex.text, Bx, ox)), rx > 0 && fx.length && (xx = fx[fx.length - 1]).to == Bx && xx.direction == Hx) xx.to = ox, fx = xx.inner;
+             else {
+               let xx = {
+ ... (6 more added lines; see GitHub link above)
```

#### 233. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4884-L4891` → after: `L7116-L7147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7116-L7147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7116-L7147) · [Before (L4884-L4891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4884-L4891)

```diff
-         function sf(ff) {
-           switch (ff) {
-             case 250:
-               return bf;
-             case 500:
-               return ef;
-             case 2e3:
-               return Lf
+     function oH(xx) {
+       let Ex = 0,
+         Hx = 0,
+         Kx = 0,
+         rx = 0;
+       for (let vx of xx.state.facet(BH)) {
+         let Bx = vx(xx);
+         Bx && (null != Bx.left && (Ex = Math.max(Ex, Bx.left)), null != Bx.right && (Hx = Math.max(Hx, Bx.right)), null != Bx.top && (Kx = Math.max(Kx, Bx.top)), null != Bx.bottom && (rx = Math.max(rx, Bx.bottom)))
+       }
+       return {
+         left: Ex,
+         right: Hx,
+         top: Kx,
+         bottom: rx
+       }
+     }
+ ... (16 more added lines; see GitHub link above)
```

#### 234. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4894-L4904` → after: `L7150-L7175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7150-L7175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7150-L7175) · [Before (L4894-L4904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4894-L4904)

```diff
- 
-         function Df(ff, tf) {
-           sf(tf).push(ff), zf(tf)
-         }
- 
-         function zf(ff) {
-           sf(ff).pollScheduled || uf(ff)
-         }
- 
-         function uf(tf) {
-           sf(tf).pollScheduled = ff.setTimeout(250 === tf ? af : Ef, tf, 250 === tf ? "pollLowPollingIntervalQueue" : "pollPollingIntervalQueue", sf(tf))
+         return xx.splice(Ex, 0, Hx), xx
+       }
+       static extendWithRanges(xx, Ex) {
+         if (0 == Ex.length) return xx;
+         let Hx = [];
+         for (let Kx = 0, rx = 0, vx = 0;;) {
+           let Bx = Kx < xx.length ? xx[Kx].fromB : 1e9,
+             ox = rx < Ex.length ? Ex[rx] : 1e9,
+             fx = Math.min(Bx, ox);
+           if (1e9 == fx) break;
+           let cx = fx + vx,
+             Tx = fx,
+             px = cx;
+           for (;;)
+             if (rx < Ex.length && Ex[rx] <= Tx) {
+               let Hx = Ex[rx + 1];
+ ... (10 more added lines; see GitHub link above)
```

#### 235. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4907-L4937` → after: `L7179-L7255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7179-L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7179-L7255) · [Before (L4907-L4937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4907-L4937)

```diff
- 
-       function cn(ff, tf, If, bf) {
-         const ef = fI(),
-           Lf = bf ? new Map : void 0,
-           nf = new Map,
-           Ef = tb(tf);
-         return function(tf, bf, af, df) {
-           const sf = Ef(tf);
-           1 === ef.add(sf, bf).length && Lf && Lf.set(sf, If(tf) || In);
-           const Df = qn(sf) || ".",
-             zf = nf.get(Df) || function(tf, bf, af) {
-               const df = ff(tf, 1, ((ff, bf) => {
-                 if (!EI(bf)) return;
-                 const nf = nE(bf, tf),
-                   af = Ef(nf),
-                   df = nf && ef.get(af);
- ... (15 more removed lines; see GitHub link above)
+     }
+     class TH {
+       constructor(xx, Ex, Hx) {
+         this.view = xx, this.state = Ex, this.transactions = Hx, this.flags = 0, this.startState = xx.state, this.changes = Kx.ChangeSet.empty(this.startState.doc.length);
+         for (let Kx of Hx) this.changes = this.changes.compose(Kx.changes);
+         let rx = [];
+         this.changes.iterChangedRanges(((xx, Ex, Hx, Kx) => rx.push(new cH(xx, Ex, Hx, Kx)))), this.changedRanges = rx
+       }
+       static create(xx, Ex, Hx) {
+         return new TH(xx, Ex, Hx)
+       }
+       get viewportChanged() {
+         return (4 & this.flags) > 0
+       }
+       get viewportMoved() {
+         return (8 & this.flags) > 0
+ ... (61 more added lines; see GitHub link above)
```

#### 236. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4939` → after: `L7257-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7257-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7257-L7261) · [Before (L4939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4939)

```diff
-           }
+             for (let Hx in Ex) {
+               let Kx = Ex[Hx];
+               "style" == Hx ? xx.style.cssText = Kx : xx.getAttribute(Hx) != Kx && xx.setAttribute(Hx, Kx)
+             }
+           }(this.dom, xx)
```

#### 237. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4942-L4956` → after: `L7264-L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7264-L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7264-L7283) · [Before (L4942-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4942-L4956)

```diff
- 
-       function sn(ff, tf, If, bf, ef) {
-         const Lf = tb(tf)(If),
-           nf = ff.get(Lf);
-         return nf ? nf.callbacks.push(bf) : ff.set(Lf, {
-           watcher: ef(((tf, If, bf) => {
-             var ef;
-             return null == (ef = ff.get(Lf)) ? void 0 : ef.callbacks.slice().forEach((ff => ff(tf, If, bf)))
-           })),
-           callbacks: [bf]
-         }), {
-           close: () => {
-             const tf = ff.get(Lf);
-             tf && pI(tf.callbacks, bf) && !tf.callbacks.length && (ff.delete(Lf), iW(tf))
-           }
+       toString() {
+         return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
+       }
+       destroy() {
+         this.parent = null
+       }
+       setDOM(xx) {
+         this.dom = xx, xx.cmTile = this
+       }
+       get posAtStart() {
+         return this.parent ? this.parent.posBefore(this) : 0
+       }
+       get posAtEnd() {
+         return this.posAtStart + this.length
+       }
+       posBefore(xx) {
+ ... (4 more added lines; see GitHub link above)
```

#### 238. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4959-L4963` → after: `L7287-L7288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7287-L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7287-L7288) · [Before (L4959-L4963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4959-L4963)

```diff
- 
-       function Dn(ff, tf) {
-         const If = ff.mtime.getTime(),
-           bf = tf.getTime();
-         return If !== bf && (ff.mtime = tf, ff.callback(ff.fileName, zn(If, bf), tf), !0)
+       posAfter(xx) {
+         return this.posBefore(xx) + xx.length
```

#### 239. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4965-L4967` → after: `L7290-L7291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7290-L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7290-L7291) · [Before (L4965-L4967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4965-L4967)

```diff
- 
-       function zn(ff, tf) {
-         return 0 === ff ? 0 : 0 === tf ? 2 : 1
+       covers(xx) {
+         return !0
```

#### 240. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4969-L4973` → after: `L7293-L7294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7293-L7294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7293-L7294) · [Before (L4969-L4973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4969-L4973)

```diff
-       var un = ["/node_modules/.", "/.git", "/.#"],
-         Xn = sI;
- 
-       function Cn(ff) {
-         return Xn(ff)
+       coordsIn(xx, Ex) {
+         return null
```

#### 241. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4975-L4977` → after: `L7296-L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7296-L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7296-L7299) · [Before (L4975-L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4975-L4977)

```diff
- 
-       function wn(ff) {
-         Xn = ff
+       domPosFor(xx, Ex) {
+         let Hx = mx(this.dom),
+           Kx = this.length ? xx > 0 : Ex > 0;
+         return new fE(this.parent.dom, Hx + (Kx ? 1 : 0), 0 == xx || xx == this.length)
```

#### 242. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L4979-L5000` → after: `L7301-L7368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7301-L7368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7301-L7368) · [Before (L4979-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L4979-L5000)

```diff
- 
-       function Un(ff) {
-         let {
-           watchDirectory: tf,
-           useCaseSensitiveFileNames: If,
-           getCurrentDirectory: bf,
-           getAccessibleSortedChildDirectories: ef,
-           fileSystemEntryExists: Lf,
-           realpath: nf,
-           setTimeout: Ef,
-           clearTimeout: af
-         } = ff;
-         const sf = new Map,
-           Df = fI(),
-           zf = new Map;
-         let uf;
- ... (6 more removed lines; see GitHub link above)
+       markDirty(xx) {
+         this.flags &= -3, xx && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
+       }
+       get overrideDOMText() {
+         return null
+       }
+       get root() {
+         for (let xx = this; xx; xx = xx.parent)
+           if (xx instanceof jH) return xx;
+         return null
+       }
+       static get(xx) {
+         return xx.cmTile
+       }
+     }
+     class PH extends hH {
+ ... (52 more added lines; see GitHub link above)
```

#### 243. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5002-L5091` → after: `L7370-L7371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7370-L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7370-L7371) · [Before (L5002-L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5002-L5091)

```diff
-           Xf ? Xf.refCount++ : (Xf = {
-             watcher: tf(ff, (tf => {
-               var bf;
-               Of(tf, If) || ((null == If ? void 0 : If.synchronousWatchDirectory) ? ((null == (bf = sf.get(nf)) ? void 0 : bf.targetWatcher) || wf(ff, nf, tf), Tf(ff, nf, If)) : function(ff, tf, If, bf) {
-                 const ef = sf.get(tf);
-                 if (ef && Lf(ff, 1)) return void
-                 function(ff, tf, If, bf) {
-                   const ef = zf.get(tf);
-                   ef ? ef.fileNames.push(If) : zf.set(tf, {
-                     dirName: ff,
-                     options: bf,
-                     fileNames: [If]
-                   });
-                   uf && (af(uf), uf = void 0);
-                   uf = Ef(Uf, 1e3, "timerToUpdateChildWatches")
-                 }(ff, tf, If, bf);
- ... (74 more removed lines; see GitHub link above)
+           if (Ex && this.owns(Ex)) return Ex;
+           xx = xx.parentNode
```

#### 244. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5093-L5118` → after: `L7373-L7387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7373-L7387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7373-L7387) · [Before (L5093-L5118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5093-L5118)

```diff
- 
-         function Jf(ff) {
-           if (!ff) return;
-           const tf = ff.childWatches;
-           ff.childWatches = df;
-           for (const If of tf) If.close(), Jf(sf.get(of(If.dirName)))
-         }
- 
-         function rf(ff) {
-           (null == ff ? void 0 : ff.targetWatcher) && (ff.targetWatcher.close(), ff.targetWatcher = void 0)
-         }
- 
-         function Tf(ff, tf, If) {
-           const bf = sf.get(tf);
-           if (!bf) return !1;
-           const Ef = EE(nf(ff));
- ... (10 more removed lines; see GitHub link above)
+       }
+       blockTiles(xx) {
+         for (let Ex = [], Hx = this, Kx = 0, rx = 0;;)
+           if (Kx == Hx.children.length) {
+             if (!Ex.length) return;
+             Hx = Hx.parent, Hx.breakAfter && rx++, Kx = Ex.pop()
+           } else {
+             let vx = Hx.children[Kx++];
+             if (vx instanceof YH) Ex.push(Kx), Hx = vx, Kx = 0;
+             else {
+               let Ex = rx + vx.length,
+                 Hx = xx(vx, rx);
+               if (void 0 !== Hx) return Hx;
+               rx = Ex + vx.breakAfter
+             }
```

#### 245. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5120-L5125` → after: `L7389-L7407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7389-L7407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7389-L7407) · [Before (L5120-L5125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5120-L5125)

```diff
-         }
- 
-         function Of(ff, tf) {
-           return gf(un, (tf => function(ff, tf) {
-             return !!ff.includes(tf) || !If && of(ff).includes(tf)
-           }(ff, tf))) || rn(ff, tf, If, bf)
+       }
+       resolveBlock(xx, Ex) {
+         let Hx, Kx, rx = -1,
+           vx = -1;
+         if (this.blockTiles(((Bx, ox) => {
+             let fx = ox + Bx.length;
+             if (xx >= ox && xx <= fx) {
+               if (Bx.isWidget() && Ex >= -1 && Ex <= 1) {
+                 if (32 & Bx.flags) return !0;
+                 16 & Bx.flags && (Hx = void 0)
+               }(ox < xx || xx == fx && (Ex < -1 ? Bx.length : Bx.covers(1))) && (!Hx || !Bx.isWidget() && Hx.isWidget()) && (Hx = Bx, rx = xx - ox), (fx > xx || xx == ox && (Ex > 1 ? Bx.length : Bx.covers(-1))) && (!Kx || !Bx.isWidget() && Kx.isWidget()) && (Kx = Bx, vx = xx - ox … [truncated]
+             }
+           })), !Hx && !Kx) throw new Error("No tile at position " + xx);
+         return Hx && Ex < 0 || !Kx ? {
+           tile: Hx,
+           offset: rx
+ ... (3 more added lines; see GitHub link above)
```

#### 246. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5128-L5131` → after: `L7410-L7413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7410-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7410-L7413) · [Before (L5128-L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5128-L5131)

```diff
-       var Jn = (ff => (ff[ff.File = 0] = "File", ff[ff.Directory = 1] = "Directory", ff))(Jn || {});
- 
-       function rn(ff, tf, If, bf) {
-         return ((null == tf ? void 0 : tf.excludeDirectories) || (null == tf ? void 0 : tf.excludeFiles)) && (Qv(ff, null == tf ? void 0 : tf.excludeFiles, If, bf()) || Qv(ff, null == tf ? void 0 : tf.excludeDirectories, If, bf()))
+     }
+     class YH extends PH {
+       constructor(xx, Ex) {
+         super(xx), this.wrapper = Ex
```

#### 247. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5133-L5138` → after: `L7415-L7482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7415-L7482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7415-L7482) · [Before (L5133-L5138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5133-L5138)

```diff
- 
-       function Tn(ff, tf, If, bf, ef) {
-         return (Lf, nf) => {
-           if ("rename" === Lf) {
-             const Lf = nf ? EE(bE(ff, nf)) : ff;
-             nf && rn(Lf, If, bf, ef) || tf(Lf)
+       isBlock() {
+         return !0
+       }
+       covers(xx) {
+         return !!this.children.length && (xx < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
+       }
+       get domAttrs() {
+         return this.wrapper.attributes
+       }
+       static of (xx, Ex) {
+         let Hx = new YH(Ex || document.createElement(xx.tagName), xx);
+         return Ex || (Hx.flags |= 4), Hx
+       }
+     }
+     class SH extends PH {
+       constructor(xx, Ex) {
+ ... (52 more added lines; see GitHub link above)
```

#### 248. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5143` → after: `L7489-L7566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7489-L7566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7489-L7566) · [Before (L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5143)

```diff
-       function On(ff) {
+     function dH(xx, Ex) {
+       let Hx = xx.coordsIn(0, 1),
+         Kx = Ex.coordsIn(0, 1);
+       return Hx && Kx && Kx.top < Hx.bottom
+     }
+     class GH extends PH {
+       constructor(xx, Ex) {
+         super(xx), this.mark = Ex
+       }
+       get domAttrs() {
+         return this.mark.attrs
+       }
+       static of (xx, Ex) {
+         let Hx = new GH(Ex || document.createElement(xx.tagName), xx);
+         return Ex || (Hx.flags |= 4), Hx
+       }
+ ... (62 more added lines; see GitHub link above)
```

#### 249. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5145-L5228` → after: `L7568-L7633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7568-L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7568-L7633) · [Before (L5145-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5145-L5228)

```diff
-           pollingWatchFileWorker: tf,
-           getModifiedTime: If,
-           setTimeout: bf,
-           clearTimeout: ef,
-           fsWatchWorker: Lf,
-           fileSystemEntryExists: nf,
-           useCaseSensitiveFileNames: Ef,
-           getCurrentDirectory: af,
-           fsSupportsRecursiveFsWatch: df,
-           getAccessibleSortedChildDirectories: sf,
-           realpath: Df,
-           tscWatchFile: zf,
-           useNonPollingWatchers: uf,
-           tscWatchDirectory: Xf,
-           inodeWatching: of,
-           fsWatchWithTimestamp: Cf,
- ... (68 more removed lines; see GitHub link above)
+           root: xx
+         } = this;
+         if (!xx) return Kx.R.empty;
+         let Ex = this.posAtStart;
+         return xx.view.state.doc.slice(Ex, Ex + this.length)
+       }
+       destroy() {
+         super.destroy(), this.widget.destroy(this.dom)
+       }
+       static of (xx, Ex, Hx, Kx, rx) {
+         return rx || (rx = xx.toDOM(Ex), xx.editable || (rx.contentEditable = "false")), new aH(rx, Hx, xx, Kx)
+       }
+     }
+     class RH extends hH {
+       constructor(xx) {
+         let Ex = document.createElement("img");
+ ... (50 more added lines; see GitHub link above)
```

#### 250. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5231-L5261` → after: `L7636-L7672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7636-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7636-L7672) · [Before (L5231-L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5231-L5261)

```diff
- 
-         function Qf() {
-           return Tf || (Tf = dn({
-             getModifiedTime: If,
-             setTimeout: bf
-           }))
-         }
- 
-         function Yf() {
-           return Of || (Of = function(ff) {
-             const tf = [];
-             let If, bf = 0;
-             return function(If, bf) {
-               const ef = {
-                 fileName: If,
-                 callback: bf,
- ... (15 more removed lines; see GitHub link above)
+         return this.tile = Kx, this.index = rx, this.beforeBreak = vx, this
+       }
+       get root() {
+         return this.parents.length ? this.parents[0].tile : this.tile
+       }
+     }
+     class AH {
+       constructor(xx, Ex, Hx, Kx) {
+         this.from = xx, this.to = Ex, this.wrapper = Hx, this.rank = Kx
+       }
+     }
+     class bH {
+       constructor(xx, Ex, Hx) {
+         this.cache = xx, this.root = Ex, this.blockWrappers = Hx, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
+       }
+       addText(xx, Ex, Hx, Kx) {
+ ... (21 more added lines; see GitHub link above)
```

#### 251. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5263-L5266` → after: `L7674-L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7674-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7674-L7677) · [Before (L5263-L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5263-L5266)

```diff
-           }({
-             getModifiedTime: If,
-             setTimeout: bf
-           }))
+             let Ex = GH.of(xx.mark, xx.dom);
+             Kx.append(Ex), Kx = Ex
+           }
+           this.cache.reused.set(xx, 2)
```

#### 252. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5268-L5273` → after: `L7679-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7679-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7679-L7725) · [Before (L5268-L5273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5268-L5273)

```diff
- 
-         function Af(ff, tf, If) {
-           const bf = null == If ? void 0 : If.fallbackPolling;
-           return {
-             watchFile: ff,
-             fallbackPolling: void 0 === bf ? tf : bf
+         let rx = hH.get(xx.text);
+         rx && this.cache.reused.set(rx, 2);
+         let vx = new uH(xx.text, xx.text.nodeValue);
+         vx.flags |= 8, Kx.append(vx)
+       }
+       addInlineWidget(xx, Ex, Hx) {
+         let Kx = this.afterWidget && 48 & xx.flags && (48 & this.afterWidget.flags) == (48 & xx.flags);
+         Kx || this.flushBuffer();
+         let rx = this.ensureMarks(Ex, Hx);
+         Kx || 16 & xx.flags || rx.append(this.getBuffer(1)), rx.append(xx), this.pos += xx.length, this.afterWidget = xx
+       }
+       addMark(xx, Ex, Hx) {
+         this.flushBuffer(), this.ensureMarks(Ex, Hx).append(xx), this.pos += xx.length, this.afterWidget = null
+       }
+       addBlockWidget(xx) {
+         this.getBlockPos().append(xx), this.pos += xx.length, this.lastBlock = xx, this.endLine()
+ ... (31 more added lines; see GitHub link above)
```

#### 253. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5276-L5308` → after: `L7728-L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7728-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7728-L7757) · [Before (L5276-L5308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5276-L5308)

```diff
- 
-         function Sf(ff, tf, If, bf) {
-           Jb.assert(!If);
-           const ef = function(ff) {
-               if (ff && void 0 !== ff.watchDirectory) return ff;
-               switch (Xf) {
-                 case "RecursiveDirectoryUsingFsWatchFile":
-                   return {
-                     watchDirectory: 1
-                   };
-                 case "RecursiveDirectoryUsingDynamicPriorityPolling":
-                   return {
-                     watchDirectory: 2
-                   };
-                 default:
-                   const tf = null == ff ? void 0 : ff.fallbackPolling;
- ... (17 more removed lines; see GitHub link above)
+         return Kx
+       }
+       endLine() {
+         if (this.curLine) {
+           this.flushBuffer();
+           let xx = this.curLine.lastChild;
+           xx && FH(this.curLine, !1) && ("BR" == xx.dom.nodeName || !xx.isWidget() || tx.ios && FH(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(VH, 0, 32) || new aH(VH.toDOM(), 0, VH, 32)), this.curLine = this.afterWidget = null
+         }
+       }
+       updateBlockWrappers() {
+         this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
+         for (let xx = this.wrappers.length - 1; xx >= 0; xx--) this.wrappers[xx].to < this.pos && this.wrappers.splice(xx, 1);
+         for (let xx = this.blockWrappers; xx.value && xx.from <= this.pos; xx.next())
+           if (xx.to >= this.pos) {
+             let Ex = new AH(xx.from, xx.to, xx.value, xx.rank),
+               Hx = this.wrappers.length;
+ ... (14 more added lines; see GitHub link above)
```

#### 254. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5311-L5313` → after: `L7760-L7818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7760-L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7760-L7818) · [Before (L5311-L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5311-L5313)

```diff
- 
-         function Vf(ff, If, bf, ef) {
-           return sn(Uf, Ef, ff, If, (If => tf(ff, If, bf, ef)))
+         return Ex
+       }
+       blockPosCovered() {
+         let xx = this.lastBlock;
+         return null != xx && !xx.breakAfter && (!xx.isWidget() || (160 & xx.flags) > 0)
+       }
+       getBuffer(xx) {
+         let Ex = 2 | (xx < 0 ? 16 : 32),
+           Hx = this.cache.find(RH, void 0, 1);
+         return Hx && (Hx.flags = Ex), Hx || new RH(Ex)
+       }
+       flushBuffer() {
+         !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
+       }
+     }
+     class QH {
+ ... (43 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5315-L5328` → after: `L7820-L7828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7820-L7828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7820-L7828) · [Before (L5315-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5315-L5328)

```diff
- 
-         function jf(ff, tf, bf, ef, af, df) {
-           return sn(ef ? rf : Jf, Ef, ff, bf, (bf => function(ff, tf, bf, ef, Ef, af) {
-             let df, sf;
-             of && (df = ff.substring(ff.lastIndexOf(Qn)), sf = df.slice(Qn.length));
-             let Df = nf(ff, tf) ? uf() : Jf();
-             return {
-               close: () => {
-                 Df && (Df.close(), Df = void 0)
-               }
-             };
- 
-             function zf(tf) {
-               Df && (wf(`sysLog:: ${ff}:: Changing watcher to ${tf===uf?"Present":"Missing"}FileSystemEntryWatcher`), Df.close(), Df = tf())
+         return null
+       }
+       findWidget(xx, Ex, Hx) {
+         let Kx = this.buckets[0];
+         if (Kx.length)
+           for (let rx = 0, vx = 0;; rx++) {
+             if (rx == Kx.length) {
+               if (vx) return null;
+               vx = 1, rx = 0
```

#### 256. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5330-L5340` → after: `L7830-L7875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7830-L7875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7830-L7875) · [Before (L5330-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5330-L5340)

```diff
- 
-             function uf() {
-               if (lf) return wf(`sysLog:: ${ff}:: Defaulting to watchFile`), Uf();
-               try {
-                 const If = (1 !== tf && Cf ? Rf : Lf)(ff, ef, of ? Xf : bf);
-                 return If.on("error", (() => {
-                   bf("rename", ""), zf(Jf)
-                 })), If
-               } catch (If) {
-                 return lf || (lf = "ENOSPC" === If.code), wf(`sysLog:: ${ff}:: Changing to watchFile`), Uf()
-               }
+             let Bx = Kx[rx];
+             if (!this.reused.has(Bx) && (0 == vx ? Bx.widget.compare(xx) : Bx.widget.constructor == xx.constructor && xx.updateDOM(Bx.dom, this.view, Bx.widget))) return Kx.splice(rx, 1), rx < this.index[0] && this.index[0]--, Bx.widget == xx && Bx.length == Ex && (497 & Bx.flags … [truncated]
+           }
+       }
+       reuse(xx) {
+         return this.reused.set(xx, 1), xx
+       }
+       maybeReuse(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         if (!this.reused.has(xx)) return this.reused.set(xx, Ex), xx.dom
+       }
+       clear() {
+         for (let xx = 0; xx < this.buckets.length; xx++) this.buckets[xx].length = this.index[xx] = 0
+       }
+     }
+     class DH {
+ ... (30 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5342-L5345` → after: `L7877-L7883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7877-L7883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7877-L7883) · [Before (L5342-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5342-L5345)

```diff
- 
-             function Xf(tf, ef) {
-               let Lf;
-               if (ef && MI(ef, "~") && (Lf = ef, ef = ef.slice(0, ef.length - 1)), "rename" !== tf || ef && ef !== sf && !MI(ef, df)) Lf && bf(tf, Lf), bf(tf, ef);
+             return Ex
+           }(this.old),
+           rx = this.openMarks;
+         this.old.advance(xx, Hx ? 1 : -1, {
+           skip: (xx, Ex, Hx) => {
+             if (xx.isWidget())
+               if (this.openWidget) this.builder.continueWidget(Hx - Ex);
```

#### 258. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5347-L5348` → after: `L7885-L7886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7885-L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7885-L7886) · [Before (L5347-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5347-L5348)

```diff
-                 const nf = If(ff) || In;
-                 Lf && bf(tf, Lf, nf), bf(tf, ef, nf), of ? zf(nf === In ? Jf : uf) : nf === In && zf(Jf)
+                 let vx = Hx > 0 || Ex < xx.length ? aH.of(xx.widget, this.view, Hx - Ex, 496 & xx.flags, this.cache.maybeReuse(xx)) : this.cache.reuse(xx);
+                 256 & vx.flags ? (vx.flags &= -2, this.builder.addBlockWidget(vx)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(vx, Kx, rx), rx = Kx.length)
```

#### 259. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5351-L5361` → after: `L7895-L7948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7895-L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7895-L7948) · [Before (L5351-L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5351-L5361)

```diff
- 
-             function Uf() {
-               return Bf(ff, function(ff) {
-                 return (tf, If, bf) => ff(1 === If ? "change" : "rename", "", bf)
-               }(bf), Ef, af)
-             }
- 
-             function Jf() {
-               return Bf(ff, ((tf, ef, Lf) => {
-                 0 === ef && (Lf || (Lf = If(ff) || In), Lf !== In && (bf("rename", "", Lf), zf(uf)))
-               }), Ef, af)
+             this.openWidget = !1
+           },
+           enter: xx => {
+             xx.isLine() ? this.builder.addLineStart(xx.attrs, this.cache.maybeReuse(xx)) : (this.cache.add(xx), xx instanceof GH && Kx.unshift(xx.mark)), this.openWidget = !1
+           },
+           leave: xx => {
+             xx.isLine() ? Kx.length && (Kx.length = rx = 0) : xx instanceof GH && (Kx.shift(), rx = Math.min(rx, Kx.length))
+           },
+           break: () => {
+             this.builder.addBreak(), this.openWidget = !1
+           }
+         }), this.text.skip(xx)
+       }
+       emit(xx, Ex) {
+         let Hx = null,
+           rx = this.builder,
+ ... (38 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5363` → after: `L7950-L7966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7950-L7966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7950-L7966) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5363)

```diff
-           }(ff, tf, bf, ef, af, df)))
+           });
+         rx.addLineStartIfNotCovered(Hx), this.openWidget = Bx > vx, this.openMarks = Bx
+       }
+       forward(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+         Ex - xx <= 10 ? this.old.advance(Ex - xx, Hx, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(Ex - xx - 10, -1), this.old.advance(5, Hx, this.reuseWalker))
+       }
+       getCompositionContext(xx) {
+         let Ex = [],
+           Hx = null;
+         for (let Kx = xx.parentNode;; Kx = Kx.parentNode) {
+           let xx = hH.get(Kx);
+           if (Kx == this.view.contentDOM) break;
+           xx instanceof GH ? Ex.push(xx) : (null === xx || void 0 === xx ? void 0 : xx.isLine()) ? Hx = xx : xx instanceof YH || ("DIV" != Kx.nodeName || Hx || Kx == this.view.contentDOM ? Hx || Ex.push(GH.of(new qx({
+             tagName: Kx.nodeName.toLowerCase(),
+             attributes: wx(Kx)
+ ... (1 more added lines; see GitHub link above)
```

#### 261. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5365-L5370` → after: `L7968-L7970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7968-L7970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7968-L7970) · [Before (L5365-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5365-L5370)

```diff
- 
-         function Rf(ff, tf, bf) {
-           let ef = If(ff) || In;
-           return Lf(ff, tf, ((tf, Lf, nf) => {
-             "change" === tf && (nf || (nf = If(ff) || In), nf.getTime() === ef.getTime()) || (ef = nf || If(ff) || In, bf(tf, Lf, ef))
-           }))
+         return {
+           line: Hx,
+           marks: Ex
```

#### 262. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5374-L5376` → after: `L7975-L8005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R7975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L7975-L8005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L7975-L8005) · [Before (L5374-L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5374-L5376)

```diff
-       function kn(ff) {
-         const tf = ff.writeFile;
-         ff.writeFile = (If, bf, ef) => Ir(If, bf, !!ef, ((If, bf, ef) => tf.call(ff, If, bf, ef)), (tf => ff.createDirectory(tf)), (tf => ff.directoryExists(tf)))
+     function FH(xx, Ex) {
+       let Hx = xx => {
+         for (let Kx of xx.children)
+           if ((Ex ? Kx.isText() : Kx.length) || Hx(Kx)) return !0;
+         return !1
+       };
+       return Hx(xx)
+     }
+     const XH = {
+       class: "cm-line"
+     };
+ 
+     function qH(xx) {
+       let Ex = hH.get(xx);
+       return Ex && Ex.setDOM(xx.cloneNode()), xx
+     }
+ ... (15 more added lines; see GitHub link above)
```

#### 263. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5378-L5389` → after: `L8007-L8055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8007-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8007-L8055) · [Before (L5378-L5389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5378-L5389)

```diff
-       var Kn = (() => {
-         let ff;
-         return Ub() && (ff = function() {
-           const ff = /^native |^\([^)]+\)$|^(?:internal[\\/]|[\w\s]+(?:\.js)?$)/,
-             tf = If(53369),
-             ef = If(53377),
-             Lf = If(53384);
-           let nf, Ef;
-           try {
-             nf = If(53387)
-           } catch {
-             nf = void 0
+     }
+     gH.inline = new gH("span"), gH.block = new gH("div");
+     const VH = new class extends Dx {
+       toDOM() {
+         return document.createElement("br")
+       }
+       get isHidden() {
+         return !0
+       }
+       get editable() {
+         return !0
+       }
+     };
+     class IH {
+       constructor(xx) {
+         this.view = xx, this.mK = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = Xx.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidth … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 264. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5391-L5640` → after: `L8057-L8142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8057-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8057-L8142) · [Before (L5391-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5391-L5640)

```diff
-           let af = "./profile.cpuprofile";
-           const df = "darwin" === process.platform,
-             sf = "linux" === process.platform || df,
-             Df = {
-               throwIfNoEntry: !1
-             },
-             zf = Lf.platform(),
-             uf = function() {
-               return "win32" !== zf && "win64" !== zf && !Bf((ff = bf, ff.replace(/\w/g, (ff => {
-                 const tf = ff.toUpperCase();
-                 return ff === tf ? ff.toLowerCase() : tf
-               }))));
-               var ff
-             }(),
-             Xf = tf.realpathSync.native ? "win32" === process.platform ? function(ff) {
-               return ff.length < 260 ? tf.realpathSync.native(ff) : tf.realpathSync(ff)
- ... (234 more removed lines; see GitHub link above)
+         }(this.view, xx.changes, rx) : null;
+         if (this.domChanged = null, this.hasComposition) {
+           let {
+             from: Ex,
+             to: Kx
+           } = this.hasComposition;
+           Hx = new cH(Ex, Kx, xx.changes.mapPos(Ex, -1), xx.changes.mapPos(Kx, 1)).addToSet(Hx.slice())
+         }
+         this.hasComposition = vx ? {
+           from: vx.range.fromB,
+           to: vx.range.toB
+         } : null, (tx.ie || tx.chrome) && !vx && xx && xx.state.doc.lines != xx.startState.doc.lines && (this.forceSelection = !0);
+         let Bx = this.mK,
+           ox = this.blockWrappers;
+         this.updateDeco();
+         let fx = function(xx, Ex, Hx) {
+ ... (70 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5643-L5646` → after: `L8145-L8147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8145-L8147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8145-L8147) · [Before (L5643-L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5643-L5646)

```diff
-             };
-           return rf;
- 
-           function Tf(ff) {
+               xx.collapse(Bx.node, Bx.offset), null != fx.bidiLevel && void 0 !== xx.caretBidiLevel && (xx.caretBidiLevel = fx.bidiLevel)
+             } else if (xx.extend) {
+             xx.collapse(Bx.node, Bx.offset);
```

#### 266. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5648-L5650` → after: `L8149-L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8149-L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8149-L8196) · [Before (L5648-L5650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5648-L5650)

```diff
-               return tf.statSync(ff, Df)
-             } catch {
-               return
+               xx.extend(ox.node, ox.offset)
+             } catch (cx) {}
+           } else {
+             let Ex = document.createRange();
+             fx.anchor > fx.head && ([Bx, ox] = [ox, Bx]), Ex.setEnd(ox.node, ox.offset), Ex.setStart(Bx.node, Bx.offset), xx.removeAllRanges(), xx.addRange(Ex)
+           } else;
+           var Kx, vx;
+           rx && this.view.root.activeElement == Ex && (Ex.blur(), Hx && Hx.focus())
+         })), this.view.observer.setSelectionRange(Bx, ox)), this.impreciseAnchor = Bx.precise ? null : new fE(Tx.anchorNode, Tx.anchorOffset), this.impreciseHead = ox.precise ? null : new fE(Tx.focusNode, Tx.focusOffset)
+       }
+       suppressWidgetCursorChange(xx, Ex) {
+         return this.hasComposition && Ex.empty && ex(xx.focusNode, xx.focusOffset, xx.anchorNode, xx.anchorOffset) && this.posFromDOM(xx.focusNode, xx.focusOffset) == Ex.head
+       }
+       enforceCursorAssoc() {
+         if (this.hasComposition) return;
+         let {
+ ... (32 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5653-L5684` → after: `L8200-L8206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8200-L8206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8200-L8206) · [Before (L5653-L5684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5653-L5684)

```diff
- 
-           function Of(If) {
-             if (Ef && "stopping" !== Ef) {
-               const bf = Ef;
-               return Ef.post("Profiler.stop", ((Lf, nf) => {
-                 let {
-                   profile: df
-                 } = nf;
-                 var sf;
-                 if (!Lf) {
-                   (null == (sf = Tf(af)) ? void 0 : sf.isDirectory()) && (af = ef.join(af, `${(new Date).toISOString().replace(/:/g,"-")}+P${process.pid}.cpuprofile`));
-                   try {
-                     tf.mkdirSync(ef.dirname(af), {
-                       recursive: !0
-                     })
-                   } catch {}
- ... (16 more removed lines; see GitHub link above)
+           if (rx == Hx.dom.firstChild) return Kx;
+           for (; rx && !hH.get(rx);) rx = rx.nextSibling;
+           if (!rx) return Kx + Hx.length;
+           for (let xx = 0, Ex = Kx;; xx++) {
+             let Kx = Hx.children[xx];
+             if (Kx.dom == rx) return Ex;
+             Ex += Kx.length + Kx.breakAfter
```

#### 268. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5686-L5701` → after: `L8208-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8208-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8208-L8256) · [Before (L5686-L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5686-L5701)

```diff
- 
-           function kf(ff) {
-             try {
-               const If = tf.readdirSync(ff || ".", {
-                   withFileTypes: !0
-                 }),
-                 bf = [],
-                 ef = [];
-               for (const tf of If) {
-                 const If = "string" === typeof tf ? tf : tf.name;
-                 if ("." === If || ".." === If) continue;
-                 let Lf;
-                 if ("string" === typeof tf || tf.isSymbolicLink()) {
-                   if (Lf = Tf(bE(ff, If)), !Lf) continue
-                 } else Lf = tf;
-                 Lf.isFile() ? bf.push(If) : Lf.isDirectory() && ef.push(If)
+         }
+       }
+       domAtPos(xx, Ex) {
+         let {
+           tile: Hx,
+           offset: Kx
+         } = this.tile.resolveBlock(xx, Ex);
+         return Hx.isWidget() ? Hx.domPosFor(xx, Ex) : Hx.domIn(Kx, Ex)
+       }
+       inlineDOMNearPos(xx, Ex) {
+         let Hx, Kx, rx = -1,
+           vx = !1,
+           Bx = -1,
+           ox = !1;
+         return this.tile.blockTiles(((Ex, fx) => {
+           if (Ex.isWidget()) {
+ ... (33 more added lines; see GitHub link above)
```

#### 269. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5703-L5705` → after: `L8258-L8265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8258-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8258-L8265) · [Before (L5703-L5705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5703-L5705)

```diff
-               return bf.sort(), ef.sort(), {
-                 files: bf,
-                 directories: ef
+               if ((Hx -= Kx.length) < 0) break
+             } else if (Ex.isText() && Hx < Ex.length) {
+               let xx = (0, Kx.ib)(Ex.text, Hx);
+               if (xx == Hx) return null;
+               let rx = KE(Ex.dom, Hx, xx).getClientRects();
+               for (let Ex = 0; Ex < rx.length; Ex++) {
+                 let xx = rx[Ex];
+                 if (Ex == rx.length - 1 || xx.top < xx.bottom && xx.left < xx.right) return xx
```

#### 270. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5707-L5708` → after: `L8267-L8299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8267-L8299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8267-L8299) · [Before (L5707-L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5707-L5708)

```diff
-             } catch {
-               return ol
+             } return null
+         }(Ex, Hx)
+       }
+       measureVisibleLineHeights(xx) {
+         let Ex = [],
+           {
+             from: Hx,
+             to: Kx
+           } = xx,
+           rx = this.view.contentDOM.clientWidth,
+           vx = rx > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
+           Bx = -1,
+           ox = this.view.textDirection == cE.LTR,
+           fx = 0,
+           cx = (xx, Tx, px) => {
+             for (let hx = 0; hx < xx.children.length && !(Tx > Kx); hx++) {
+ ... (17 more added lines; see GitHub link above)
```

#### 271. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5710-L5721` → after: `L8301-L8318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8301-L8318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8301-L8318) · [Before (L5710-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5710-L5721)

```diff
-           }
- 
-           function lf(ff, tf) {
-             const If = Tf(ff);
-             if (!If) return !1;
-             switch (tf) {
-               case 0:
-                 return If.isFile();
-               case 1:
-                 return If.isDirectory();
-               default:
-                 return !1
+           };
+         return cx(this.tile, 0, null), Ex
+       }
+       textDirectionAt(xx) {
+         let {
+           tile: Ex
+         } = this.tile.resolveBlock(xx, 1);
+         return "rtl" == getComputedStyle(Ex.dom).direction ? cE.RTL : cE.LTR
+       }
+       measureTextSize() {
+         let xx = this.tile.blockTiles((xx => {
+           if (xx.isLine() && xx.children.length && xx.length <= 20) {
+             let Ex, Hx = 0;
+             for (let Kx of xx.children) {
+               if (!Kx.isText() || /[^ -~]/.test(Kx.text)) return;
+               let xx = Jx(Kx.dom);
+ ... (2 more added lines; see GitHub link above)
```

#### 272. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5723-L5733` → after: `L8320-L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8320-L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8320-L8323) · [Before (L5723-L5733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5723-L5733)

```diff
-           }
- 
-           function Bf(ff) {
-             return lf(ff, 0)
-           }
- 
-           function Qf(ff) {
-             try {
-               return Xf(ff)
-             } catch {
-               return ff
+             if (Hx) return {
+               lineHeight: xx.dom.getBoundingClientRect().height,
+               charWidth: Hx / xx.length,
+               textHeight: Ex
```

#### 273. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5736-L5744` → after: `L8326-L8352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8326-L8352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8326-L8352) · [Before (L5736-L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5736-L5744)

```diff
- 
-           function Yf(ff) {
-             var tf;
-             return null == (tf = Tf(ff)) ? void 0 : tf.mtime
-           }
- 
-           function Af(ff) {
-             const tf = nf.createHash("sha256");
-             return tf.update(ff), tf.digest("hex")
+         }));
+         if (xx) return xx;
+         let Ex, Hx, Kx, rx = document.createElement("div");
+         return rx.className = "cm-line", rx.style.width = "99999px", rx.style.position = "absolute", rx.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
+           this.tile.dom.appendChild(rx);
+           let xx = Jx(rx.firstChild)[0];
+           Ex = rx.getBoundingClientRect().height, Hx = xx && xx.width ? xx.width / 27 : 7, Kx = xx && xx.height ? xx.height : Ex, rx.remove()
+         })), {
+           lineHeight: Ex,
+           charWidth: Hx,
+           textHeight: Kx
+         }
+       }
+       computeBlockGapDeco() {
+         let xx = [],
+           Ex = this.view.viewState;
+ ... (11 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5746-L5750` → after: `L8354-L8357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8354-L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8354-L8357) · [Before (L5746-L5750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5746-L5750)

```diff
-         }()), ff && kn(ff), ff
-       })();
- 
-       function Bn(ff) {
-         Kn = ff
+           if (!rx) break;
+           Hx = rx.to + 1
+         }
+         return Xx.set(xx)
```

#### 275. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5752-L5772` → after: `L8359-L8374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8359-L8374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8359-L8374) · [Before (L5752-L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5752-L5772)

```diff
-       Kn && Kn.getEnvironmentVariable && (! function(ff) {
-         if (!ff.getEnvironmentVariable) return;
-         const tf = function(ff, tf) {
-           const bf = If("TSC_WATCH_POLLINGINTERVAL");
-           return !!bf && (ef("Low"), ef("Medium"), ef("High"), !0);
- 
-           function ef(ff) {
-             tf[ff] = bf[ff] || tf[ff]
-           }
-         }(0, tn);
- 
-         function If(tf) {
-           let If;
-           return bf("Low"), bf("Medium"), bf("High"), If;
- 
-           function bf(bf) {
- ... (5 more removed lines; see GitHub link above)
+       updateDeco() {
+         let xx = 1,
+           Ex = this.view.state.facet(xH).map((Ex => (this.dynamicDecorationMap[xx++] = "function" == typeof Ex) ? Ex(this.view) : Ex)),
+           Hx = !1,
+           rx = this.view.state.facet(HH).map(((xx, Ex) => {
+             let Kx = "function" == typeof xx;
+             return Kx && (Hx = !0), Kx ? xx(this.view) : xx
+           }));
+         for (rx.length && (this.dynamicDecorationMap[xx++] = Hx, Ex.push(Kx.D.join(rx))), this.mK = [this.editContextFormatting, ...Ex, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; xx < this.mK.length;) this.dynamicDecorationMap[xx++] = !1;
+         this.blockWrappers = this.view.state.facet(EH).map((xx => "function" == typeof xx ? xx(this.view) : xx))
+       }
+       scrollIntoView(xx) {
+         var Ex;
+         if (xx.isSnapshot) {
+           let Ex = this.view.viewState.lineBlockAt(xx.range.head);
+           return this.view.scrollDOM.scrollTop = Ex.top - xx.yMargin, void(this.view.scrollDOM.scrollLeft = xx.xMargin)
```

#### 276. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5774-L5780` → after: `L8376-L8470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8376-L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8376-L8470) · [Before (L5774-L5780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5774-L5780)

```diff
- 
-         function bf(ff, bf) {
-           const ef = If(ff);
-           return (tf || ef) && en(ef ? {
-             ...bf,
-             ...ef
-           } : bf)
+         for (let Tx of this.view.state.facet(ME)) try {
+           if (Tx(this.view, xx.range, xx)) return !0
+         } catch (cx) {
+           LE(this.view.state, cx, "scroll handler")
+         }
+         let Hx, {
+             range: Kx
+           } = xx,
+           rx = this.coordsAt(Kx.head, null !== (Ex = Kx.assoc) && void 0 !== Ex ? Ex : Kx.empty ? 0 : Kx.head > Kx.anchor ? -1 : 1);
+         if (!rx) return;
+         !Kx.empty && (Hx = this.coordsAt(Kx.anchor, Kx.anchor > Kx.head ? -1 : 1)) && (rx = {
+           left: Math.min(rx.left, Hx.left),
+           top: Math.min(rx.top, Hx.top),
+           right: Math.max(rx.right, Hx.right),
+           bottom: Math.max(rx.bottom, Hx.bottom)
+         });
+ ... (79 more added lines; see GitHub link above)
```

#### 277. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5796-L5798` → after: `L8473-L8475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8473-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8473-L8475) · [Before (L5796-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5796-L5798)

```diff
- 
-       function Rn(ff) {
-         return Mn(ff) > 0
+       lineHasWidget(xx) {
+         let Ex = xx => xx.isWidget() || xx.children.some(Ex);
+         return Ex(this.tile.resolveBlock(xx, 1).tile)
```

#### 278. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5800-L5803` → after: `L8477-L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8477-L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8477-L8478) · [Before (L5800-L5803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5800-L5803)

```diff
- 
-       function Pn(ff) {
-         const tf = Mn(ff);
-         return tf > 0 && tf === ff.length
+       destroy() {
+         lH(this.tile)
```

#### 279. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5806-L5807` → after: `L8482-L8486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8482-L8486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8482-L8486) · [Before (L5806-L5807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5806-L5807)

```diff
-       function yn(ff) {
-         return 0 !== Mn(ff)
+     function lH(xx, Ex) {
+       let Hx = null === Ex || void 0 === Ex ? void 0 : Ex.get(xx);
+       if (1 != Hx) {
+         null == Hx && xx.destroy();
+         for (let Hx of xx.children) lH(Hx, Ex)
```

#### 280. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5810-L5811` → after: `L8490-L8502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8490-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8490-L8502) · [Before (L5810-L5811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5810-L5811)

```diff
-       function mn(ff) {
-         return /^\.\.?(?:$|[\\/])/.test(ff)
+     function yH(xx, Ex) {
+       let Hx = xx.observer.selectionRange;
+       if (!Hx.focusNode) return null;
+       let Kx = BE(Hx.focusNode, Hx.focusOffset),
+         rx = oE(Hx.focusNode, Hx.focusOffset),
+         vx = Kx || rx;
+       if (rx && Kx && rx.node != Kx.node) {
+         let Ex = hH.get(rx.node);
+         if (!Ex || Ex.isText() && Ex.text != rx.node.nodeValue) vx = rx;
+         else if (xx.docView.lastCompositionAfterCursor) {
+           let xx = hH.get(Kx.node);
+           !xx || xx.isText() && xx.text != Kx.node.nodeValue || (vx = rx)
+         }
```

#### 281. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5813-L5815` → after: `L8504-L8509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8504-L8509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8504-L8509) · [Before (L5813-L5815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5813-L5815)

```diff
- 
-       function hn(ff) {
-         return !yn(ff) && !mn(ff)
+       if (xx.docView.lastCompositionAfterCursor = vx != Kx, !vx) return null;
+       let Bx = Ex - vx.offset;
+       return {
+         from: Bx,
+         to: Bx + vx.node.nodeValue.length,
+         node: vx.node
```

#### 282. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5817-L5819` → after: `L8511-L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8511-L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8511-L8514) · [Before (L5817-L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5817-L5819)

```diff
- 
-       function vn(ff) {
-         return gn(ff).includes(".")
+     }
+     let UH = class {
+       constructor() {
+         this.changes = []
```

#### 283. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5821-L5823` → after: `L8516-L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8516-L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8516-L8517) · [Before (L5821-L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5821-L5823)

```diff
- 
-       function Nn(ff, tf) {
-         return ff.length > tf.length && MI(ff, tf)
+       compareRange(xx, Ex) {
+         lx(xx, Ex, this.changes)
```

#### 284. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5825-L5829` → after: `L8519-L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8519-L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8519-L8520) · [Before (L5825-L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5825-L5829)

```diff
- 
-       function Gn(ff, tf) {
-         for (const If of tf)
-           if (Nn(ff, If)) return !0;
-         return !1
+       comparePoint(xx, Ex) {
+         lx(xx, Ex, this.changes)
```

#### 285. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5831-L5833` → after: `L8522-L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8522-L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8522-L8523) · [Before (L5831-L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5831-L5833)

```diff
- 
-       function Zn(ff) {
-         return ff.length > 0 && Vn(ff.charCodeAt(ff.length - 1))
+       boundChange(xx) {
+         lx(xx, xx, this.changes)
```

#### 286. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5835-L5837` → after: `L8525-L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8525-L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8525-L8528) · [Before (L5835-L5837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5835-L5837)

```diff
- 
-       function xn(ff) {
-         return ff >= 97 && ff <= 122 || ff >= 65 && ff <= 90
+     };
+     class kH {
+       constructor() {
+         this.changes = []
```

#### 287. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5839-L5879` → after: `L8530-L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8530-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8530-L8531) · [Before (L5839-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5839-L5879)

```diff
- 
-       function Mn(ff) {
-         if (!ff) return 0;
-         const tf = ff.charCodeAt(0);
-         if (47 === tf || 92 === tf) {
-           if (ff.charCodeAt(1) !== tf) return 1;
-           const If = ff.indexOf(47 === tf ? Qn : Yn, 2);
-           return If < 0 ? ff.length : If + 1
-         }
-         if (xn(tf) && 58 === ff.charCodeAt(1)) {
-           const tf = ff.charCodeAt(2);
-           if (47 === tf || 92 === tf) return 3;
-           if (2 === ff.length) return 2
-         }
-         const If = ff.indexOf(An);
-         if (-1 !== If) {
- ... (25 more removed lines; see GitHub link above)
+       compareRange(xx, Ex) {
+         lx(xx, Ex, this.changes)
```

#### 288. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5881-L5884` → after: `L8533-L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8533-L8535) · [Before (L5881-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5881-L5884)

```diff
- 
-       function Wn(ff) {
-         const tf = Mn(ff);
-         return tf < 0 ? ~tf : tf
+       comparePoint() {}
+       boundChange(xx) {
+         lx(xx, xx, this.changes)
```

#### 289. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5886-L5889` → after: `L8537-L8540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8537-L8540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8537-L8540) · [Before (L5886-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5886-L5889)

```diff
- 
-       function qn(ff) {
-         const tf = Wn(ff = tE(ff));
-         return tf === ff.length ? ff : (ff = sE(ff)).slice(0, Math.max(tf, ff.lastIndexOf(Qn)))
+     }
+     class MH extends Dx {
+       constructor(xx) {
+         super(), this.height = xx
```

#### 290. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5891-L5896` → after: `L8542-L8544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8542-L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8542-L8544) · [Before (L5891-L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5891-L5896)

```diff
- 
-       function gn(ff, tf, If) {
-         if (Wn(ff = tE(ff)) === ff.length) return "";
-         const bf = (ff = sE(ff)).slice(Math.max(Wn(ff), ff.lastIndexOf(Qn) + 1)),
-           ef = void 0 !== tf && void 0 !== If ? Fn(bf, tf, If) : void 0;
-         return ef ? bf.slice(0, bf.length - ef.length) : bf
+       toDOM() {
+         let xx = document.createElement("div");
+         return xx.className = "cm-gap", this.updateDOM(xx), xx
```

#### 291. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5898-L5903` → after: `L8546-L8547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8546-L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8546-L8547) · [Before (L5898-L5903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5898-L5903)

```diff
- 
-       function pn(ff, tf, If) {
-         if (Lb(tf, ".") || (tf = "." + tf), ff.length >= tf.length && 46 === ff.charCodeAt(ff.length - tf.length)) {
-           const bf = ff.slice(ff.length - tf.length);
-           if (If(bf, tf)) return bf
-         }
+       eq(xx) {
+         return xx.height == this.height
```

#### 292. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5905-L5917` → after: `L8549-L8550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8549-L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8549-L8550) · [Before (L5905-L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5905-L5917)

```diff
- 
-       function Fn(ff, tf, If) {
-         if (tf) return function(ff, tf, If) {
-           if ("string" === typeof tf) return pn(ff, tf, If) || "";
-           for (const bf of tf) {
-             const tf = pn(ff, bf, If);
-             if (tf) return tf
-           }
-           return ""
-         }(sE(ff), tf, If ? kI : KI);
-         const bf = gn(ff),
-           ef = bf.lastIndexOf(".");
-         return ef >= 0 ? bf.substring(ef) : ""
+       updateDOM(xx) {
+         return xx.style.height = this.height + "px", !0
```

#### 293. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5919-L5925` → after: `L8552-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8552-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8552-L8553) · [Before (L5919-L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5919-L5925)

```diff
- 
-       function Hn(ff) {
-         return function(ff, tf) {
-           const If = ff.substring(0, tf),
-             bf = ff.substring(tf).split(Qn);
-           return bf.length && !kt(bf) && bf.pop(), [If, ...bf]
-         }(ff = bE(arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "", ff), Wn(ff))
+       get editable() {
+         return !0
```

#### 294. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5927-L5930` → after: `L8555-L8556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8555-L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8555-L8556) · [Before (L5927-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5927-L5930)

```diff
- 
-       function fE(ff, tf) {
-         if (0 === ff.length) return "";
-         return (ff[0] && DE(ff[0])) + ff.slice(1, tf).join(Qn)
+       get estimatedHeight() {
+         return this.height
```

#### 295. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5932-L5934` → after: `L8558-L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8558-L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8558-L8559) · [Before (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5932-L5934)

```diff
- 
-       function tE(ff) {
-         return ff.includes("\\") ? ff.replace(Sn, Qn) : ff
+       ignoreEvent() {
+         return !1
```

#### 296. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5937-L5950` → after: `L8563-L8571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8563-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8563-L8571) · [Before (L5937-L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5937-L5950)

```diff
-       function IE(ff) {
-         if (!gf(ff)) return [];
-         const tf = [ff[0]];
-         for (let If = 1; If < ff.length; If++) {
-           const bf = ff[If];
-           if (bf && "." !== bf) {
-             if (".." === bf)
-               if (tf.length > 1) {
-                 if (".." !== tf[tf.length - 1]) {
-                   tf.pop();
-                   continue
-                 }
-               } else if (tf[0]) continue;
-             tf.push(bf)
+     function JH(xx, Ex, Hx) {
+       let Kx = xx.lineBlockAt(Ex);
+       if (Array.isArray(Kx.type)) {
+         let xx;
+         for (let rx of Kx.type) {
+           if (rx.from > Ex) break;
+           if (!(rx.to < Ex)) {
+             if (rx.from < Ex && rx.to > Ex) return rx;
+             xx && (rx.type != Fx.Text || xx.type == rx.type && !(Hx < 0 ? rx.from < Ex : rx.to > Ex)) || (xx = rx)
```

#### 297. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5953` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8574) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5953)

```diff
-         return tf
+         return xx || Kx
```

#### 298. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5956-L5960` → after: `L8579-L8596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8579-L8596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8579-L8596) · [Before (L5956-L5960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5956-L5960)

```diff
-       function bE(ff) {
-         ff && (ff = tE(ff));
-         for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
-         for (let ef of If) ef && (ef = tE(ef), ff = ff && 0 === Wn(ef) ? DE(ff) + ef : ef);
-         return ff
+     function eH(xx, Ex, Hx, Kx) {
+       let rx = xx.state.doc.lineAt(Ex.head),
+         vx = xx.bidiSpans(rx),
+         Bx = xx.textDirectionAt(rx.from);
+       for (let ox = Ex, fx = null;;) {
+         let Ex = nE(rx, vx, Bx, ox, Hx),
+           cx = QE;
+         if (!Ex) {
+           if (rx.number == (Hx ? xx.state.doc.lines : 1)) return ox;
+           cx = "\n", rx = xx.state.doc.line(rx.number + (Hx ? 1 : -1)), vx = xx.bidiSpans(rx), Ex = xx.visualLineSide(rx, !Hx)
+         }
+         if (fx) {
+           if (!fx(cx)) return ox
+         } else {
+           if (!Kx) return Ex;
+           fx = Kx(cx)
+ ... (2 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5963-L5965` → after: `L8600-L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8600-L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8600-L8626) · [Before (L5963-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5963-L5965)

```diff
-       function eE(ff) {
-         for (var tf = arguments.length, If = new Array(tf > 1 ? tf - 1 : 0), bf = 1; bf < tf; bf++) If[bf - 1] = arguments[bf];
-         return EE(gf(If) ? bE(ff, ...If) : tE(ff))
+     function mH(xx, Ex, Hx) {
+       for (;;) {
+         let Kx = 0;
+         for (let rx of xx) rx.between(Ex - 1, Ex + 1, ((xx, rx, vx) => {
+           if (Ex > xx && Ex < rx) {
+             let vx = Kx || Hx || (Ex - xx < rx - Ex ? -1 : 1);
+             Ex = vx < 0 ? xx : rx, Kx = vx
+           }
+         }));
+         if (!Kx) return Ex
+       }
+     }
+ 
+     function LH(xx, Ex) {
+       let Hx = null;
+       for (let rx = 0; rx < Ex.Ph.length; rx++) {
+ ... (11 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5968-L5969` → after: `L8631-L8637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8631-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8631-L8637) · [Before (L5968-L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5968-L5969)

```diff
-       function LE(ff, tf) {
-         return IE(Hn(ff, tf))
+     function OH(xx, Ex, Hx) {
+       let rx = mH(xx.state.facet(KH).map((Ex => Ex(xx))), Hx.from, Ex.head > Hx.from ? -1 : 1);
+       return rx == Hx.from ? Hx : Kx.o.cursor(rx, rx < Hx.from ? 1 : -1)
+     }
+     class WH {
+       constructor(xx, Ex) {
+         this.pos = xx, this.assoc = Ex
```

#### 301. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L5972-L6000` → after: `L8641-L8673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8641-L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8641-L8673) · [Before (L5972-L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L5972-L6000)

```diff
-       function nE(ff, tf) {
-         let If = Wn(ff);
-         0 === If && tf ? If = Wn(ff = bE(tf, ff)) : ff = tE(ff);
-         const bf = aE(ff);
-         if (void 0 !== bf) return bf.length > If ? sE(bf) : bf;
-         const ef = ff.length,
-           Lf = ff.substring(0, If);
-         let nf, Ef = If,
-           af = Ef,
-           df = Ef,
-           sf = 0 !== If;
-         for (; Ef < ef;) {
-           af = Ef;
-           let tf = ff.charCodeAt(Ef);
-           for (; 47 === tf && Ef + 1 < ef;) Ef++, tf = ff.charCodeAt(Ef);
-           Ef > af && (nf ?? (nf = ff.substring(0, af - 1)), af = Ef);
- ... (13 more removed lines; see GitHub link above)
+     function iH(xx, Ex, Hx, rx) {
+       let vx, Bx = xx.contentDOM.getBoundingClientRect(),
+         ox = Bx.top + xx.viewState.paddingTop,
+         {
+           x: fx,
+           y: cx
+         } = Ex,
+         Tx = cx - ox;
+       for (;;) {
+         if (Tx < 0) return new WH(0, 1);
+         if (Tx > xx.viewState.docHeight) return new WH(xx.state.doc.length, -1);
+         if (vx = xx.elementAtHeight(Tx), null == rx) break;
+         if (vx.type == Fx.Text) {
+           if (rx < 0 ? vx.to < xx.viewport.from : vx.from > xx.viewport.to) break;
+           let Ex = xx.docView.coordsAt(rx < 0 ? vx.from : vx.to, rx > 0 ? -1 : 1);
+           if (Ex && (rx < 0 ? Ex.top <= Tx + ox : Ex.bottom >= Tx + ox)) break
+ ... (17 more added lines; see GitHub link above)
```

#### 302. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6004-L6007` → after: `L8676-L8682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8676-L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8676-L8682) · [Before (L6004-L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6004-L6007)

```diff
- 
-       function EE(ff) {
-         let tf = aE(ff = tE(ff));
-         return void 0 !== tf ? tf : (tf = nE(ff, ""), tf && Zn(ff) ? DE(tf) : tf)
+       if (vx.type != Fx.Text) return Tx < (vx.top + vx.bottom) / 2 ? new WH(vx.from, 1) : new WH(vx.to, -1);
+       let px = xx.docView.lineAt(vx.from, 2);
+       return px && px.length == vx.length || (px = xx.docView.lineAt(vx.from, -2)), new zH(xx, fx, cx, xx.textDirectionAt(vx.from)).scanTile(px, vx.from)
+     }
+     class zH {
+       constructor(xx, Ex, Hx, Kx) {
+         this.view = xx, this.x = Ex, this.y = Hx, this.baseDir = Kx, this.line = null, this.spans = null
```

#### 303. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6009-L6013` → after: `L8684-L8685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8684-L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8684-L8685) · [Before (L6009-L6013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6009-L6013)

```diff
- 
-       function aE(ff) {
-         if (!oE.test(ff)) return ff;
-         let tf = ff.replace(/\/\.\//g, "/");
-         return tf.startsWith("./") && (tf = tf.slice(2)), tf === ff || (ff = tf, oE.test(ff)) ? void 0 : ff
+       bidiSpansAt(xx) {
+         return (!this.line || this.line.from > xx || this.line.to < xx) && (this.line = this.view.state.doc.lineAt(xx), this.spans = this.view.bidiSpans(this.line)), this
```

#### 304. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6015-L6018` → after: `L8687-L8692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8687-L8692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8687-L8692) · [Before (L6015-L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6015-L6018)

```diff
- 
-       function dE(ff, tf) {
-         return 0 === (If = LE(ff, tf)).length ? "" : If.slice(1).join(Qn);
-         var If
+       baseDirAt(xx, Ex) {
+         let {
+           line: Hx,
+           spans: Kx
+         } = this.bidiSpansAt(xx);
+         return Kx[GE.find(Kx, xx - Hx.from, -1, Ex)].level == this.baseDir
```

#### 305. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6020-L6022` → after: `L8694-L8699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8694-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8694-L8699) · [Before (L6020-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6020-L6022)

```diff
- 
-       function cE(ff, tf, If) {
-         return If(Rn(ff) ? EE(ff) : nE(ff, tf))
+       dirAt(xx, Ex) {
+         let {
+           line: Hx,
+           spans: Kx
+         } = this.bidiSpansAt(xx);
+         return Kx[GE.find(Kx, xx - Hx.from, -1, Ex)].dir
```

#### 306. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6024-L6026` → after: `L8701-L8706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8701-L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8701-L8706) · [Before (L6024-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6024-L6026)

```diff
- 
-       function sE(ff) {
-         return Zn(ff) ? ff.substr(0, ff.length - 1) : ff
+       bidiIn(xx, Ex) {
+         let {
+           spans: Hx,
+           line: Kx
+         } = this.bidiSpansAt(xx);
+         return Hx.length > 1 || Hx.length && (Hx[0].level != this.baseDir || Hx[0].to + Kx.from < Ex)
```

#### 307. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6028-L6030` → after: `L8708-L8757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8708-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8708-L8757) · [Before (L6028-L6030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6028-L6030)

```diff
- 
-       function DE(ff) {
-         return Zn(ff) ? ff : ff + Qn
+       scan(xx, Ex) {
+         let Hx, Kx, rx, vx = 0,
+           Bx = xx.length - 1,
+           ox = new Set,
+           fx = this.bidiIn(xx[0], xx[Bx]),
+           cx = -1,
+           Tx = 1e9;
+         xx: for (; vx < Bx;) {
+           let px = Bx - vx,
+             hx = vx + Bx >> 1;
+           Ex: if (ox.has(hx)) {
+             let xx = vx + Math.floor(Math.random() * px);
+             for (let Ex = 0; Ex < px; Ex++) {
+               if (!ox.has(xx)) {
+                 hx = xx;
+                 break Ex
+ ... (34 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6032-L6034` → after: `L8759-L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8759-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8759-L8815) · [Before (L6032-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6032-L6034)

```diff
- 
-       function zE(ff) {
-         return yn(ff) || mn(ff) ? ff : "./" + ff
+       scanText(xx, Ex) {
+         let Hx = [];
+         for (let vx = 0; vx < xx.length; vx = (0, Kx.ib)(xx.text, vx)) Hx.push(Ex + vx);
+         Hx.push(Ex + xx.length);
+         let rx = this.scan(Hx, (Kx => {
+           let rx = Hx[Kx] - Ex,
+             vx = Hx[Kx + 1] - Ex;
+           return KE(xx.dom, rx, vx).getClientRects()
+         }));
+         return rx.after ? new WH(Hx[rx.i + 1], -1) : new WH(Hx[rx.i], 1)
+       }
+       scanTile(xx, Ex) {
+         if (!xx.length) return new WH(Ex, 1);
+         if (1 == xx.children.length) {
+           let Hx = xx.children[0];
+           if (Hx.isText()) return this.scanText(Hx, Ex);
+ ... (41 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6036-L6039` → after: `L8817-L8827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8817-L8827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8817-L8827) · [Before (L6036-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6036-L6039)

```diff
- 
-       function uE(ff, tf, If, bf) {
-         const ef = void 0 !== If && void 0 !== bf ? Fn(ff, If, bf) : Fn(ff);
-         return ef ? ff.slice(0, ff.length - ef.length) + (Lb(tf, ".") ? tf : "." + tf) : ff
+       readTextNode(xx) {
+         let Ex = xx.nodeValue;
+         for (let Hx of this.points) Hx.node == xx && (Hx.pos = this.text.length + Math.min(Hx.offset, Ex.length));
+         for (let Hx = 0, Kx = this.lineSeparator ? null : /\r\n?|\n/g;;) {
+           let rx, vx = -1,
+             Bx = 1;
+           if (this.lineSeparator ? (vx = Ex.indexOf(this.lineSeparator, Hx), Bx = this.lineSeparator.length) : (rx = Kx.exec(Ex)) && (vx = rx.index, Bx = rx[0].length), this.append(Ex.slice(Hx, vx < 0 ? Ex.length : vx)), vx < 0) break;
+           if (this.lineBreak(), Bx > 1)
+             for (let Ex of this.points) Ex.node == xx && Ex.pos > this.text.length && (Ex.pos -= Bx - 1);
+           Hx = vx + Bx
+         }
```

#### 310. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6041-L6044` → after: `L8829-L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8829-L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8829-L8835) · [Before (L6041-L6044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6041-L6044)

```diff
- 
-       function XE(ff, tf) {
-         const If = gy(ff);
-         return If ? ff.slice(0, ff.length - If.length) + (Lb(tf, ".") ? tf : "." + tf) : uE(ff, tf)
+       readNode(xx) {
+         let Ex = hH.get(xx),
+           Hx = Ex && Ex.overrideDOMText;
+         if (null != Hx) {
+           this.findPointInside(xx, Hx.length);
+           for (let xx = Hx.iter(); !xx.next().done;) xx.lineBreak ? this.lineBreak() : this.append(xx.value)
+         } else 3 == xx.nodeType ? this.readTextNode(xx) : "BR" == xx.nodeName ? xx.nextSibling && this.lineBreak() : 1 == xx.nodeType && this.readRange(xx.firstChild, null)
```

#### 311. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6046-L6066` → after: `L8837-L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8837-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8837-L8838) · [Before (L6046-L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6046-L6066)

```diff
-       var oE = /\/\/|(?:^|\/)\.\.?(?:$|\/)/;
- 
-       function CE(ff, tf, If) {
-         if (ff === tf) return 0;
-         if (void 0 === ff) return -1;
-         if (void 0 === tf) return 1;
-         const bf = ff.substring(0, Wn(ff)),
-           ef = tf.substring(0, Wn(tf)),
-           Lf = SI(bf, ef);
-         if (0 !== Lf) return Lf;
-         const nf = ff.substring(bf.length),
-           Ef = tf.substring(ef.length);
-         if (!oE.test(nf) && !oE.test(Ef)) return If(nf, Ef);
-         const af = IE(Hn(ff)),
-           df = IE(Hn(tf)),
-           sf = Math.min(af.length, df.length);
- ... (5 more removed lines; see GitHub link above)
+       findPointBefore(xx, Ex) {
+         for (let Hx of this.points) Hx.node == xx && xx.childNodes[Hx.offset] == Ex && (Hx.pos = this.text.length)
```

#### 312. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6068-L6070` → after: `L8840-L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8840-L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8840-L8841) · [Before (L6068-L6070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6068-L6070)

```diff
- 
-       function wE(ff, tf) {
-         return CE(ff, tf, jI)
+       findPointInside(xx, Ex) {
+         for (let Hx of this.points)(3 == xx.nodeType ? Hx.node == xx : xx.contains(Hx.node)) && (Hx.pos = this.text.length + (sH(xx, Hx.node, Hx.offset) ? Ex : 0))
```

#### 313. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6073-L6074` → after: `L8845-L8849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8845-L8849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8845-L8849) · [Before (L6073-L6074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6073-L6074)

```diff
-       function UE(ff, tf) {
-         return CE(ff, tf, SI)
+     function sH(xx, Ex, Hx) {
+       for (;;) {
+         if (!Ex || Hx < Wx(Ex)) return !1;
+         if (Ex == xx) return !0;
+         Hx = mx(Ex) + 1, Ex = Ex.parentNode
```

#### 314. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6077-L6078` → after: `L8853-L8858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8853-L8858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8853-L8858) · [Before (L6077-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6077-L6078)

```diff
-       function JE(ff, tf, If, bf) {
-         return "string" === typeof If ? (ff = bE(If, ff), tf = bE(If, tf)) : "boolean" === typeof If && (bf = If), CE(ff, tf, RI(bf))
+     function xK(xx, Ex) {
+       let Hx;
+       for (; xx != Ex && xx; xx = xx.nextSibling) {
+         let Ex = hH.get(xx);
+         if (!(null === Ex || void 0 === Ex ? void 0 : Ex.isWidget())) return !1;
+         Ex && (Hx || (Hx = [])).push(Ex)
```

#### 315. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6080-L6089` → after: `L8860-L8917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8860-L8917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8860-L8917) · [Before (L6080-L6089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6080-L6089)

```diff
- 
-       function rE(ff, tf, If, bf) {
-         if ("string" === typeof If ? (ff = bE(If, ff), tf = bE(If, tf)) : "boolean" === typeof If && (bf = If), void 0 === ff || void 0 === tf) return !1;
-         if (ff === tf) return !0;
-         const ef = IE(Hn(ff)),
-           Lf = IE(Hn(tf));
-         if (Lf.length < ef.length) return !1;
-         const nf = bf ? kI : KI;
-         for (let Ef = 0; Ef < ef.length; Ef++) {
-           if (!(0 === Ef ? kI : nf)(ef[Ef], Lf[Ef])) return !1
+       if (Hx)
+         for (let Kx of Hx) {
+           let xx = Kx.overrideDOMText;
+           if (null === xx || void 0 === xx ? void 0 : xx.length) return !1
+         }
+       return !0
+     }
+     class EK {
+       constructor(xx, Ex) {
+         this.node = xx, this.offset = Ex, this.pos = -1
+       }
+     }
+     class HK {
+       constructor(xx, Ex, Hx, rx) {
+         this.typeOver = rx, this.bounds = null, this.text = "", this.domChanged = Ex > -1;
+         let {
+ ... (42 more added lines; see GitHub link above)
```

#### 316. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6100-L6105` → after: `L8922-L8936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8922-L8936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8922-L8936) · [Before (L6100-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6100-L6105)

```diff
-       function OE(ff, tf, If, bf) {
-         const ef = IE(Hn(ff)),
-           Lf = IE(Hn(tf));
-         let nf;
-         for (nf = 0; nf < ef.length && nf < Lf.length; nf++) {
-           if (!(0 === nf ? kI : If)(bf(ef[nf]), bf(Lf[nf]))) break
+     function KK(xx, Ex, Hx, Kx) {
+       if (xx.isComposite()) {
+         let rx = -1,
+           vx = -1,
+           Bx = -1,
+           ox = -1;
+         for (let fx = 0, cx = Kx, Tx = Kx; fx < xx.children.length; fx++) {
+           let Kx = xx.children[fx],
+             px = cx + Kx.length;
+           if (cx < Ex && px > Hx) return KK(Kx, Ex, Hx, cx);
+           if (px >= Ex && -1 == rx && (rx = fx, vx = cx), cx > Hx && Kx.dom.parentNode == xx.dom) {
+             Bx = fx, ox = Tx;
+             break
+           }
+           Tx = px, cx = px + Kx.breakAfter
```

#### 317. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6107-L6111` → after: `L8938-L9122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R8938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L8938-L9122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L8938-L9122) · [Before (L6107-L6111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6107-L6111)

```diff
-         if (0 === nf) return Lf;
-         const Ef = Lf.slice(nf),
-           af = [];
-         for (; nf < ef.length; nf++) af.push("..");
-         return ["", ...af, ...Ef]
+         return {
+           from: vx,
+           to: ox < 0 ? Kx + xx.length : ox,
+           startDOM: (rx ? xx.children[rx - 1].dom.nextSibling : null) || xx.dom.firstChild,
+           endDOM: Bx < xx.children.length && Bx >= 0 ? xx.children[Bx].dom : null
+         }
+       }
+       return xx.isText() ? {
+         from: Kx,
+         to: Kx + xx.length,
+         startDOM: xx.dom,
+         endDOM: xx.dom.nextSibling
+       } : null
+     }
+ 
+     function rK(xx, Ex) {
+ ... (169 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6113-L6116` → after: `L9124-L9135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9124-L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9124-L9135) · [Before (L6113-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6113-L6116)

```diff
- 
-       function kE(ff, tf, If) {
-         Jb.assert(Wn(ff) > 0 === Wn(tf) > 0, "Paths must either both be absolute or both be relative");
-         return fE(OE(ff, tf, "boolean" === typeof If && If ? kI : KI, "function" === typeof If ? If : XI))
+       runHandlers(xx, Ex) {
+         let Hx = this.handlers[xx];
+         if (Hx) {
+           for (let xx of Hx.observers) xx(this.view, Ex);
+           for (let xx of Hx.handlers) {
+             if (Ex.defaultPrevented) break;
+             if (xx(this.view, Ex)) {
+               Ex.preventDefault();
+               break
+             }
+           }
+         }
```

#### 319. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6118-L6120` → after: `L9137-L9149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9137-L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9137-L9149) · [Before (L6118-L6120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6118-L6120)

```diff
- 
-       function KE(ff, tf, If) {
-         return Rn(ff) ? BE(tf, ff, tf, If, !1) : ff
+       ensureHandlers(xx) {
+         let Ex = TK(xx),
+           Hx = this.handlers,
+           Kx = this.view.contentDOM;
+         for (let rx in Ex)
+           if ("scroll" != rx) {
+             let xx = !Ex[rx].handlers.length,
+               vx = Hx[rx];
+             vx && xx != !vx.handlers.length && (Kx.removeEventListener(rx, this.handleEvent), vx = null), vx || Kx.addEventListener(rx, this.handleEvent, {
+               passive: xx
+             })
+           } for (let rx in Hx) "scroll" == rx || Ex[rx] || Kx.removeEventListener(rx, this.handleEvent);
+         this.handlers = Ex
```

#### 320. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6122-L6124` → after: `L9151-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9151-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9151-L9155) · [Before (L6122-L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6122-L6124)

```diff
- 
-       function lE(ff, tf, If) {
-         return zE(kE(qn(ff), tf, If))
+       keydown(xx) {
+         if (this.lastKeyCode = xx.keyCode, this.lastKeyTime = Date.now(), 9 == xx.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
+         if (this.tabFocusMode > 0 && 27 != xx.keyCode && PK.indexOf(xx.keyCode) < 0 && (this.tabFocusMode = -1), tx.android && tx.chrome && !xx.synthetic && (13 == xx.keyCode || 8 == xx.keyCode)) return this.view.observer.delayAndroidKey(xx.key, xx.keyCode), !0;
+         let Ex;
+         return !tx.ios || xx.synthetic || xx.altKey || xx.metaKey || xx.shiftKey || !((Ex = pK.find((Ex => Ex.keyCode == xx.keyCode))) && !xx.ctrlKey || hK.indexOf(xx.key) > -1 && xx.ctrlKey) ? (229 != xx.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = Ex  … [truncated]
```

#### 321. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6126-L6134` → after: `L9157-L9159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9157-L9159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9157-L9159) · [Before (L6126-L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6126-L6134)

```diff
- 
-       function BE(ff, tf, If, bf, ef) {
-         const Lf = OE(eE(If, ff), eE(If, tf), KI, bf),
-           nf = Lf[0];
-         if (ef && Rn(nf)) {
-           const ff = nf.charAt(0) === Qn ? "file://" : "file:///";
-           Lf[0] = ff + nf
-         }
-         return fE(Lf)
+       flushIOSKey(xx) {
+         let Ex = this.pendingIOSKey;
+         return !!Ex && (!("Enter" == Ex.key && xx && xx.from < xx.to && /^\S+$/.test(xx.insert.toString())) && (this.pendingIOSKey = void 0, rE(this.view.contentDOM, Ex.key, Ex.keyCode, Ex instanceof KeyboardEvent ? Ex : void 0)))
```

#### 322. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6136-L6144` → after: `L9161-L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9161-L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9161-L9162) · [Before (L6136-L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6136-L6144)

```diff
- 
-       function QE(ff, tf) {
-         for (;;) {
-           const If = tf(ff);
-           if (void 0 !== If) return If;
-           const bf = qn(ff);
-           if (bf === ff) return;
-           ff = bf
-         }
+       ignoreDuringComposition(xx) {
+         return !(!/^key/.test(xx.type) || xx.synthetic) && (this.composing > 0 || !!(tx.safari && !tx.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
```

#### 323. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6146-L6148` → after: `L9164-L9165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9164-L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9164-L9165) · [Before (L6146-L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6146-L6148)

```diff
- 
-       function YE(ff) {
-         return MI(ff, "/node_modules")
+       startMouseSelection(xx) {
+         this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = xx
```

#### 324. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6150-L6160` → after: `L9167-L9168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9167-L9168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9167-L9168) · [Before (L6150-L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6150-L6160)

```diff
- 
-       function AE(ff, tf, If, bf, ef, Lf, nf) {
-         return {
-           code: ff,
-           category: tf,
-           key: If,
-           message: bf,
-           reportsUnnecessary: ef,
-           elidedInCompatabilityPyramid: Lf,
-           reportsDeprecated: nf
-         }
+       update(xx) {
+         this.view.observer.update(xx), this.mouseSelection && this.mouseSelection.update(xx), this.draggedContent && xx.docChanged && (this.draggedContent = this.draggedContent.map(xx.changes)), xx.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
```

#### 325. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L6162-L8287` → after: `L9170-L9171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9170-L9171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9170-L9171) · [Before (L6162-L8287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L6162-L8287)

```diff
-       var SE = {
-         Unterminated_string_literal: AE(1002, 1, "Unterminated_string_literal_1002", "Unterminated string literal."),
-         Identifier_expected: AE(1003, 1, "Identifier_expected_1003", "Identifier expected."),
-         _0_expected: AE(1005, 1, "_0_expected_1005", "'{0}' expected."),
-         A_file_cannot_have_a_reference_to_itself: AE(1006, 1, "A_file_cannot_have_a_reference_to_itself_1006", "A file cannot have a reference to itself."),
-         The_parser_expected_to_find_a_1_to_match_the_0_token_here: AE(1007, 1, "The_parser_expected_to_find_a_1_to_match_the_0_token_here_1007", "The parser expected to find a '{1}' to match the '{0}' token here."),
-         Trailing_comma_not_allowed: AE(1009, 1, "Trailing_comma_not_allowed_1009", "Trailing comma not allowed."),
-         Asterisk_Slash_expected: AE(1010, 1, "Asterisk_Slash_expected_1010", "'*/' expected."),
-         An_element_access_expression_should_take_an_argument: AE(1011, 1, "An_element_access_expression_should_take_an_argument_1011", "An element access expression should take an argument."),
-         Unexpected_token: AE(1012, 1, "Unexpected_token_1012", "Unexpected token."),
-         A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma: AE(1013, 1, "A_rest_parameter_or_binding_pattern_may_not_have_a_trailing_comma_1013", "A rest parameter or binding pattern may not have a trailing comma."),
-         A_rest_parameter_must_be_last_in_a_parameter_list: AE(1014, 1, "A_rest_parameter_must_be_last_in_a_parameter_list_1014", "A rest parameter must be last in a parameter list."),
-         Parameter_cannot_have_question_mark_and_initializer: AE(1015, 1, "Parameter_cannot_have_question_mark_and_initializer_1015", "Parameter cannot have question mark and initializer."),
-         A_required_parameter_cannot_follow_an_optional_parameter: AE(1016, 1, "A_required_parameter_cannot_follow_an_optional_parameter_1016", "A required parameter cannot follow an optional parameter."),
-         An_index_signature_cannot_have_a_rest_parameter: AE(1017, 1, "An_index_signature_cannot_have_a_rest_parameter_1017", "An index signature cannot have a rest parameter."),
-         An_index_signature_parameter_cannot_have_an_accessibility_modifier: AE(1018, 1, "An_index_signature_parameter_cannot_have_an_accessibility_modifier_1018", "An index signature parameter cannot have an accessibility modifier."),
- ... (2110 more removed lines; see GitHub link above)
+       destroy() {
+         this.mouseSelection && this.mouseSelection.destroy()
```

#### 326. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8290-L8475` → after: `L9175-L9180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9175-L9180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9175-L9180) · [Before (L8290-L8475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8290-L8475)

```diff
-       function jE(ff) {
-         return 32 === ff || VE(ff)
-       }
-       var RE = {
-           abstract: 128,
-           accessor: 129,
-           any: 133,
-           as: 130,
-           asserts: 131,
-           assert: 132,
-           bigint: 163,
-           boolean: 136,
-           break: 83,
-           case: 84,
-           catch: 85,
-           class: 86,
- ... (170 more removed lines; see GitHub link above)
+     function cK(xx, Ex) {
+       return (Hx, Kx) => {
+         try {
+           return Ex.call(xx, Kx, Hx)
+         } catch (rx) {
+           LE(Hx.state, rx)
```

#### 327. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8484-L8494` → after: `L9185-L9186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9185-L9186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9185-L9186) · [Before (L8484-L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8484-L8494)

```diff
-       function gE(ff) {
-         const tf = [];
-         return ff.forEach(((ff, If) => {
-           tf[ff] = If
-         })), tf
-       }
-       var pE = gE(yE);
- 
-       function FE(ff) {
-         return pE[ff]
-       }
+     function TK(xx) {
+       let Ex = Object.create(null);
```

#### 328. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8497` → after: `L9189-L9192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9189-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9189-L9192) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8497)

```diff
-         return yE.get(ff)
+         return Ex[xx] || (Ex[xx] = {
+           observers: [],
+           handlers: []
+         })
```

#### 329. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8499-L8502` → after: `L9194-L9259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9194-L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9194-L9259) · [Before (L8499-L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8499-L8502)

```diff
-       var fa = gE(mE);
- 
-       function ta(ff) {
-         return fa[ff]
+       for (let Kx of xx) {
+         let xx = Kx.spec,
+           Ex = xx && xx.plugin.domEventHandlers,
+           rx = xx && xx.plugin.domEventObservers;
+         if (Ex)
+           for (let vx in Ex) {
+             let xx = Ex[vx];
+             xx && Hx(vx).handlers.push(cK(Kx.value, xx))
+           }
+         if (rx)
+           for (let vx in rx) {
+             let xx = rx[vx];
+             xx && Hx(vx).observers.push(cK(Kx.value, xx))
+           }
+       }
+       for (let Kx in YK) Hx(Kx).handlers.push(YK[Kx]);
+ ... (50 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8504-L8506` → after: `L9261-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9261-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9261-L9262) · [Before (L8504-L8506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8504-L8506)

```diff
- 
-       function Ia(ff) {
-         return mE.get(ff)
+       start(xx) {
+         !1 === this.dragging && this.select(xx)
```

#### 331. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8508-L8510` → after: `L9264-L9268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9264-L9268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9264-L9268) · [Before (L8508-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8508-L8510)

```diff
- 
-       function ba(ff) {
-         const tf = [];
+       move(xx) {
+         if (0 == xx.buttons) return this.destroy();
+         if (this.dragging || null == this.dragging && (Ex = this.startEvent, Hx = xx, Math.max(Math.abs(Ex.clientX - Hx.clientX), Math.abs(Ex.clientY - Hx.clientY)) < 10)) return;
+         var Ex, Hx;
+         this.select(this.lastEvent = xx);
```

#### 332. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8512` → after: `L9270-L9387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9270-L9387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9270-L9387) · [Before (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8512)

```diff
-           bf = 0;
+           rx = 0,
+           vx = 0,
+           Bx = 0,
+           ox = this.view.win.innerWidth,
+           fx = this.view.win.innerHeight;
+         this.scrollParents.x && ({
+           left: vx,
+           right: ox
+         } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
+           top: Bx,
+           bottom: fx
+         } = this.scrollParents.y.getBoundingClientRect());
+         let cx = oH(this.view);
+         xx.clientX - cx.left <= vx + 6 ? Kx = -ZK(vx - xx.clientX) : xx.clientX + cx.right >= ox - 6 && (Kx = ZK(xx.clientX - ox)), xx.clientY - cx.top <= Bx + 6 ? rx = -ZK(Bx - xx.clientY) : xx.clientY + cx.bottom >= fx - 6 && (rx = ZK(xx.clientY - fx)), this.setScrollSpeed(Kx,  … [truncated]
+       }
+       up(xx) {
+ ... (102 more added lines; see GitHub link above)
```

#### 333. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8514-L8522` → after: `L9389-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9389-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9389-L9582) · [Before (L8514-L8522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8514-L8522)

```diff
-           const ef = ff.charCodeAt(If);
-           switch (If++, ef) {
-             case 13:
-               10 === ff.charCodeAt(If) && If++;
-             case 10:
-               tf.push(bf), bf = If;
-               break;
-             default:
-               ef > 127 && za(ef) && (tf.push(bf), bf = If)
+           let xx = (0, Kx.ib)(vx.text, fx);
+           if (rx(vx.text.slice(fx, xx)) != cx) break;
+           fx = xx
+         }
+         return Kx.o.range(ox + vx.from, fx + vx.from)
+       }(xx.state, Ex, Hx);
+       {
+         let rx = xx.docView.lineAt(Ex, Hx),
+           vx = xx.state.doc.lineAt(rx ? rx.posAtEnd : Ex),
+           Bx = rx ? rx.posAtStart : vx.from,
+           ox = rx ? rx.posAtEnd : vx.to;
+         return ox < xx.state.doc.length && ox == vx.to && ox++, Kx.o.range(Bx, ox)
+       }
+     }
+     SK.scroll = xx => {
+       xx.inputState.lastScrollTop = xx.scrollDOM.scrollTop, xx.inputState.lastScrollLeft = xx.scrollDOM.scrollLeft
+ ... (178 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8527-L8529` → after: `L9659-L9665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9659-L9665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9659-L9665) · [Before (L8527-L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8527-L8529)

```diff
- 
-       function ea(ff, tf, If, bf) {
-         return ff.getPositionOfLineAndCharacter ? ff.getPositionOfLineAndCharacter(tf, If, bf) : La(na(ff), tf, If, ff.text, bf)
+       let rx;
+       if (tx.chrome && tx.android && (rx = pK.find((xx => xx.inputType == Ex.inputType))) && (xx.observer.delayAndroidKey(rx.key, rx.keyCode), "Backspace" == rx.key || "Delete" == rx.key)) {
+         let Ex = (null === (Kx = window.visualViewport) || void 0 === Kx ? void 0 : Kx.height) || 0;
+         setTimeout((() => {
+           var Hx;
+           ((null === (Hx = window.visualViewport) || void 0 === Hx ? void 0 : Hx.height) || 0) > Ex + 10 && xx.hasFocus && (xx.contentDOM.blur(), xx.focus())
+         }), 100)
```

#### 335. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8532-L8535` → after: `L9673-L9678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9673-L9678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9673-L9678) · [Before (L8532-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8532-L8535)

```diff
-       function La(ff, tf, If, bf, ef) {
-         (tf < 0 || tf >= ff.length) && (ef ? tf = tf < 0 ? 0 : tf >= ff.length ? ff.length - 1 : tf : Jb.fail(`Bad line number. Line: ${tf}, lineStarts.length: ${ff.length} , line map is correct? ${void 0!==bf?nt(ff,ba(bf)):"unknown"}`));
-         const Lf = ff[tf] + If;
-         return ef ? Lf > ff[tf + 1] ? ff[tf + 1] : "string" === typeof bf && Lf > bf.length ? bf.length : Lf : (tf < ff.length - 1 ? Jb.assert(Lf < ff[tf + 1]) : void 0 !== bf && Jb.assert(Lf <= bf.length), Lf)
+     function IK() {
+       VK = !1
+     }
+     class lK {
+       constructor(xx) {
+         this.lineWrapping = xx, this.doc = Kx.R.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
```

#### 336. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8537-L8539` → after: `L9680-L9682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9680-L9682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9680-L9682) · [Before (L8537-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8537-L8539)

```diff
- 
-       function na(ff) {
-         return ff.lineMap || (ff.lineMap = ba(ff.text))
+       heightForGap(xx, Ex) {
+         let Hx = this.doc.lineAt(Ex).number - this.doc.lineAt(xx).number + 1;
+         return this.lineWrapping && (Hx += Math.max(0, Math.ceil((Ex - xx - Hx * this.lineLength * .5) / this.lineLength))), this.lineHeight * Hx
```

#### 337. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8541-L8546` → after: `L9684-L9698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9684-L9698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9684-L9698) · [Before (L8541-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8541-L8546)

```diff
- 
-       function Ea(ff, tf) {
-         const If = aa(ff, tf);
-         return {
-           line: If,
-           character: tf - ff[If]
+       heightForLine(xx) {
+         if (!this.lineWrapping) return this.lineHeight;
+         return (1 + Math.max(0, Math.ceil((xx - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
+       }
+       setDoc(xx) {
+         return this.doc = xx, this
+       }
+       mustRefreshForWrapping(xx) {
+         return gK.indexOf(xx) > -1 != this.lineWrapping
+       }
+       mustRefreshForHeights(xx) {
+         let Ex = !1;
+         for (let Hx = 0; Hx < xx.length; Hx++) {
+           let Kx = xx[Hx];
+           Kx < 0 ? Hx++ : this.heightSamples[Math.floor(10 * Kx)] || (Ex = !0, this.heightSamples[Math.floor(10 * Kx)] = !0)
```

#### 338. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8549-L8552` → after: `L9702-L9712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9702-L9712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9702-L9712) · [Before (L8549-L8552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8549-L8552)

```diff
- 
-       function aa(ff, tf, If) {
-         let bf = At(ff, tf, XI, BI, If);
-         return bf < 0 && (bf = ~bf - 1, Jb.assert(-1 !== bf, "position cannot precede the beginning of the file")), bf
+       refresh(xx, Ex, Hx, Kx, rx, vx) {
+         let Bx = gK.indexOf(xx) > -1,
+           ox = Math.abs(Ex - this.lineHeight) > .3 || this.lineWrapping != Bx || Math.abs(Hx - this.charWidth) > .1;
+         if (this.lineWrapping = Bx, this.lineHeight = Ex, this.charWidth = Hx, this.textHeight = Kx, this.lineLength = rx, ox) {
+           this.heightSamples = {};
+           for (let xx = 0; xx < vx.length; xx++) {
+             let Ex = vx[xx];
+             Ex < 0 ? xx++ : this.heightSamples[Math.floor(10 * Ex)] = !0
+           }
+         }
+         return ox
```

#### 339. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8554-L8563` → after: `L9714-L9717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9714-L9717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9714-L9717) · [Before (L8554-L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8554-L8563)

```diff
- 
-       function da(ff, tf, If) {
-         if (tf === If) return 0;
-         const bf = na(ff),
-           ef = Math.min(tf, If),
-           Lf = ef === If,
-           nf = Lf ? tf : If,
-           Ef = aa(bf, ef),
-           af = aa(bf, nf, Ef);
-         return Lf ? Ef - af : af - Ef
+     }
+     class yK {
+       constructor(xx, Ex) {
+         this.from = xx, this.heights = Ex, this.index = 0
```

#### 340. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8565-L8567` → after: `L9719-L9720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9719-L9720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9719-L9720) · [Before (L8565-L8567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8565-L8567)

```diff
- 
-       function ca(ff, tf) {
-         return Ea(na(ff), tf)
+       get more() {
+         return this.index < this.heights.length
```

#### 341. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8569-L8571` → after: `L9722-L9725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9722-L9725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9722-L9725) · [Before (L8569-L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8569-L8571)

```diff
- 
-       function sa(ff) {
-         return Da(ff) || za(ff)
+     }
+     class UK {
+       constructor(xx, Ex, Hx, Kx, rx) {
+         this.from = xx, this.length = Ex, this.top = Hx, this.height = Kx, this._content = rx
```

#### 342. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8573-L8575` → after: `L9727-L9728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9727-L9728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9727-L9728) · [Before (L8573-L8575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8573-L8575)

```diff
- 
-       function Da(ff) {
-         return 32 === ff || 9 === ff || 11 === ff || 12 === ff || 160 === ff || 133 === ff || 5760 === ff || ff >= 8192 && ff <= 8203 || 8239 === ff || 8287 === ff || 12288 === ff || 65279 === ff
+       get type() {
+         return "number" == typeof this._content ? Fx.Text : Array.isArray(this._content) ? this._content : this._content.type
```

#### 343. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8577-L8579` → after: `L9730-L9731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9730-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9730-L9731) · [Before (L8577-L8579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8577-L8579)

```diff
- 
-       function za(ff) {
-         return 10 === ff || 13 === ff || 8232 === ff || 8233 === ff
+       get to() {
+         return this.from + this.length
```

#### 344. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8581-L8583` → after: `L9733-L9734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9733-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9733-L9734) · [Before (L8581-L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8581-L8583)

```diff
- 
-       function ua(ff) {
-         return ff >= 48 && ff <= 57
+       get bottom() {
+         return this.top + this.height
```

#### 345. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8585-L8587` → after: `L9736-L9737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9736-L9737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9736-L9737) · [Before (L8585-L8587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8585-L8587)

```diff
- 
-       function Xa(ff) {
-         return ua(ff) || ff >= 65 && ff <= 70 || ff >= 97 && ff <= 102
+       get widget() {
+         return this._content instanceof Vx ? this._content.widget : null
```

#### 346. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8589-L8591` → after: `L9739-L9740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9739-L9740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9739-L9740) · [Before (L8589-L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8589-L8591)

```diff
- 
-       function oa(ff) {
-         return ff >= 65 && ff <= 90 || ff >= 97 && ff <= 122
+       get widgetLineBreaks() {
+         return "number" == typeof this._content ? this._content : 0
```

#### 347. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8593-L8595` → after: `L9742-L9744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9742-L9744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9742-L9744) · [Before (L8593-L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8593-L8595)

```diff
- 
-       function Ca(ff) {
-         return oa(ff) || ua(ff) || 95 === ff
+       join(xx) {
+         let Ex = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(xx._content) ? xx._content : [xx]);
+         return new UK(this.from, this.length + xx.length, this.top, this.height + xx.height, Ex)
```

#### 348. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8597-L8599` → after: `L9746-L9754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9746-L9754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9746-L9754) · [Before (L8597-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8597-L8599)

```diff
- 
-       function wa(ff) {
-         return ff >= 48 && ff <= 55
+     }
+     var kK = function(xx) {
+       return xx[xx.ByPos = 0] = "ByPos", xx[xx.ByHeight = 1] = "ByHeight", xx[xx.ByPosNoHeight = 2] = "ByPosNoHeight", xx
+     }(kK || (kK = {}));
+     const MK = .001;
+     class JK {
+       constructor(xx, Ex) {
+         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.length = xx, this.height = Ex, this.flags = Hx
```

#### 349. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8601-L8620` → after: `L9756-L9817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9756-L9817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9756-L9817) · [Before (L8601-L8620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8601-L8620)

```diff
- 
-       function Ua(ff, tf) {
-         const If = ff.charCodeAt(tf);
-         switch (If) {
-           case 13:
-           case 10:
-           case 9:
-           case 11:
-           case 12:
-           case 32:
-           case 47:
-           case 60:
-           case 124:
-           case 61:
-           case 62:
-             return !0;
- ... (4 more removed lines; see GitHub link above)
+       get outdated() {
+         return (2 & this.flags) > 0
+       }
+       set outdated(xx) {
+         this.flags = (xx ? 2 : 0) | -3 & this.flags
+       }
+       setHeight(xx) {
+         this.height != xx && (Math.abs(this.height - xx) > MK && (VK = !0), this.height = xx)
+       }
+       replace(xx, Ex, Hx) {
+         return JK.of(Hx)
+       }
+       decomposeLeft(xx, Ex) {
+         Ex.push(this)
+       }
+       decomposeRight(xx, Ex) {
+ ... (46 more added lines; see GitHub link above)
```

#### 350. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8624-L8686` → after: `L9824-L10168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R9824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L9824-L10168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L9824-L10168) · [Before (L8624-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8624-L8686)

```diff
-       function Ja(ff, tf, If, bf, ef) {
-         if (dl(tf)) return tf;
-         let Lf = !1;
-         for (;;) {
-           const nf = ff.charCodeAt(tf);
-           switch (nf) {
-             case 13:
-               10 === ff.charCodeAt(tf + 1) && tf++;
-             case 10:
-               if (tf++, If) return tf;
-               Lf = !!ef;
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
- ... (47 more removed lines; see GitHub link above)
+     function eK(xx, Ex) {
+       return xx == Ex ? xx : (xx.constructor != Ex.constructor && (VK = !0), Ex)
+     }
+     JK.prototype.size = 1;
+     const mK = Xx.replace({});
+     class LK extends JK {
+       constructor(xx, Ex, Hx) {
+         super(xx, Ex), this.deco = Hx, this.spaceAbove = 0
+       }
+       mainBlock(xx, Ex) {
+         return new UK(Ex, this.length, xx + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
+       }
+       blockAt(xx, Ex, Hx, Kx) {
+         return this.spaceAbove && xx < Hx + this.spaceAbove ? new UK(Kx, 0, Hx, this.spaceAbove, mK) : this.mainBlock(Hx, Kx)
+       }
+       lineAt(xx, Ex, Hx, Kx, rx) {
+ ... (329 more added lines; see GitHub link above)
```

#### 351. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8688` → after: `L10170-L10200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10170-L10200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10170-L10200) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8688)

```diff
-           return tf
+           cx = "absolute" == Hx.position || "fixed" == Hx.position ? Ex.offsetParent : Ex.parentNode
+         } else {
+           if (11 != cx.nodeType) break;
+           cx = cx.host
+         } return {
+         left: vx - Hx.left,
+         right: Math.max(vx, Bx) - Hx.left,
+         top: ox - (Hx.top + Ex),
+         bottom: Math.max(ox, fx) - (Hx.top + Ex)
+       }
+     }
+ 
+     function xr(xx, Ex) {
+       let Hx = xx.getBoundingClientRect();
+       return {
+         left: 0,
+ ... (15 more added lines; see GitHub link above)
```

#### 352. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8691-L8699` → after: `L10204-L10256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10204-L10256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10204-L10256) · [Before (L8691-L8699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8691-L8699)

```diff
-       var ra = 7;
- 
-       function Ta(ff, tf) {
-         if (Jb.assert(tf >= 0), 0 === tf || za(ff.charCodeAt(tf - 1))) {
-           const If = ff.charCodeAt(tf);
-           if (tf + ra < ff.length) {
-             for (let bf = 0; bf < ra; bf++)
-               if (ff.charCodeAt(tf + bf) !== If) return !1;
-             return 61 === If || 32 === ff.charCodeAt(tf + ra)
+       draw(xx, Ex) {
+         return Xx.replace({
+           widget: new Hr(this.displaySize * (Ex ? xx.scaleY : xx.scaleX), Ex)
+         }).range(this.from, this.to)
+       }
+     }
+     class Hr extends Dx {
+       constructor(xx, Ex) {
+         super(), this.size = xx, this.vertical = Ex
+       }
+       eq(xx) {
+         return xx.size == this.size && xx.vertical == this.vertical
+       }
+       toDOM() {
+         let xx = document.createElement("div");
+         return this.vertical ? xx.style.height = this.size + "px" : (xx.style.width = this.size + "px", xx.style.height = "2px", xx.style.display = "inline-block"), xx
+ ... (37 more added lines; see GitHub link above)
```

#### 353. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8702` → after: `L10259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10259) · [Before (L8702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8702)

```diff
-         return !1
+         return this.viewports = xx.sort(((xx, Ex) => xx.from - Ex.from)), this.updateScaler()
```

#### 354. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8704-L8715` → after: `L10261-L10332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10261-L10332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10261-L10332) · [Before (L8704-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8704-L8715)

```diff
- 
-       function Oa(ff, tf, If) {
-         If && If(SE.Merge_conflict_marker_encountered, tf, ra);
-         const bf = ff.charCodeAt(tf),
-           ef = ff.length;
-         if (60 === bf || 62 === bf)
-           for (; tf < ef && !za(ff.charCodeAt(tf));) tf++;
-         else
-           for (Jb.assert(124 === bf || 61 === bf); tf < ef;) {
-             const If = ff.charCodeAt(tf);
-             if ((61 === If || 62 === If) && If !== bf && Ta(ff, tf)) break;
-             tf++
+       updateScaler() {
+         let xx = this.scaler;
+         return this.scaler = this.heightMap.height <= 7e6 ? or : new cr(this.heightOracle, this.heightMap, this.viewports), xx.eq(this.scaler) ? 0 : 2
+       }
+       updateViewportLines() {
+         this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (xx => {
+           this.viewportLines.push(Tr(xx, this.scaler))
+         }))
+       }
+       update(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.state = xx.state;
+         let Hx = this.stateDeco;
+         this.stateDeco = fr(this.state);
+         let rx = xx.changedRanges,
+           vx = cH.extendWithRanges(rx, function(xx, Ex, Hx) {
+ ... (56 more added lines; see GitHub link above)
```

#### 355. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8717` → after: `L10334-L10342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10334-L10342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10334-L10342) · [Before (L8717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8717)

```diff
-         return tf
+           Yx > 0 && Sx > 0 ? Tx = Math.max(Yx, Sx) : Yx < 0 && Sx < 0 && (Tx = Math.min(Yx, Sx)), IK();
+           for (let Hx of this.viewports) {
+             let vx = Hx.from == this.viewport.from ? Ex : xx.docView.measureVisibleLineHeights(Hx);
+             this.heightMap = (Bx ? JK.empty().applyChanges(this.stateDeco, Kx.R.empty, this.heightOracle, [new cH(0, 0, 0, xx.state.doc.length)]) : this.heightMap).updateHeight(rx, 0, Bx, new yK(Hx.from, vx))
+           }
+           VK && (cx |= 2)
+         }
+         let ux = !this.viewportIsAppropriate(this.viewport, Tx) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
+         return ux && (2 & cx && (cx |= this.updateScaler()), this.viewport = this.getViewport(Tx, this.scrollTarget), cx |= this.updateForViewport()), (2 & cx || ux) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updat … [truncated]
```

#### 356. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8719-L8722` → after: `L10344-L10345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10344-L10345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10344-L10345) · [Before (L8719-L8722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8719-L8722)

```diff
-       var ka = /^#!.*/;
- 
-       function Ka(ff, tf) {
-         return Jb.assert(0 === tf), ka.test(ff)
+       get visibleTop() {
+         return this.scaler.fromDOM(this.pixelViewport.top)
```

#### 357. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8724-L8726` → after: `L10347-L10348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10347-L10348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10347-L10348) · [Before (L8724-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8724-L8726)

```diff
- 
-       function la(ff, tf) {
-         return tf += ka.exec(ff)[0].length
+       get visibleBottom() {
+         return this.scaler.fromDOM(this.pixelViewport.bottom)
```

#### 358. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8728-L8736` → after: `L10350-L10367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10350-L10367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10350-L10367) · [Before (L8728-L8736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8728-L8736)

```diff
- 
-       function Ba(ff, tf, If, bf, ef, Lf, nf) {
-         let Ef, af, df, sf, Df = !1,
-           zf = bf,
-           uf = nf;
-         if (0 === If) {
-           zf = !0;
-           const ff = Pa(tf);
-           ff && (If = ff.length)
+       getViewport(xx, Ex) {
+         let Hx = .5 - Math.max(-.5, Math.min(.5, xx / 1e3 / 2)),
+           Kx = this.heightMap,
+           rx = this.heightOracle,
+           {
+             visibleTop: vx,
+             visibleBottom: Bx
+           } = this,
+           ox = new rr(Kx.lineAt(vx - 1e3 * Hx, kK.ByHeight, rx, 0, 0).from, Kx.lineAt(Bx + 1e3 * (1 - Hx), kK.ByHeight, rx, 0, 0).to);
+         if (Ex) {
+           let {
+             head: xx
+           } = Ex.range;
+           if (xx < ox.from || xx > ox.to) {
+             let Hx, vx = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
+               Bx = Kx.lineAt(xx, kK.ByPos, rx, 0, 0);
+ ... (2 more added lines; see GitHub link above)
```

#### 359. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8738-L8778` → after: `L10369-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10369-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10369-L10420) · [Before (L8738-L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8738-L8778)

```diff
-         ff: for (; If >= 0 && If < tf.length;) {
-           const nf = tf.charCodeAt(If);
-           switch (nf) {
-             case 13:
-               10 === tf.charCodeAt(If + 1) && If++;
-             case 10:
-               if (If++, bf) break ff;
-               zf = !0, Df && (sf = !0);
-               continue;
-             case 9:
-             case 11:
-             case 12:
-             case 32:
-               If++;
-               continue;
-             case 47:
- ... (25 more removed lines; see GitHub link above)
+         return ox
+       }
+       mapViewport(xx, Ex) {
+         let Hx = Ex.mapPos(xx.from, -1),
+           Kx = Ex.mapPos(xx.to, 1);
+         return new rr(this.heightMap.lineAt(Hx, kK.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(Kx, kK.ByPos, this.heightOracle, 0, 0).to)
+       }
+       viewportIsAppropriate(xx) {
+         let {
+           from: Ex,
+           to: Hx
+         } = xx, Kx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         if (!this.inView) return !0;
+         let {
+           top: rx
+         } = this.heightMap.lineAt(Ex, kK.ByPos, this.heightOracle, 0, 0), {
+ ... (36 more added lines; see GitHub link above)
```

#### 360. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8780-L8784` → after: `L10422-L10447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10422-L10447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10422-L10447) · [Before (L8780-L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8780-L8784)

```diff
-               break ff;
-             default:
-               if (nf > 127 && sa(nf)) {
-                 Df && za(nf) && (sf = !0), If++;
-                 continue
+               let xx = this.gapSize(cx, rx, Bx, Tx);
+               Px = new Er(rx, Bx, xx, Hx || xx < 2e6 ? xx : 2e6)
+             }
+             ox.push(Px)
+           },
+           cx = Ex => {
+             if (Ex.length < Bx || Ex.type != Fx.Text) return;
+             let vx = function(xx, Ex, Hx) {
+               let rx = [],
+                 vx = xx,
+                 Bx = 0;
+               Kx.D.spans(Hx, xx, Ex, {
+                 span() {},
+                 point(xx, Ex) {
+                   xx > vx && (rx.push({
+                     from: vx,
+ ... (10 more added lines; see GitHub link above)
```

#### 361. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8786-L8789` → after: `L10449-L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10449-L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10449-L10478) · [Before (L8786-L8789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8786-L8789)

```diff
-               break ff
-           }
-         }
-         return Df && (uf = ef(Ef, af, df, sf, Lf, uf)), uf
+             }(Ex.from, Ex.to, this.stateDeco);
+             if (vx.total < Bx) return;
+             let ox, cx, Tx = this.scrollTarget ? this.scrollTarget.range.head : null;
+             if (Hx) {
+               let xx, Hx, Kx = rx / this.heightOracle.lineLength * this.heightOracle.lineHeight;
+               if (null != Tx) {
+                 let rx = Br(vx, Tx),
+                   Bx = ((this.visibleBottom - this.visibleTop) / 2 + Kx) / Ex.height;
+                 xx = rx - Bx, Hx = rx + Bx
+               } else xx = (this.visibleTop - Ex.top - Kx) / Ex.height, Hx = (this.visibleBottom - Ex.top + Kx) / Ex.height;
+               ox = vr(vx, xx), cx = vr(vx, Hx)
+             } else {
+               let Hx = vx.total * this.heightOracle.charWidth,
+                 Kx = rx * this.heightOracle.charWidth,
+                 Bx = 0;
+               if (Hx > 2e6)
+ ... (14 more added lines; see GitHub link above)
```

#### 362. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8791-L8793` → after: `L10480-L10482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10480-L10482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10480-L10482) · [Before (L8791-L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8791-L8793)

```diff
- 
-       function Qa(ff, tf, If, bf) {
-         return Ba(!1, ff, tf, !1, If, bf)
+       gapSize(xx, Ex, Hx, Kx) {
+         let rx = Br(Kx, Hx) - Br(Kx, Ex);
+         return this.heightOracle.lineWrapping ? xx.height * rx : Kx.total * this.heightOracle.charWidth * rx
```

#### 363. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8795-L8797` → after: `L10484-L10485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10484-L10485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10484-L10485) · [Before (L8795-L8797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8795-L8797)

```diff
- 
-       function Ya(ff, tf, If, bf) {
-         return Ba(!1, ff, tf, !0, If, bf)
+       updateLineGaps(xx) {
+         Er.same(xx, this.lineGaps) || (this.lineGaps = xx, this.lineGapDeco = Xx.set(xx.map((xx => xx.draw(this, this.heightOracle.lineWrapping)))))
```

#### 364. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8799-L8801` → after: `L10487-L10508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10487-L10508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10487-L10508) · [Before (L8799-L8801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8799-L8801)

```diff
- 
-       function Aa(ff, tf, If, bf, ef) {
-         return Ba(!0, ff, tf, !1, If, bf, ef)
+       computeVisibleRanges(xx) {
+         let Ex = this.stateDeco;
+         this.lineGaps.length && (Ex = Ex.concat(this.lineGapDeco));
+         let Hx = [];
+         Kx.D.spans(Ex, this.viewport.from, this.viewport.to, {
+           span(xx, Ex) {
+             Hx.push({
+               from: xx,
+               to: Ex
+             })
+           },
+           point() {}
+         }, 20);
+         let rx = 0;
+         if (Hx.length != this.crx.length) rx = 12;
+         else
+ ... (6 more added lines; see GitHub link above)
```

#### 365. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8803-L8805` → after: `L10510-L10511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10510-L10511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10510-L10511) · [Before (L8803-L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8803-L8805)

```diff
- 
-       function Sa(ff, tf, If, bf, ef) {
-         return Ba(!0, ff, tf, !0, If, bf, ef)
+       lineBlockAt(xx) {
+         return xx >= this.viewport.from && xx <= this.viewport.to && this.viewportLines.find((Ex => Ex.from <= xx && Ex.to >= xx)) || Tr(this.heightMap.lineAt(xx, kK.ByPos, this.heightOracle, 0, 0), this.scaler)
```

#### 366. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8807-L8815` → after: `L10513-L10514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10513-L10514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10513-L10514) · [Before (L8807-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8807-L8815)

```diff
- 
-       function Va(ff, tf, If, bf, ef) {
-         let Lf = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : [];
-         return Lf.push({
-           kind: If,
-           pos: ff,
-           end: tf,
-           hasTrailingNewLine: bf
-         }), Lf
+       lineBlockAtHeight(xx) {
+         return xx >= this.viewportLines[0].top && xx <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((Ex => Ex.top <= xx && Ex.bottom >= xx)) || Tr(this.heightMap.lineAt(this.scaler.fromDOM(xx), kK.ByHeight, this.heightOracle, 0, 0), this.sc … [truncated]
```

#### 367. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8817-L8819` → after: `L10516-L10517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10516-L10517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10516-L10517) · [Before (L8817-L8819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8817-L8819)

```diff
- 
-       function ja(ff, tf) {
-         return Aa(ff, tf, Va, void 0, void 0)
+       getScrollOffset() {
+         return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
```

#### 368. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8821-L8823` → after: `L10519-L10521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10519-L10521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10519-L10521) · [Before (L8821-L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8821-L8823)

```diff
- 
-       function Ra(ff, tf) {
-         return Sa(ff, tf, Va, void 0, void 0)
+       scrollAnchorAt(xx) {
+         let Ex = this.lineBlockAtHeight(xx + 8);
+         return Ex.from >= this.viewport.from || this.viewportLines[0].top - xx > 200 ? Ex : this.viewportLines[0]
```

#### 369. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8825-L8828` → after: `L10523-L10524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10523-L10524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10523-L10524) · [Before (L8825-L8828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8825-L8828)

```diff
- 
-       function Pa(ff) {
-         const tf = ka.exec(ff);
-         if (tf) return tf[0]
+       elementAtHeight(xx) {
+         return Tr(this.heightMap.blockAt(this.scaler.fromDOM(xx), this.heightOracle, 0, 0), this.scaler)
```

#### 370. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8830-L8832` → after: `L10526-L10527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10526-L10527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10526-L10527) · [Before (L8830-L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8830-L8832)

```diff
- 
-       function ya(ff, tf) {
-         return oa(ff) || 36 === ff || 95 === ff || ff > 127 && qE(ff, tf)
+       get docHeight() {
+         return this.scaler.toDOM(this.heightMap.height)
```

#### 371. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8834-L8838` → after: `L10529-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10529-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10529-L10530) · [Before (L8834-L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8834-L8838)

```diff
- 
-       function ma(ff, tf, If) {
-         return Ca(ff) || 36 === ff || 1 === If && (45 === ff || 58 === ff) || ff > 127 && function(ff, tf) {
-           return WE(ff, tf >= 2 ? ZE : NE)
-         }(ff, tf)
+       get contentHeight() {
+         return this.docHeight + this.paddingTop + this.paddingBottom
```

#### 372. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8840-L8846` → after: `L10532-L10535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10532-L10535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10532-L10535) · [Before (L8840-L8846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8840-L8846)

```diff
- 
-       function ha(ff, tf, If) {
-         let bf = Na(ff, 0);
-         if (!ya(bf, tf)) return !1;
-         for (let ef = Ga(bf); ef < ff.length; ef += Ga(bf))
-           if (!ma(bf = Na(ff, ef), tf, If)) return !1;
-         return !0
+     }
+     class rr {
+       constructor(xx, Ex) {
+         this.from = xx, this.to = Ex
```

#### 373. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8849-L8854` → after: `L10539-L10588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10539-L10588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10539-L10588) · [Before (L8849-L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8849-L8854)

```diff
-       function va(ff, tf) {
-         let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           bf = arguments.length > 4 ? arguments[4] : void 0,
-           ef = arguments.length > 5 ? arguments[5] : void 0;
-         var Lf, nf, Ef, af, df, sf, Df, uf, Xf = arguments.length > 3 ? arguments[3] : void 0,
-           of = 0,
+     function vr(xx, Ex) {
+       let {
+         total: Hx,
+         Ph: Kx
+       } = xx;
+       if (Ex <= 0) return Kx[0].from;
+       if (Ex >= 1) return Kx[Kx.length - 1].to;
+       let rx = Math.floor(Hx * Ex);
+       for (let vx = 0;; vx++) {
+         let {
+           from: xx,
+           to: Ex
+         } = Kx[vx], Hx = Ex - xx;
+         if (rx <= Hx) return xx + rx;
+         rx -= Hx
+       }
+ ... (34 more added lines; see GitHub link above)
```

#### 374. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L8857-L9232` → after: `L10591-L10646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10591-L10646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10591-L10646) · [Before (L8857-L9232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L8857-L9232)

```diff
-         ft(Xf, ef, arguments.length > 6 ? arguments[6] : void 0);
-         var Uf = {
-           getTokenFullStart: () => Ef,
-           getStartPos: () => Ef,
-           getTokenEnd: () => Lf,
-           getTextPos: () => Lf,
-           getToken: () => df,
-           getTokenStart: () => af,
-           getTokenPos: () => af,
-           getTokenText: () => Xf.substring(af, Lf),
-           getTokenValue: () => sf,
-           hasUnicodeEscape: () => 0 !== (1024 & Df),
-           hasExtendedUnicodeEscape: () => 0 !== (8 & Df),
-           hasPrecedingLineBreak: () => 0 !== (1 & Df),
-           hasPrecedingJSDocComment: () => 0 !== (2 & Df),
-           hasPrecedingJSDocLeadingAsterisks: () => 0 !== (32768 & Df),
- ... (360 more removed lines; see GitHub link above)
+         this.viewports = Hx.map((Hx => {
+           let {
+             from: rx,
+             to: vx
+           } = Hx, Bx = Ex.lineAt(rx, kK.ByPos, xx, 0, 0).top, ox = Ex.lineAt(vx, kK.ByPos, xx, 0, 0).bottom;
+           return Kx += ox - Bx, {
+             from: rx,
+             to: vx,
+             top: Bx,
+             bottom: ox,
+             domTop: 0,
+             domBottom: 0
+           }
+         })), this.scale = (7e6 - Kx) / (Ex.height - Kx);
+         for (let Bx of this.viewports) Bx.domTop = vx + (Bx.top - rx) * this.scale, vx = Bx.domBottom = Bx.domTop + (Bx.bottom - Bx.top), rx = Bx.bottom
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 375. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9234-L9577` → after: `L10648-L10796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R10648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L10648-L10796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L10648-L10796) · [Before (L9234-L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9234-L9577)

```diff
-                     function hf(ff) {
-                       let tf = Uf;
-                       for (;;) {
-                         let If = Of(Lf);
-                         if (Pf(If)) break;
-                         switch (If) {
-                           case 45:
-                             45 === Of(++Lf) ? (Lf++, 3 !== ff && kf(SE.Operators_must_not_be_mixed_within_a_character_class_Wrap_it_in_a_nested_class_instead, Lf - 2, 2)) : kf(SE.Operators_must_not_be_mixed_within_a_character_class_Wrap_it_in_a_nested_class_instead, Lf - 1, 1);
-                             break;
-                           case 38:
-                             38 === Of(++Lf) ? (Lf++, 2 !== ff && kf(SE.Operators_must_not_be_mixed_within_a_character_class_Wrap_it_in_a_nested_class_instead, Lf - 2, 2), 38 === Of(Lf) && (kf(SE.Unexpected_0_Did_you_mean_to_escape_it_with_backslash, Lf, 1, String.fromCharCode(If) … [truncated]
-                             break;
-                           default:
-                             switch (ff) {
-                               case 3:
-                                 kf(SE._0_expected, Lf, 0, "--");
- ... (328 more removed lines; see GitHub link above)
+     function Sr(xx, Ex, Hx) {
+       return new rx.b(Ex, {
+         finish: Ex => /&/.test(Ex) ? Ex.replace(/&\w*/, (Ex => {
+           if ("&" == Ex) return xx;
+           if (!Hx || !Hx[Ex]) throw new RangeError(`Unsupported selector: ${Ex}`);
+           return Hx[Ex]
+         })) : xx + " " + Ex
+       })
+     }
+     const dr = Sr("." + Pr, {
+         "&": {
+           position: "relative !important",
+           boxSizing: "border-box",
+           "&.cm-focused": {
+             outline: "1px dotted #212121"
+           },
+ ... (133 more added lines; see GitHub link above)
```

#### 376. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9580-L9591` → after: `L11018-L11037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11018-L11037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11018-L11037) · [Before (L9580-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9580-L9591)

```diff
- 
-         function Kf() {
-           let ff = Lf,
-             tf = !1,
-             If = !1,
-             bf = "";
-           for (;;) {
-             const ef = Tf(Lf);
-             if (95 !== ef) {
-               if (!ua(ef)) break;
-               tf = !0, If = !1, Lf++
-             } else Df |= 512, tf ? (tf = !1, If = !0, bf += Xf.substring(ff, Lf)) : (Df |= 16384, kf(If ? SE.Multiple_consecutive_numeric_separators_are_not_permitted : SE.Numeric_separators_are_not_allowed_here, Lf, 1)), ff = ++Lf
+       }
+       onSelectionChange(xx) {
+         let Ex = this.selectionChanged;
+         if (!this.readSelectionRange() || this.delayedAndroidKey) return;
+         let {
+           view: Hx
+         } = this, Kx = this.selectionRange;
+         if (Hx.state.facet(OE) ? Hx.root.activeElement != this.dom : !Mx(this.dom, Kx)) return;
+         let rx = Kx.anchorNode && Hx.docView.tile.nearest(Kx.anchorNode);
+         rx && rx.isWidget() && rx.widget.ignoreEvent(xx) ? Ex || (this.selectionChanged = !1) : (tx.ie && tx.ie_version <= 11 || tx.android && tx.chrome) && !Hx.state.selection.main.empty && Kx.focusNode && ex(Kx.focusNode, Kx.focusOffset, Kx.anchorNode, Kx.anchorOffset) ? this.f … [truncated]
+       }
+       readSelectionRange() {
+         let {
+           view: xx
+         } = this, Ex = Ux(xx.root);
+         if (!Ex) return !1;
+ ... (4 more added lines; see GitHub link above)
```

#### 377. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9593-L9594` → after: `L11039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11039) · [Before (L9593-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9593-L9594)

```diff
-           return 95 === Tf(Lf - 1) && (Df |= 16384, kf(SE.Numeric_separators_are_not_allowed_here, Lf - 1, 1)), bf + Xf.substring(ff, Lf)
-         }
+           let Hx = null;
```

#### 378. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9596-L9600` → after: `L11041-L11052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11041-L11052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11041-L11052) · [Before (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9596-L9600)

```diff
-         function lf() {
-           let ff, tf, If, bf = Lf;
-           if (48 === Tf(Lf))
-             if (95 === Tf(++Lf)) Df |= 16896, kf(SE.Numeric_separators_are_not_allowed_here, Lf, 1), Lf--, ff = Kf();
-             else if (Qf()) {
+           function Kx(xx) {
+             xx.preventDefault(), xx.stopImmediatePropagation(), Hx = xx.getTargetRanges()[0]
+           }
+           return xx.contentDOM.addEventListener("beforeinput", Kx, !0), xx.dom.ownerDocument.execCommand("indent"), xx.contentDOM.removeEventListener("beforeinput", Kx, !0), Hx ? tr(xx, Hx) : null
+         }(this.view, Ex) || Ex;
+         if (!Hx || this.selectionRange.eq(Hx)) return !1;
+         let Kx = Mx(this.dom, Hx);
+         return Kx && !this.selectionChanged && xx.inputState.lastFocusTime > Date.now() - 200 && xx.inputState.lastTouchTime < Date.now() - 300 && function(xx, Ex) {
+           let Hx = Ex.focusNode,
+             Kx = Ex.focusOffset;
+           if (!Hx || Ex.anchorNode != Hx || Ex.anchorOffset != Kx) return !1;
+           for (Kx = Math.min(Kx, Wx(Hx));;)
```

#### 379. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9602-L9605` → after: `L11054-L11059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11054-L11059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11054-L11059) · [Before (L9602-L9605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9602-L9605)

```diff
-               sf = "" + parseInt(sf, 8), Df |= 32;
-               const ff = 41 === df,
-                 tf = (ff ? "-" : "") + "0o" + (+sf).toString(8);
-               return ff && bf--, kf(SE.Octal_literals_are_not_allowed_Use_the_syntax_0, bf, Lf - bf, tf), 9
+               if (1 != Hx.nodeType) return !1;
+               let xx = Hx.childNodes[Kx - 1];
+               "false" == xx.contentEditable ? Kx-- : (Hx = xx, Kx = Wx(Hx))
+             } else {
+               if (Hx == xx) return !0;
+               Kx = mx(Hx), Hx = Hx.parentNode
```

#### 380. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9607-L9640` → after: `L11061-L11080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11061-L11080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11061-L11080) · [Before (L9607-L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9607-L9640)

```diff
-             ff = "0"
-           } else Df |= 8192, ff = "" + +sf;
-           else ff = Kf();
-           46 === Tf(Lf) && (Lf++, tf = Kf());
-           let ef, nf = Lf;
-           if (69 === Tf(Lf) || 101 === Tf(Lf)) {
-             Lf++, Df |= 16, 43 !== Tf(Lf) && 45 !== Tf(Lf) || Lf++;
-             const ff = Lf,
-               tf = Kf();
-             tf ? (If = Xf.substring(nf, ff) + tf, nf = Lf) : kf(SE.Digit_expected)
-           }
-           if (512 & Df ? (ef = ff, tf && (ef += "." + tf), If && (ef += If)) : ef = Xf.substring(bf, nf), 8192 & Df) return kf(SE.Decimals_with_leading_zeros_are_not_allowed, bf, nf - bf), sf = "" + +ef, 9;
-           if (void 0 !== tf || 16 & Df) return Bf(bf, void 0 === tf && !!(16 & Df)), sf = "" + +ef, 9;
-           {
-             sf = ef;
-             const ff = Nf();
- ... (18 more removed lines; see GitHub link above)
+         }(this.dom, Hx) ? (this.view.inputState.lastFocusTime = 0, xx.docView.updateSelection(), !1) : (this.selectionRange.setRange(Hx), Kx && (this.selectionChanged = !0), !0)
+       }
+       setSelectionRange(xx, Ex) {
+         this.selectionRange.set(xx.node, xx.offset, Ex.node, Ex.offset), this.selectionChanged = !1
+       }
+       clearSelectionRange() {
+         this.selectionRange.set(null, 0, null, 0)
+       }
+       listenForScroll() {
+         this.parentCheck = -1;
+         let xx = 0,
+           Ex = null;
+         for (let Hx = this.dom; Hx;)
+           if (1 == Hx.nodeType) !Ex && xx < this.scrollTargets.length && this.scrollTargets[xx] == Hx ? xx++ : Ex || (Ex = this.scrollTargets.slice(0, xx)), Ex && Ex.push(Hx), Hx = Hx.assignedSlot || Hx.parentNode;
+           else {
+             if (11 != Hx.nodeType) break;
+ ... (4 more added lines; see GitHub link above)
```

#### 381. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9642-L9644` → after: `L11082-L11088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11082-L11088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11082-L11088) · [Before (L9642-L9644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9642-L9644)

```diff
- 
-         function Yf(ff, tf) {
-           return Af(ff, !0, tf)
+       }
+       ignore(xx) {
+         if (!this.active) return xx();
+         try {
+           return this.stop(), xx()
+         } finally {
+           this.start(), this.clear()
```

#### 382. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9646-L9657` → after: `L11090-L11106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11090-L11106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11090-L11106) · [Before (L9646-L9657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9646-L9657)

```diff
- 
-         function Af(ff, tf, If) {
-           let bf = [],
-             ef = !1,
-             nf = !1;
-           for (; bf.length < ff || tf;) {
-             let ff = Tf(Lf);
-             if (If && 95 === ff) Df |= 512, ef ? (ef = !1, nf = !0) : kf(nf ? SE.Multiple_consecutive_numeric_separators_are_not_permitted : SE.Numeric_separators_are_not_allowed_here, Lf, 1), Lf++;
-             else {
-               if (ef = If, ff >= 65 && ff <= 70) ff += 32;
-               else if (!(ff >= 48 && ff <= 57 || ff >= 97 && ff <= 102)) break;
-               bf.push(ff), Lf++, nf = !1
+       }
+       start() {
+         this.active || (this.observer.observe(this.dom, Gr), ur && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
+       }
+       stop() {
+         this.active && (this.active = !1, this.observer.disconnect(), ur && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
+       }
+       clear() {
+         this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
+       }
+       delayAndroidKey(xx, Ex) {
+         var Hx;
+         if (!this.delayedAndroidKey) {
+           let xx = () => {
+             let xx = this.delayedAndroidKey;
+             if (xx) {
+ ... (1 more added lines; see GitHub link above)
```

#### 383. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9659-L9660` → after: `L11108-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11108-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11108-L11109) · [Before (L9659-L9660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9659-L9660)

```diff
-           }
-           return bf.length < ff && (bf = []), 95 === Tf(Lf - 1) && kf(SE.Numeric_separators_are_not_allowed_here, Lf - 1, 1), String.fromCharCode(...bf)
+           };
+           this.flushingAndroidKey = this.view.win.requestAnimationFrame(xx)
```

#### 384. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9662-L9686` → after: `L11111-L11143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11111-L11143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11111-L11143) · [Before (L9662-L9686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9662-L9686)

```diff
- 
-         function Sf() {
-           let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const tf = Tf(Lf);
-           let If = "",
-             bf = ++Lf;
-           for (;;) {
-             if (Lf >= nf) {
-               If += Xf.substring(bf, Lf), Df |= 4, kf(SE.Unterminated_string_literal);
-               break
-             }
-             const ef = Tf(Lf);
-             if (ef === tf) {
-               If += Xf.substring(bf, Lf), Lf++;
-               break
-             }
- ... (9 more removed lines; see GitHub link above)
+         this.delayedAndroidKey && "Enter" != xx || (this.delayedAndroidKey = {
+           key: xx,
+           keyCode: Ex,
+           force: this.lastChange < Date.now() - 50 || !!(null === (Hx = this.delayedAndroidKey) || void 0 === Hx ? void 0 : Hx.force)
+         })
+       }
+       clearDelayedAndroidKey() {
+         this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
+       }
+       flushSoon() {
+         this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
+           this.delayedFlush = -1, this.flush()
+         })))
+       }
+       forceFlush() {
+         this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
+ ... (17 more added lines; see GitHub link above)
```

#### 385. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9688-L9709` → after: `L11145-L11148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11145-L11148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11145-L11148) · [Before (L9688-L9709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9688-L9709)

```diff
- 
-         function Vf(ff) {
-           const tf = 96 === Tf(Lf);
-           let If, bf = ++Lf,
-             ef = "";
-           for (;;) {
-             if (Lf >= nf) {
-               ef += Xf.substring(bf, Lf), Df |= 4, kf(SE.Unterminated_template_literal), If = tf ? 15 : 18;
-               break
-             }
-             const Ef = Tf(Lf);
-             if (96 === Ef) {
-               ef += Xf.substring(bf, Lf), Lf++, If = tf ? 15 : 18;
-               break
-             }
-             if (36 === Ef && Lf + 1 < nf && 123 === Tf(Lf + 1)) {
- ... (6 more removed lines; see GitHub link above)
+         return {
+           from: Ex,
+           to: Hx,
+           typeOver: Kx
```

#### 386. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9711-L9782` → after: `L11150-L11183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11150-L11183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11150-L11183) · [Before (L9711-L9782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9711-L9782)

```diff
- 
-         function jf(tf) {
-           const If = Lf;
-           if (++Lf >= nf) return kf(SE.Unexpected_end_of_text), "";
-           const bf = Tf(Lf);
-           switch (Lf++, bf) {
-             case 48:
-               if (Lf >= nf || !ua(Tf(Lf))) return "\0";
-             case 49:
-             case 50:
-             case 51:
-               Lf < nf && wa(Tf(Lf)) && Lf++;
-             case 52:
-             case 53:
-             case 54:
-             case 55:
- ... (56 more removed lines; see GitHub link above)
+       }
+       readChange() {
+         let {
+           from: xx,
+           to: Ex,
+           typeOver: Hx
+         } = this.processRecords(), Kx = this.selectionChanged && Mx(this.dom, this.selectionRange);
+         if (xx < 0 && !Kx) return null;
+         xx > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
+         let rx = new HK(this.view, xx, Ex, Hx);
+         return this.view.docView.domChanged = {
+           newSel: rx.newSel ? rx.newSel.main : null
+         }, rx
+       }
+       flush() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+ ... (18 more added lines; see GitHub link above)
```

#### 387. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9786-L9803` → after: `L11212-L11264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11212-L11264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11212-L11264) · [Before (L9786-L9803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9786-L9803)

```diff
-         function Rf(ff) {
-           const tf = Lf,
-             If = Lf += 3,
-             bf = Yf(1, !1),
-             ef = bf ? parseInt(bf, 16) : -1;
-           let Ef = !1;
-           return ef < 0 ? (ff && kf(SE.Hexadecimal_digit_expected), Ef = !0) : ef > 1114111 && (ff && kf(SE.An_extended_Unicode_escape_value_must_be_between_0x0_and_0x10FFFF_inclusive, If, Lf - If), Ef = !0), Lf >= nf ? (ff && kf(SE.Unexpected_end_of_text), Ef = !0) : 125 === Tf( … [truncated]
-         }
- 
-         function Pf() {
-           if (Lf + 5 < nf && 117 === Tf(Lf + 1)) {
-             const ff = Lf;
-             Lf += 2;
-             const tf = function(ff, tf) {
-               const If = Af(ff, !1, tf);
-               return If ? parseInt(If, 16) : -1
- ... (2 more removed lines; see GitHub link above)
+     function Rr(xx, Ex, Hx) {
+       for (; Ex;) {
+         let Kx = hH.get(Ex);
+         if (Kx && Kx.parent == xx) return Kx;
+         let rx = Ex.parentNode;
+         Ex = rx != xx.dom ? rx : Hx > 0 ? Ex.nextSibling : Ex.previousSibling
+       }
+       return null
+     }
+ 
+     function tr(xx, Ex) {
+       let Hx = Ex.startContainer,
+         Kx = Ex.startOffset,
+         rx = Ex.endContainer,
+         vx = Ex.endOffset,
+         Bx = xx.docView.domAtPos(xx.state.selection.main.anchor, 1);
+ ... (37 more added lines; see GitHub link above)
```

#### 388. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9805-L9814` → after: `L11266-L11285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11266-L11285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11266-L11285) · [Before (L9805-L9814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9805-L9814)

```diff
-           return -1
-         }
- 
-         function yf() {
-           if (117 === Jf(Lf + 1) && 123 === Jf(Lf + 2)) {
-             const ff = Lf;
-             Lf += 3;
-             const tf = Yf(1, !1),
-               If = tf ? parseInt(tf, 16) : -1;
-             return Lf = ff, If
+           let px = {
+             from: Tx.from + ox,
+             to: Tx.toA + ox,
+             insert: Kx.R.of(Hx.text.slice(Tx.from, Tx.toB).split("\n"))
+           };
+           if ((tx.mac || tx.android) && px.from == Bx - 1 && /^\. ?$/.test(Hx.text) && "off" == xx.contentDOM.getAttribute("autocorrect") && (px = {
+               from: ox,
+               to: fx,
+               insert: Kx.R.of([Hx.text.replace(".", " ")])
+             }), this.pendingContextChange = px, !xx.state.readOnly) {
+             let Ex = this.to - this.from + (px.to - px.from + px.insert.length);
+             vK(xx, px, Kx.o.single(this.toEditorPos(Hx.selectionStart, Ex), this.toEditorPos(Hx.selectionEnd, Ex)))
+           }
+           this.pendingContextChange && (this.revertPending(xx.state), this.setSelection(xx.state)), px.from < px.to && !px.insert.length && xx.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(Ex.text.slice(Math.max(0, Hx.updateRangeStart - 1), Math.min(Ex.text.l … [truncated]
+         }, this.handlers.characterboundsupdate = Hx => {
+           let Kx = [],
+ ... (4 more added lines; see GitHub link above)
```

#### 389. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9816-L9829` → after: `L11287-L11302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11287-L11302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11287-L11302) · [Before (L9816-L9829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9816-L9829)

```diff
-           return -1
-         }
- 
-         function mf() {
-           let tf = "",
-             If = Lf;
-           for (; Lf < nf;) {
-             let bf = Jf(Lf);
-             if (ma(bf, ff)) Lf += Ga(bf);
-             else {
-               if (92 !== bf) break;
-               if (bf = yf(), bf >= 0 && ma(bf, ff)) {
-                 tf += Rf(!0), If = Lf;
-                 continue
+           Ex.updateCharacterBounds(Hx.rangeStart, Kx)
+         }, this.handlers.textformatupdate = Ex => {
+           let Hx = [];
+           for (let xx of Ex.getTextFormats()) {
+             let Ex = xx.underlineStyle,
+               Kx = xx.underlineThickness;
+             if (!/none/i.test(Ex) && !/none/i.test(Kx)) {
+               let rx = this.toEditorPos(xx.rangeStart),
+                 vx = this.toEditorPos(xx.rangeEnd);
+               if (rx < vx) {
+                 let xx = `text-decoration: underline ${/^[a-z]/.test(Ex)?Ex+" ":"Dashed"==Ex?"dashed ":"Squiggle"==Ex?"wavy ":""}${/thin/i.test(Kx)?1:2}px`;
+                 Hx.push(Xx.mark({
+                   attributes: {
+                     style: xx
+                   }
+                 }).range(rx, vx))
```

#### 390. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9835-L9845` → after: `L11306-L11316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11306-L11316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11306-L11316) · [Before (L9835-L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9835-L9845)

```diff
-           return tf += Xf.substring(If, Lf), tf
-         }
- 
-         function hf() {
-           const ff = sf.length;
-           if (ff >= 2 && ff <= 12) {
-             const ff = sf.charCodeAt(0);
-             if (ff >= 97 && ff <= 122) {
-               const ff = PE.get(sf);
-               if (void 0 !== ff) return df = ff
-             }
+           xx.dispatch({
+             effects: mE.of(Xx.set(Hx))
+           })
+         }, this.handlers.compositionstart = () => {
+           xx.inputState.composing < 0 && (xx.inputState.composing = 0, xx.inputState.compositionFirstChange = !0)
+         }, this.handlers.compositionend = () => {
+           if (xx.inputState.composing = -1, xx.inputState.compositionFirstChange = null, this.composing) {
+             let {
+               drifted: Ex
+             } = this.composing;
+             this.composing = null, Ex && this.reset(xx.state)
```

#### 391. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9847-L9859` → after: `L11318-L11324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11318-L11324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11318-L11324) · [Before (L9847-L9859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9847-L9859)

```diff
-           return df = 80
-         }
- 
-         function vf(ff) {
-           let tf = "",
-             If = !1,
-             bf = !1;
-           for (;;) {
-             const ef = Tf(Lf);
-             if (95 !== ef) {
-               if (If = !0, !ua(ef) || ef - 48 >= ff) break;
-               tf += Xf[Lf], Lf++, bf = !1
-             } else Df |= 512, If ? (If = !1, bf = !0) : kf(bf ? SE.Multiple_consecutive_numeric_separators_are_not_permitted : SE.Numeric_separators_are_not_allowed_here, Lf, 1), Lf++
+         };
+         for (let Hx in this.handlers) Ex.addEventListener(Hx, this.handlers[Hx]);
+         this.measureReq = {
+           read: xx => {
+             this.editContext.updateControlBounds(xx.contentDOM.getBoundingClientRect());
+             let Ex = Ux(xx.root);
+             Ex && Ex.rangeCount && this.editContext.updateSelectionBounds(Ex.getRangeAt(0).getBoundingClientRect())
```

#### 392. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9863-L9868` → after: `L11327-L11337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11327-L11337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11327-L11337) · [Before (L9863-L9868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9863-L9868)

```diff
- 
-         function Nf() {
-           if (110 === Tf(Lf)) return sf += "n", 384 & Df && (sf = Ql(sf) + "n"), Lf++, 10;
-           {
-             const ff = 128 & Df ? parseInt(sf.slice(2), 2) : 256 & Df ? parseInt(sf.slice(2), 8) : +sf;
-             return sf = "" + ff, 9
+       }
+       applyEdits(xx) {
+         let Ex = 0,
+           Hx = !1,
+           Kx = this.pendingContextChange;
+         return xx.changes.iterChanges(((rx, vx, Bx, ox, fx) => {
+           if (Hx) return;
+           let cx = fx.length - (vx - rx);
+           if (Kx && vx >= Kx.to) {
+             if (Kx.from == rx && Kx.to == vx && Kx.insert.eq(fx)) return Kx = this.pendingContextChange = null, Ex += cx, void(this.to += cx);
+             Kx = null, this.revertPending(xx.state)
```

#### 393. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L9870-L10068` → after: `L11339-L11342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11339-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11339-L11342) · [Before (L9870-L10068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L9870-L10068)

```diff
-         }
- 
-         function Gf() {
-           for (Ef = Lf, Df = 0;;) {
-             if (af = Lf, Lf >= nf) return df = 1;
-             const bf = Jf(Lf);
-             if (0 === Lf && 35 === bf && Ka(Xf, Lf)) {
-               if (Lf = la(Xf, Lf), tf) continue;
-               return df = 6
-             }
-             switch (bf) {
-               case 10:
-               case 13:
-                 if (Df |= 1, tf) {
-                   Lf++;
-                   continue
- ... (183 more removed lines; see GitHub link above)
+           if (rx += Ex, (vx += Ex) <= this.from) this.from += cx, this.to += cx;
+           else if (rx < this.to) {
+             if (rx < this.from || vx > this.to || this.to - this.from + fx.length > 3e4) return void(Hx = !0);
+             this.editContext.updateText(this.toContextPos(rx), this.toContextPos(vx), fx.toString()), this.to += cx
```

#### 394. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10070` → after: `L11344-L11447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11344-L11447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11344-L11447) · [Before (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10070)

```diff
-           return 3 !== Cf && 4 !== Cf || 3 !== wf && ME.test(Xf.slice(Ef, Lf))
+           Ex += cx
+         })), Kx && !Hx && this.revertPending(xx.state), !Hx
+       }
+       update(xx) {
+         let Ex = this.pendingContextChange,
+           Hx = xx.startState.selection.main;
+         this.composing && (this.composing.drifted || !xx.changes.touchesRange(Hx.from, Hx.to) && xx.transactions.some((xx => !xx.isUserEvent("input.type") && xx.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = xx.changes.mapP … [truncated]
+       }
+       resetRange(xx) {
+         let {
+           head: Ex
+         } = xx.selection.main;
+         this.from = Math.max(0, Ex - 1e4), this.to = Math.min(xx.doc.length, Ex + 1e4)
+       }
+       reset(xx) {
+         this.resetRange(xx), this.editContext.updateText(0, this.editContext.text.length, xx.doc.sliceString(this.from, this.to)), this.setSelection(xx)
+ ... (88 more added lines; see GitHub link above)
```

#### 395. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10072-L10077` → after: `L11449-L11471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11449-L11471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11449-L11471) · [Before (L10072-L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10072-L10077)

```diff
- 
-         function xf(ff, tf) {
-           let If = ff;
-           if (ya(If, tf)) {
-             for (Lf += Ga(If); Lf < nf && ma(If = Jf(Lf), tf);) Lf += Ga(If);
-             return sf = Xf.substring(af, Lf), 92 === If && (sf += mf()), hf()
+         if (this.destroyed) return void(this.viewState.state = vx);
+         let Bx = this.hasFocus,
+           ox = 0,
+           fx = null;
+         xx.some((xx => xx.annotation(DK))) ? (this.inputState.notifiedFocused = Bx, ox = 1) : Bx != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = Bx, fx = FK(vx, Bx), fx || (ox = 1));
+         let cx = this.observer.delayedAndroidKey,
+           Tx = null;
+         if (cx ? (this.observer.clearDelayedAndroidKey(), Tx = this.observer.readChange(), (Tx && !this.state.doc.eq(vx.doc) || !this.state.selection.eq(vx.selection)) && (Tx = null)) : this.observer.clear(), vx.facet(Kx.p.phrases) != this.state.facet(Kx.p.phrases)) return this.s … [truncated]
+         Ex = TH.create(this, vx, xx), Ex.flags |= ox;
+         let px = this.viewState.scrollTarget;
+         try {
+           this.updateState = 2;
+           for (let Ex of xx) {
+             if (px && (px = px.map(Ex.changes)), Ex.scrollIntoView) {
+               let {
+                 main: xx
+ ... (7 more added lines; see GitHub link above)
```

#### 396. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10080-L10083` → after: `L11477-L11497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11477-L11497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11477-L11497) · [Before (L10080-L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10080-L10083)

```diff
- 
-         function Mf(tf, If) {
-           const bf = hE.get(tf);
-           bf && ff < bf && kf(SE.This_regular_expression_flag_is_only_available_when_targeting_0_or_later, Lf, If, Fk(bf))
+         if (Ex.startState.facet(pr) != Ex.state.facet(pr) && (this.viewState.mustMeasureContent = !0), (Hx || rx || px || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), Hx && this.docViewUpdate(), !Ex.empty)
+           for (let Kx of this.state.facet(gE)) try {
+             Kx(Ex)
+           } catch (hx) {
+             LE(this.state, hx, "update listener")
+           }(fx || Tx) && Promise.resolve().then((() => {
+             fx && this.state == fx.startState && this.dispatch(fx), Tx && !rK(this, Tx) && cx.force && rE(this.contentDOM, cx.key, cx.keyCode)
+           }))
+       }
+       setState(xx) {
+         if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
+         if (this.destroyed) return void(this.viewState.state = xx);
+         this.updateState = 2;
+         let Ex = this.hasFocus;
+         try {
+           for (let xx of this.plugins) xx.destroy(this);
+ ... (5 more added lines; see GitHub link above)
```

#### 397. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10085-L10104` → after: `L11499-L11528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11499-L11528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11499-L11528) · [Before (L10085-L10104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10085-L10104)

```diff
- 
-         function Wf(ff, tf, If, bf) {
-           const ef = function(ff, tf) {
-             const If = tf.exec(ff);
-             if (!If) return;
-             switch (If[1]) {
-               case "ts-expect-error":
-                 return 0;
-               case "ts-ignore":
-                 return 1
-             }
-             return
-           }(tf.trimStart(), If);
-           return void 0 === ef ? ff : ct(ff, {
-             range: {
-               pos: bf,
- ... (4 more removed lines; see GitHub link above)
+         Ex && this.focus(), this.requestMeasure()
+       }
+       updatePlugins(xx) {
+         let Ex = xx.startState.facet(iE),
+           Hx = xx.state.facet(iE);
+         if (Ex != Hx) {
+           let Kx = [];
+           for (let rx of Hx) {
+             let Hx = Ex.indexOf(rx);
+             if (Hx < 0) Kx.push(new NE(rx));
+             else {
+               let Ex = this.plugins[Hx];
+               Ex.mustUpdate = xx, Kx.push(Ex)
+             }
+           }
+           for (let Ex of this.plugins) Ex.mustUpdate != xx && Ex.destroy(this);
+ ... (14 more added lines; see GitHub link above)
```

#### 398. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10106-L10116` → after: `L11530-L11555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11530-L11555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11530-L11555) · [Before (L10106-L10116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10106-L10116)

```diff
- 
-         function qf() {
-           let ff = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-           if (Ef = af = Lf, Lf >= nf) return df = 1;
-           let tf = Tf(Lf);
-           if (60 === tf) return 47 === Tf(Lf + 1) ? (Lf += 2, df = 31) : (Lf++, df = 30);
-           if (123 === tf) return Lf++, df = 19;
-           let If = 0;
-           for (; Lf < nf && (tf = Tf(Lf), 123 !== tf);) {
-             if (60 === tf) {
-               if (Ta(Xf, Lf)) return Lf = Oa(Xf, Lf, kf), df = 7;
+       }
+       measure() {
+         let xx = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this.destroyed) return;
+         if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
+         this.measureScheduled = 0, xx && this.observer.forceFlush();
+         let Ex = null,
+           Hx = this.viewState.scrollParent,
+           Kx = this.viewState.getScrollOffset(),
+           {
+             scrollAnchorPos: rx,
+             scrollAnchorHeight: vx
+           } = this.viewState;
+         Math.abs(Kx - this.viewState.scrollOffset) > 1 && (vx = -1), this.viewState.scrollAnchorHeight = -1;
+         try {
+           for (let xx = 0;; xx++) {
+ ... (10 more added lines; see GitHub link above)
```

#### 399. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10119-L10122` → after: `L11558-L11590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11558-L11590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11558-L11590) · [Before (L10119-L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10119-L10122)

```diff
-             if (62 === tf && kf(SE.Unexpected_token_Did_you_mean_or_gt, Lf, 1), 125 === tf && kf(SE.Unexpected_token_Did_you_mean_or_rbrace, Lf, 1), za(tf) && 0 === If) If = -1;
-             else {
-               if (!ff && za(tf) && If > 0) break;
-               sa(tf) || (If = Lf)
+             let fx = [];
+             4 & ox || ([this.measureRequests, fx] = [fx, this.measureRequests]);
+             let cx = fx.map((xx => {
+                 try {
+                   return xx.read(this)
+                 } catch (Ex) {
+                   return LE(this.state, Ex), nr
+                 }
+               })),
+               Tx = TH.create(this, this.state, []),
+               px = !1;
+             Tx.flags |= ox, Ex ? Ex.flags |= ox : Ex = Tx, this.updateState = 2, Tx.empty || (this.updatePlugins(Tx), this.inputState.update(Tx), this.updateAttrs(), px = this.docView.update(Tx), px && this.docViewUpdate());
+             for (let xx = 0; xx < fx.length; xx++)
+               if (cx[xx] != nr) try {
+                 let Ex = fx[xx];
+                 Ex.write && Ex.write(cx[xx], this)
+ ... (17 more added lines; see GitHub link above)
```

#### 400. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10190-L10228` → after: `L11593-L11594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11593-L11594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11593-L11594) · [Before (L10190-L10228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10190-L10228)

```diff
-           if (ya(tf, ff)) {
-             let If = tf;
-             for (; Lf < nf && ma(If = Jf(Lf), ff) || 45 === If;) Lf += Ga(If);
-             return sf = Xf.substring(af, Lf), 92 === If && (sf += mf()), df = hf()
-           }
-           return df = 0
-         }
- 
-         function Ff(ff, tf) {
-           const If = Lf,
-             bf = Ef,
-             ef = af,
-             nf = df,
-             zf = sf,
-             uf = Df,
-             Xf = ff();
- ... (23 more removed lines; see GitHub link above)
+         } finally {
+           this.updateState = 0, this.measureScheduled = -1
```

#### 401. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10231-L10233` → after: `L11599-L11600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11599-L11600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11599-L11600) · [Before (L10231-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10231-L10233)

```diff
- 
-       function Na(ff, tf) {
-         return ff.codePointAt(tf)
+       get themeClasses() {
+         return Pr + " " + (this.state.facet(hr) ? jr : Zr) + " " + this.state.facet(pr)
```

#### 402. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10235-L10237` → after: `L11602-L11624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11602-L11624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11602-L11624) · [Before (L10235-L10237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10235-L10237)

```diff
- 
-       function Ga(ff) {
-         return ff >= 65536 ? 2 : -1 === ff ? 0 : 1
+       updateAttrs() {
+         let xx = Dr(this, CE, {
+             class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
+           }),
+           Ex = {
+             spellcheck: "false",
+             autocorrect: "off",
+             autocapitalize: "off",
+             writingsuggestions: "false",
+             translate: "no",
+             contenteditable: this.state.facet(OE) ? "true" : "false",
+             class: "cm-content",
+             style: `${tx.tabSize}: ${this.state.tabSize}`,
+             role: "textbox",
+             "aria-multiline": "true"
+           };
+ ... (7 more added lines; see GitHub link above)
```

#### 403. `bundles/bloxd.io/chunks/js/327.js` (Changed code · before: `L10239-L10247` → after: `L11626-L11632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042R11626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-6b7d07240334a7cbca7e2e34fc99b19754cb8cb33243a54bebcf8e992db46042) · [After (L11626-L11632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/327.js#L11626-L11632) · [Before (L10239-L10247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/327.js#L10239-L10247)

```diff
-       var Za = String.fromCodePoint ? ff => String.fromCodePoint(ff) : function(ff) {
-         if (Jb.assert(0 <= ff && ff <= 1114111), ff <= 65535) return String.fromCharCode(ff);
-         const tf = Math.floor((ff - 65536) / 1024) + 55296,
-           If = (ff - 65536) % 1024 + 56320;
-         return String.fromCharCode(tf, If)
-       };
- 
-       function xa(ff) {
-         return Za(ff)
+       showAnnouncements(xx) {
+         let Ex = !0;
+         for (let Hx of xx)
+           for (let xx of Hx.effects)
+             if (xx.is(br.announce)) {
+               Ex && (this.announceDOM.textContent = ""), Ex = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = xx.value
+             }
```
