# Changed — Bundle Modifications Report (Part 003 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `3 / 80` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 002](part-002.md) · [Part 004 →](part-004.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/121.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/121.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1)

#### 23. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27049` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L128-L130) · [Before (L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27049)

```diff
-       pp.step = !0, pp.catmullRom = !1
+       return hD.add(DD), () => {
+         hD.delete(DD)
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27053` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L134-L136) · [Before (L27053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27053)

```diff
-       return "object" === typeof pp && null !== pp && !Array.isArray(pp)
+       return rD.add(DD), () => {
+         rD.delete(DD)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27274-L27566` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L140) · [Before (L27274-L27566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27274-L27566)

```diff
-       return ag ??= (0, Og.h)(Dg, "builtIn"), ag
-     }
-   },
-   43944: (pp, op, gp) => {
-     function Zp(pp, op, gp) {
-       if ("+" !== pp && "-" !== pp && "*" !== pp && "/" !== pp) return null;
-       const Zp = op.evaluate,
-         Tp = gp.evaluate,
-         zp = gp.constant;
-       if (null !== zp) {
-         if ("/" === pp) return 0 === zp ? () => 0 : pp => Zp(pp) / zp;
-         if (void 0 !== op.query) {
-           const gp = op.query;
-           switch (pp) {
-             case "+":
-               return pp => pp.queries[gp] + zp;
- ... (277 more removed lines; see GitHub link above)
+       eD = 0, yD = 0, zD = -1
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27636-L27643` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L143-L147) · [Before (L27636-L27643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27636-L27643)

```diff
-     function Pp(pp) {
-       return {
-         constant: pp,
-         readsClock: !1,
-         readsAnimTime: !1,
-         cost: 0,
-         evaluate: () => pp
-       }
+     function bD(DD, JD) {
+       if ("paced" === DD) return yD += JD, null;
+       if ("drawn" !== DD && "skipped" !== DD) return null;
+       const FD = JD + yD;
+       return yD = 0, FD
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27645-L27748` → after: `L149-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L149-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L149-L157) · [Before (L27645-L27748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27645-L27748)

```diff
-     class Hp {
-       constructor(pp, op) {
-         this.tokens = pp, this.variableSlots = op, this.index = 0, this.depth = 0, this.nodeCount = 0, this.readsClock = !1, this.readsAnimTime = !1
-       }
-       get nodes() {
-         return this.nodeCount
-       }
-       parseProgram() {
-         const pp = this.parseExpression();
-         if (this.accept(";") && this.peek().kind !== kp.End) throw new Mp("multiple statements are not supported", this.peek().offset);
-         return this.expectEnd(), pp
-       }
-       parseExpression() {
-         this.enterNesting();
-         const pp = this.parseBinary(1);
-         if (!this.accept("?")) return this.depth--, pp;
- ... (88 more removed lines; see GitHub link above)
+ 
+     function TD(DD, JD, FD, sD) {
+       const UD = (0, kD.h)(JD),
+         xD = DD > 0 ? performance.now() : 0;
+       for (let kD = 0; kD < DD; kD++)
+         for (const DD of hD) try {
+           DD()
+         } catch (dD) {
+           sD(dD)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27750-L27767` → after: `L159-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L159-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L159-L163) · [Before (L27750-L27767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27750-L27767)

```diff
-         if (Zp.length !== gp.arity) throw new Mp(`'${op.text}' takes ${gp.arity} argument(s) but was given ${Zp.length}`, op.offset);
-         const {
-           apply: Tp
-         } = gp, [zp, Op, Dp] = Zp.map((pp => pp.evaluate));
-         if (Zp.some((pp => null === pp.constant)))
-           for (let Bp = 1; Bp < (null !== (ap = gp.cost) && void 0 !== ap ? ap : 1); Bp++) {
-             var ap;
-             this.countNode()
-           }
-         return 1 === Zp.length ? this.compositeNode(Zp, (pp => Tp(zp(pp), 0, 0))) : 2 === Zp.length ? this.compositeNode(Zp, (pp => Tp(zp(pp), Op(pp), 0))) : this.compositeNode(Zp, (pp => Tp(zp(pp), Op(pp), Dp(pp))))
-       }
-       constantNode(pp) {
-         return this.countNode(), Pp(pp)
-       }
-       dynamicNode(pp) {
-         return this.countNode(), {
- ... (2 more removed lines; see GitHub link above)
+       if (DD > 0 && ID(performance.now() - xD), null !== FD) {
+         for (const DD of jD) try {
+           DD(FD)
+         } catch (dD) {
+           sD(dD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27770-L27792` → after: `L167-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L167-L173) · [Before (L27770-L27792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27770-L27792)

```diff
-       leafNode(pp) {
-         return this.countNode(), pp
-       }
-       compositeNode(pp, op) {
-         return pp.every((pp => null !== pp.constant)) ? (this.countNode(), Pp(op(wp))) : this.dynamicNode(op)
-       }
-       countNode() {
-         if (this.nodeCount++, this.nodeCount > 512) throw new Mp("expression has more than 512 nodes", this.peek().offset)
-       }
-       enterNesting() {
-         if (this.depth++, this.depth > 64) throw new Mp("expression is nested deeper than 64 levels", this.peek().offset)
-       }
-       peek() {
-         return this.tokens[Math.min(this.index, this.tokens.length - 1)]
-       }
-       accept(pp) {
- ... (7 more removed lines; see GitHub link above)
+       if ("drawn" === JD) {
+         const DD = eD;
+         eD = 0;
+         for (const JD of tD) try {
+           JD(DD)
+         } catch (dD) {
+           sD(dD)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27795-L27822` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L176-L177) · [Before (L27795-L27822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27795-L27822)

```diff
-       expectEnd() {
-         const pp = this.peek();
-         if (pp.kind !== kp.End) throw new Mp(`unexpected ${mp(pp)}`, pp.offset)
-       }
-     }
-     const Yp = pp => Number.isFinite(pp) ? pp : 0;
-     class xp {
-       constructor(pp, op, gp, Zp) {
-         this.root = pp, this.readsClock = op, this.readsAnimTime = gp, this.cost = Zp, this.constant = null
-       }
-       evaluate(pp) {
-         return Yp(this.root(pp))
-       }
-     }
- 
-     function Qp(pp, op) {
- ... (12 more removed lines; see GitHub link above)
+       for (const kD of rD) try {
+         kD(DD, UD)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27824-L27828` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L179) · [Before (L27824-L27828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27824-L27828)

```diff
-         if (gp instanceof Mp) return {
-           ok: !1,
-           error: `${gp.message} at offset ${gp.offset}`
-         };
-         throw gp
+         sD(dD)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27832` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L183) · [Before (L27832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27832)

```diff
-   44090: (pp, op, gp) => {
+   7559: (DD, JD, FD) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27834-L27835` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L185-L186) · [Before (L27834-L27835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27834-L27835)

```diff
-       b: () => ip,
-       c: () => Op,
+       e: () => sD,
+       f: () => UD,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27837-L27840` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L188-L189) · [Before (L27837-L27840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27837-L27840)

```diff
-       k: () => ap,
-       l: () => bp,
-       p: () => Cp,
-       s: () => qp
+       j: () => kD,
+       k: () => dD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27842-L27899` → after: `L191-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L191-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L191-L463) · [Before (L27842-L27899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27842-L27899)

```diff
-     var Zp = gp(937),
-       Tp = gp(12357),
-       zp = gp(44092);
- 
-     function Op(pp, op) {
-       return null !== op && void 0 !== op ? op : pp ? 0 : Zp.e.ezBridgeGrowMs
-     }
-     const Dp = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
- 
-     function ap(pp, op, gp, Zp, Tp) {
-       for (const [zp, Op, ap] of Dp) {
- ... (42 more removed lines; see GitHub link above)
+     const kD = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+         F8: 8,
+         F9: 9,
+         Digit0: 10,
+         Digit1: 11,
+         Digit2: 12,
+         Digit3: 13,
+         Digit4: 14,
+         Digit5: 15,
+ ... (257 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27903-L27907` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L467) · [Before (L27903-L27907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27903-L27907)

```diff
-       e: () => lp,
-       f: () => Dp,
-       g: () => dp,
-       k: () => ap,
-       n: () => bp
+       h: () => pD
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27909-L27942` → after: `L469-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L469-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L469-L471) · [Before (L27909-L27942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27909-L27942)

```diff
-     var Zp = gp(12466),
-       Tp = gp(12357);
-     const zp = Zp.o.map((pp => {
-         const op = (0, Zp.i)(pp.source, pp.reach).map((pp => Tp.k[pp].id)),
-           gp = "water" === pp.family;
-         return Object.freeze({
-           name: pp.kind,
-           family: pp.family,
-           reach: pp.reach,
-           stepTicks: gp ? 5 : 10,
-           slopeDistance: gp ? 4 : 2,
-           sourceId: Tp.k[pp.source].id,
-           fallingId: Tp.k[(0, Zp.f)(pp.source)].id,
-           flowingIds: Object.freeze(op),
-           makesSources: gp,
-           stillId: Tp.k[pp.still].id
- ... (18 more removed lines; see GitHub link above)
+     var kD = FD(4121),
+       sD = FD(4129);
+     const UD = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27945` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L474) · [Before (L27945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27945)

```diff
-       return zp.find((op => op.name === pp))
+       return DD instanceof HTMLElement && (!!(DD.isContentEditable || DD instanceof HTMLTextAreaElement || DD instanceof HTMLSelectElement) || DD instanceof HTMLInputElement && !UD.has(DD.type))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27949` → after: `L478-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L478-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L478-L498) · [Before (L27949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27949)

```diff
-       return null === pp ? void 0 : Op.get(pp)
+       let JD = null;
+       const FD = FD => {
+           const sD = xD(FD);
+           sD !== JD && (JD = sD, DD(kD.j.UiCapture, kD.w.Keyboard, 0, 0, sD ? kD.w.Keyboard : 0))
+         },
+         sD = DD => {
+           FD(DD.target)
+         },
+         UD = DD => {
+           FD(DD.relatedTarget)
+         },
+         dD = () => {
+           FD(document.activeElement)
+         },
+         uD = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27992-L27995` → after: `L504-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L504-L505) · [Before (L27992-L27995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27992-L27995)

```diff
-       return Tp
-     }
- 
-     function Vp() {
+       let kD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       uD.set(kD, (null !== (FD = uD.get(kD)) && void 0 !== FD ? FD : 0) & ~DD | JD & DD);
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L27997-L27998` → after: `L507-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L507-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L507-L508) · [Before (L27997-L27998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L27997-L27998)

```diff
-       for (const op of zp) pp = Math.max(pp, op.stillId, op.sourceId, op.fallingId, ...op.flowingIds);
-       return pp
+       for (const sD of uD.values()) UD |= sD;
+       return (0, sD.v)(DD, UD & DD)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L28001-L28030` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L511) · [Before (L28001-L28030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L28001-L28030)

```diff
-   44441: (pp, op, gp) => {
-     function Zp(pp) {
-       return void 0 !== pp && null !== pp && pp > 0 ? pp : void 0
-     }
- 
-     function Tp(pp, op) {
-       var gp, Tp;
-       const zp = pp.msPerRound,
-         Op = Zp(op.fireRate),
-         Dp = void 0 === Op ? void 0 : 60 / Op * 1e3,
-         ap = null !== Dp && void 0 !== Dp ? Dp : zp,
-         Bp = Zp(op.fireRateWithHeldTouch),
-         Ip = void 0 === Bp ? ap : 60 / Bp * 1e3,
-         lp = Zp(op.cadenceMs),
-         bp = null !== (gp = null !== (Tp = null !== lp && void 0 !== lp ? lp : Dp) && void 0 !== Tp ? Tp : pp.cadenceMs) && void 0 !== gp ? gp : zp,
-         jp = void 0 !== (qp = op.equipDelay) && null !== qp && qp >= 0 ? qp : void 0;
- ... (14 more removed lines; see GitHub link above)
+   12805: (DD, JD, FD) => {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L28033-L28116` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L514) · [Before (L28033-L28116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L28033-L28116)

```diff
-       g: () => Dp,
-       h: () => Bp,
-       l: () => Op,
-       n: () => Ip,
-       r: () => lp,
-       s: () => zp,
-       t: () => Tp
-     });
-     const Op = 1e3 / gp(937).e.clientTicksPerSecond / 2,
-       Dp = 70,
-       ap = 50,
-       Bp = 1.2;
-     class Ip {
-       constructor(pp) {
-         this.catchUpMs = pp, this.next = 0, this.restart = !0
-       }
- ... (68 more removed lines; see GitHub link above)
+       f: () => UD
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/121.js` (Changed code · before: `L28118-L28122` → after: `L516-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10b33c42d1ee33f1acecdba8798c1488248cc69a69883114479fffa15c8c73f1) · [After (L516-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/121.js#L516-L518) · [Before (L28118-L28122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/121.js#L28118-L28122)

```diff
-     const Zp = ["Tier 1", "Tier 2", "Tier 3", "Tier 4", "Tier 5"]
-   },
-   38115: () => {},
-   44416: pp => {
-     pp.exports = "data:font/ttf;base64,AAEAAAAPAIAAAwBwR0RFRvJw+uoAA0KIAAACPE9TLzITxQuEAAABeAAAAGBjbWFwwhPxPQAAGngAAEKmY3Z0ICkQEMoAAGwEAAAAqGZwZ21iLwN/AABdIAAADgxnYXNwAAAAEAADQoAAAAAIZ2x5ZnEZfskAAIWYAAJ5xmhlYWQdrwaIAAAA/AAAADZoaGVhAnQGnQAAATQAAAAkaG10eK3Lsr4AAAHYAAAYnmxvY2EG+iY0A … [truncated]
+     var kD = FD(12728);
+     const sD = "Air",
+       UD = Object.freeze(new kD.g(sD, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/122.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/122.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994)

#### 1. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L2)

```diff
- export const ids = [122];
+ export const ids = [122, 123];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L4-L42` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L4) · [Before (L4-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L4-L42)

```diff
-   11669: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Dp,
-       e: () => zp,
-       f: () => Op,
-       j: () => ap
-     });
-     var Zp = gp(2637);
- 
-     function Tp() {
-       var pp, op;
-       return null !== (pp = null === (op = Zp.d.get("_spectatorHud")) || void 0 === op ? void 0 : op.watchingId) && void 0 !== pp ? pp : null
-     }
- 
-     function zp() {
-       return null !== Tp()
- ... (23 more removed lines; see GitHub link above)
+   7546: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L46-L264` → after: `L12-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L12-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L12-L29) · [Before (L46-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L46-L264)

```diff
-       c: () => Bp,
-       g: () => Cp,
-       j: () => Vp,
-       k: () => dp,
-       m: () => Sp,
-       n: () => vp,
-       p: () => ip,
-       t: () => qp,
-       w: () => rp,
-       x: () => Fp
-     });
-     var Zp = gp(1901),
-       Tp = gp(41621),
-       zp = gp(20);
-     const Op = "clientGameCraftableMarksChanged",
-       Dp = "clientGameCraftableLocksChanged",
- ... (203 more removed lines; see GitHub link above)
+       F: () => dD,
+       Fb: () => PD,
+       Ib: () => oD,
+       J: () => kD,
+       Kb: () => MD,
+       M: () => UD,
+       Mb: () => RD,
+       Q: () => nD,
+       Qb: () => ND,
+       Sb: () => GD,
+       U: () => DJ,
+       Wb: () => BD,
+       Y: () => tD,
+       Yb: () => TD,
+       Z: () => eD,
+       bb: () => zD,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L267-L322` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L35-L36) · [Before (L267-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L267-L322)

```diff
-       l: () => bp,
-       n: () => lp,
-       r: () => Dp,
-       t: () => qp,
-       w: () => Cp
-     });
-     const Zp = Math.PI / 2 - .001,
-       Tp = .0066 * Math.PI / 180,
-       zp = 2 * Math.PI,
-       Op = 1e-9;
- 
-     function Dp(pp, op) {
-       op.heading = pp.heading, op.pitch = pp.pitch
-     }
- 
-     function ap(pp, op) {
- ... (40 more removed lines; see GitHub link above)
+       hb: () => pD,
+       hc: () => gD,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L324` → after: `L38-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L38-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L38-L55) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L324)

```diff
-       j: () => Ip
+       ib: () => rD,
+       k: () => fD,
+       kb: () => hD,
+       kc: () => vD,
+       lc: () => ZD,
+       n: () => wD,
+       nc: () => VD,
+       ob: () => iD,
+       oc: () => QD,
+       q: () => yD,
+       qc: () => sD,
+       rb: () => KD,
+       tb: () => ED,
+       tc: () => AD,
+       u: () => CD,
+       xb: () => mD,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L326-L389` → after: `L57-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L57-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L57-L598) · [Before (L326-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L326-L389)

```diff
-     var Zp = gp(41542);
-     const Tp = -10 * Math.PI / 180,
-       zp = 80 * Math.PI / 180,
-       Op = 10 * Math.PI / 180;
-     let Dp = 0,
-       ap = 0;
- 
-     function Bp(pp, op, gp) {
-       const Tp = gp * Zp.h;
-       Dp += pp * Tp, ap += op * Tp
-     }
- 
-     function Ip(pp) {
-       pp.dragHeading = Dp, pp.dragPitch = ap, Dp = 0, ap = 0
-     }
- 
- ... (48 more removed lines; see GitHub link above)
+     const kD = 32,
+       sD = 33.333333333333336,
+       UD = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (526 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L391` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L600) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L391)

```diff
-   41765: (pp, op, gp) => {
+   7543: (DD, JD, FD) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L395` → after: `L652-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L652-L659) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L395)

```diff
-       g: () => zp,
+       dd: () => AD,
+       ec: () => ND,
+       ed: () => kD.Yb,
+       fb: () => kD.E,
+       fc: () => TD,
+       fd: () => kD.$b,
+       fe: () => BJ,
+       gd: () => kD.bc,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L397-L399` → after: `L661-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L661-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L661-L699) · [Before (L397-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L397-L399)

```diff
-       k: () => Ip,
-       n: () => lp,
-       p: () => ap
+       he: () => fD,
+       i: () => jJ,
+       ib: () => kD.F,
+       jc: () => VD,
+       kd: () => kD.ec,
+       l: () => CD,
+       ld: () => kD.hc,
+       le: () => QD,
+       mb: () => jD,
+       mc: () => kD.gb,
+       md: () => kD.kc,
+       me: () => YD,
+       nc: () => iD,
+       od: () => tD,
+       p: () => ID,
+       pb: () => LD,
+ ... (23 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L401-L452` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L701-L705) · [Before (L401-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L401-L452)

```diff
-     const Zp = [0, 0, 1, 1],
-       Tp = [.42, 0, 1, 1],
-       zp = [0, 0, .58, 1],
-       Op = [.42, 0, .58, 1];
- 
-     function Dp(pp) {
-       return Math.min(1, Math.max(0, pp))
-     }
- 
-     function ap(pp, op, gp) {
-       const Zp = 1 - gp,
-         Tp = gp * gp;
-       return 3 * (Zp * Zp) * gp * pp + 3 * Zp * Tp * op + Tp * gp
-     }
- 
-     function Bp(pp, op, gp) {
- ... (36 more removed lines; see GitHub link above)
+     var kD = FD(7546),
+       sD = FD(4121);
+     const UD = Math.round(1e3 / kD.qc),
+       xD = 4,
+       dD = 2;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L454-L466` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L707-L708) · [Before (L454-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L454-L466)

```diff
-     function lp(pp) {
-       switch (pp) {
-         case "linear":
-           return Zp;
-         case "easeIn":
-           return Tp;
-         case "easeOut":
-           return zp;
-         case "easeInOut":
-           return Op;
-         default:
-           return pp
-       }
+     function uD() {
+       return crypto.getRandomValues(new Uint32Array(dD))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L468-L494` → after: `L710-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L710-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L710-L728) · [Before (L468-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L468-L494)

```diff
-   },
-   41347: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Zp,
-       e: () => Tp
-     });
-     const Zp = .12,
-       Tp = 1 - 2 * Zp
-   },
-   41279: (pp, op, gp) => {
-     const Zp = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
-     (0, gp(1521).c)(Zp)
-   },
-   41652: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => jp,
- ... (11 more removed lines; see GitHub link above)
+     const pD = {
+         Ok: 0,
+         Errors: 1,
+         Fatal: 2
+       },
+       zD = 16,
+       jD = {
+         Draws: 1,
+         NetAll: 2,
+         StopForSends: 4
+       },
+       tD = 3,
+       eD = {
+         ShowFog: 1,
+         Lighting: 2,
+         ChunkFade: 4,
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L497-L502` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L731) · [Before (L497-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L497-L502)

```diff
-       Bp = pp
-     }
- 
-     function lp() {
-       const pp = Bp;
-       return Bp = null, pp
+       return (DD.nametagsHidden ? qD.NametagsHidden : 0) | (DD.crouchToggle ? qD.CrouchToggle : 0) | (DD.bhopDisabled ? qD.BhopDisabled : 0) | (DD.disableBobbing ? qD.DisableBobbing : 0) | (DD.ezTowering ? qD.EzTowering | qD.EzTowerJump : 0) | (DD.ezBridging ? qD.EzBridging : 0)  … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L506` → after: `L770-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L770-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L770-L775) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L506)

```diff
-       return "refetchCode" === pp || "devDownloadJson" === pp || pp.startsWith("Plugin")
+       const JD = {
+         off: 0,
+         lit: eD.CellLight,
+         all: eD.CellLight | eD.CellLightUnlit
+       } [DD.cellLight];
+       return (DD.showFog ? eD.ShowFog : 0) | (DD.lighting ? eD.Lighting : 0) | (DD.chunkFade ? eD.ChunkFade : 0) | JD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L510-L594` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L823) · [Before (L510-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L510-L594)

```diff
-       if ("refetchCode" !== pp)
-         if ("Plugin|WorldBuilder|WorldLinked" !== pp)
-           if ("Plugin|MobAiPlugin|ShowPetUi" !== pp)
-             if (pp !== Op.f)
-               if (pp !== Zp)
-                 if (pp !== zp.i) Promise.all([gp.e(145), gp.e(142), gp.e(137)]).then((() => gp(54967))).then((gp => {
-                   let {
-                     runClientGameMessage: Zp
-                   } = gp;
-                   Zp(pp, op)
-                 })).catch((op => {
-                   console.error(`Game message ${pp} failed`, op)
-                 }));
-                 else {
-                   const Zp = (0, zp.e)(op);
-                   if (null === Zp) return;
- ... (69 more removed lines; see GitHub link above)
+       return (DD | JD << 8) >>> 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L599-L601` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L827) · [Before (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L599-L601)

```diff
-       return Op.add(pp), () => {
-         Op.delete(pp)
-       }
+       return 255 & DD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L605-L641` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L831) · [Before (L605-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L605-L641)

```diff
-       const op = Tp.c[255 & pp];
-       if (void 0 === op) return;
-       const gp = pp >>> 8 & 255,
-         zp = {
-           action: op,
-           down: 0 !== (gp & Zp.c.Down),
-           flags: gp,
-           press: pp >>> 16
-         };
-       for (const Zp of Op) Zp(zp)
-     }
-   },
-   41474: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => jp,
-       g: () => bp,
- ... (21 more removed lines; see GitHub link above)
+       return DD >>> 8
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L654` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L835) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L654)

```diff
-       return pp.classList.contains("TouchKeyHit") && ip() ? null : pp.firstElementChild
+       return DD + 3 & -4
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L658-L669` → after: `L871-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L871-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L871-L955) · [Before (L658-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L658-L669)

```diff
-       return pp.classList.contains("TouchKeyHit") && !pp.classList.contains("CanvasZone") ? {
-         whole: !ip(),
-         keyBox: null
-       } : {
-         whole: !1,
-         keyBox: Up(qp(pp))
-       }
-     }
- 
-     function ip() {
-       return document.documentElement.classList.contains(Dp.k)
-     }
+       return DD === OD.WorldgenSeed || DD === OD.Generate
+     }
+     const XD = 4,
+       wD = 99,
+       WD = {
+         PAIRS_MAX: 16,
+         FIXED_WORDS: 2,
+         PAIR_WORDS: 2,
+         WORDS_MAX: 34
+       },
+       AD = {
+         BYTES: 12,
+         WEBGPU: 1,
+         GL: 2,
+         WEBGPU_LOSSES_MAX: 2,
+         LOST: 0,
+ ... (69 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L672-L680` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L958-L960) · [Before (L672-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L672-L680)

```diff
-       return !(pp instanceof HTMLElement) || pp.offsetWidth <= 0 || pp.offsetHeight <= 0 ? null : {
-         width: pp.offsetWidth,
-         height: pp.offsetHeight
-       }
-     }
- 
-     function rp(pp, op) {
-       const gp = pp => Math.min(65535, Math.round(4 * pp));
-       return (gp(pp) | gp(op) << 16) >>> 0
+       for (const [JD, FD] of Object.entries(kD.n))
+         if (FD === DD) return JD;
+       return `Unknown${DD}`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L685-L687` → after: `L965-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L965-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L965-L973) · [Before (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L685-L687)

```diff
-         x: pp.left + pp.width / 2,
-         y: pp.top + pp.height / 2,
-         radius: Math.min(pp.width, pp.height) / 2
+         status: DD[kD.M.Status],
+         lastError: DD[kD.M.LastError],
+         lastErrorDetail: DD[kD.M.LastErrorDetail],
+         errorCount: DD[kD.M.ErrorCount],
+         frameIndex: DD[kD.M.FrameIndex],
+         tickIndex: DD[kD.M.TickIndex],
+         renderPending: DD[kD.M.RenderPending],
+         firstView: DD[kD.M.FirstView],
+         chunksCancelled: DD[kD.M.ChunksCancelled]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L756` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L977) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L756)

```diff
-   41660: (pp, op, gp) => {
+   7537: (DD, JD, FD) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L759-L760` → after: `L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L981) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L759-L760)

```diff
-       f: () => Zp,
-       i: () => Dp
+       h: () => sD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L762-L764` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L983) · [Before (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L762-L764)

```diff
-     const Zp = "Plugin|Achievements",
-       Tp = 8,
-       zp = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
+     var kD = FD(7543);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L767` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L986) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L767)

```diff
-       return "object" === typeof pp && null !== pp && !Array.isArray(pp)
+       return "none" !== DD
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L770-L771` → after: `L989-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L989-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L989-L998) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L770-L771)

```diff
-     function Dp(pp) {
-       return Op(pp) && zp.includes(pp.achKind) ? pp : (console.warn("Ignored a malformed achievements message"), null)
+     function UD(DD, JD) {
+       if (!DD) return "none";
+       switch (JD) {
+         case kD.ib.Drawn:
+           return "drawn";
+         case kD.ib.Paced:
+           return "paced";
+         default:
+           return "skipped"
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/122.js` (Changed code · before: `L787-L827` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-0bac5f638aeba80bd5f0f29f08685c1f8edc20a01792cd0b1fe8287960802994) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/122.js#L1002) · [Before (L787-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/122.js#L787-L827)

```diff
-       if ("object" !== typeof pp || null === pp) return null;
-       const {
-         benefit: op,
-         titleKey: gp,
-         textKey: Zp,
-         params: Op,
-         lapsed: ap,
-         textKeyNoPurchase: Bp,
-         details: Ip,
-         noteKey: lp,
-         onlyWhereSold: bp,
-         limitLine: jp
-       } = pp;
-       if (qp = op, !Tp.includes(qp) || "string" !== typeof gp || "string" !== typeof Zp || "boolean" !== typeof ap) return null;
-       var qp;
-       const Cp = {};
- ... (25 more removed lines; see GitHub link above)
+       return "drawn" === DD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/123.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/123.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/123.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/123.js#L4)

```diff
-   43039: (pp, op, gp) => {
+   7546: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L6-L7` → after: `L6-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L6-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L55) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/123.js#L6-L7)

```diff
-       d: () => zp,
-       e: () => Op
+       $: () => jD,
+       $b: () => bD,
+       A: () => cD,
+       Bb: () => OD,
+       D: () => ID,
+       E: () => xD,
+       F: () => dD,
+       Fb: () => PD,
+       Ib: () => oD,
+       J: () => kD,
+       Kb: () => MD,
+       M: () => UD,
+       Mb: () => RD,
+       Q: () => nD,
+       Qb: () => ND,
+       Sb: () => GD,
+ ... (34 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/123.js` (Changed code · before: `L9-L276` → after: `L57-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5cR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e91d65436c2f65debf445fbd8cd01df8553b6462982deafdb254962b0d23de5c) · [After (L57-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/123.js#L57-L598) · [Before (L9-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/123.js#L9-L276)

```diff
-     var Zp = gp(20);
-     let Tp = !1;
- 
-     function zp() {
-       return Tp
-     }
- 
-     function Op(pp) {
-       Tp !== pp && (Tp = pp, Zp.e.Zl("replayViewer|videoExportChanged"))
-     }
-   },
-   38568: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Dp,
-       d: () => zp,
-       f: () => Tp
- ... (252 more removed lines; see GitHub link above)
+     const kD = 32,
+       sD = 33.333333333333336,
+       UD = {
+         AbiVersion: 0,
+         Status: 1,
+         LastError: 2,
+         ErrorCount: 3,
+         FrameIndex: 4,
+         TicksRun: 5,
+         TicksDropped: 6,
+         Alpha: 7,
+         NetOutPtr: 8,
+         NetOutLen: 9,
+         WorkerOutPtr: 10,
+         WorkerOutLen: 11,
+         EventsPtr: 12,
+ ... (526 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/124.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/124.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851)

#### 1. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L2)

```diff
- export const ids = [124];
+ export const ids = [123, 124];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L4` → after: `L4-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L4-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L4-L529) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L4)

```diff
-   54233: (pp, op, gp) => {
+   44881: (DD, JD, FD) => {
+     var kD = {
+       "./67/67_Atlas.png": 30467,
+       "./67/67_Model.glb": 37055,
+       "./67/67_Reconstructed.glb": 37058,
+       "./67/variations/0_67_default.png": 30474,
+       "./Armour Collector/Armour Collector_Atlas.png": 30482,
+       "./Armour Collector/Armour Collector_Model.glb": 37062,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 37070,
+       "./Armour Collector/variations/0_armour collector_default.png": 30490,
+       "./Bear/BearSaddle_Atlas.png": 30499,
+       "./Bear/Bear_Atlas.png": 30505,
+       "./Bear/Bear_Model.glb": 37079,
+       "./Bear/variations/0_bear_default.png": 30514,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 30520,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 37084,
+ ... (510 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L6-L402` → after: `L531-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L531-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L531-L572) · [Before (L6-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L6-L402)

```diff
-       CLASSIC_MAX_PLAYERS: () => np.d,
-       DOCS_AGENT_PART_CHARS: () => Ho.c,
-       DOCS_LLMS_FULL_TXT_PATH: () => Ho.e,
-       DOCS_LLMS_TXT_PATH: () => Ho.h,
-       DOCS_LLMS_TXT_URL: () => Ho.j,
-       ROOT_LLMS_TXT_PATH: () => Ho.k,
-       allGamemodeSettings: () => Zp.e,
-       arcadeModeStaticConfig: () => Cp.d,
-       arenaStaticConfig: () => Do,
-       backroomsStaticConfig: () => Oo.b,
-       battleBoxStaticConfig: () => bo,
-       bedwarsStaticConfig: () => Lp.e,
-       bloxdAggregatorConfig: () => Dp.e,
-       bloxdPreprodAggregatorConfig: () => ap.c,
-       bloxdStagingAggregatorConfig: () => Bp.d,
-       bridgeBattleStaticConfig: () => Pp.c,
- ... (381 more removed lines; see GitHub link above)
+       default: () => UD
+     });
+     var kD = FD(45483),
+       sD = FD.n(kD);
+ 
+     function UD(DD) {
+       var JD = [],
+         FD = [],
+         kD = null;
+ 
+       function UD(FD, sD) {
+         var UD = kD[FD],
+           dD = kD[sD];
+         UD && dD && (function(DD, JD, FD, kD) {
+           if (DD.EkD) return JD.EkD ? function(DD, JD) {
+             var FD = (DD[3] - DD[0]) / 2,
+ ... (26 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L404` → after: `L574-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L574-L592) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L404)

```diff
-         gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+         uZ: null,
+         YK: null,
+         system: function(xD, dD) {
+           for (var uD = DD.wZ, pD = 0; pD < dD.length; pD++) {
+             var zD = dD[pD].tsD,
+               jD = uD.Iw(zD),
+               tD = dD[pD].pN / 2,
+               eD = dD[pD].zN / 2,
+               yD = jD.qsD,
+               hD = FD[pD];
+             void 0 === hD && (hD = FD[pD] = [0, 0, 0, 0, 0, 0]), hD[0] = yD[0] - tD, hD[1] = yD[1] - eD, hD[2] = yD[2] - tD, hD[3] = yD[3] + tD, hD[4] = yD[4] + eD, hD[5] = yD[5] + tD, JD[pD] = hD
+           }
+           JD.length = dD.length, kD = dD;
+           try {
+             sD()(JD, UD)
+           } finally {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L406-L413` → after: `L594-L26195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L594-L26195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L594-L26195) · [Before (L406-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L406-L413)

```diff
-     var Fo = gp(2094),
-       Ao = gp(2103),
-       yo = gp(6277),
-       so = gp(6282),
-       Jo = gp(2096),
-       Lo = gp(4995),
-       ko = gp(2056),
-       Mo = gp(2114);
+ 
+       function xD(DD, JD) {
+         var FD = (DD[3] - DD[0]) / 2,
+           kD = DD[0] + FD,
+           sD = DD[2] + FD,
+           UD = dD(kD, JD[0], JD[3]) - kD,
+           xD = dD(sD, JD[2], JD[5]) - sD;
+         return UD * UD + xD * xD <= FD * FD
+       }
+ 
+       function dD(DD, JD, FD) {
+         return DD < JD ? JD : DD > FD ? FD : DD
+       }
+     }
+   },
+   45548: (DD, JD, FD) => {
+ ... (25586 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L416` → after: `L26198-L26210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26198-L26210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26198-L26210) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L416)

```diff
-       return `<${pp}><h2>${(0,ko.i)(op)}</h2>${gp}</${pp}>`
+       const kD = DD[0],
+         sD = DD[1],
+         UD = DD[2],
+         xD = DD[3],
+         dD = JD[0],
+         uD = JD[1],
+         pD = JD[2],
+         zD = JD[3];
+       FD[0] = xD * dD + kD * zD + sD * pD - UD * uD, FD[1] = xD * uD - kD * pD + sD * zD + UD * dD, FD[2] = xD * pD + kD * uD - sD * dD + UD * zD, FD[3] = xD * zD - kD * dD - sD * uD - UD * pD
+     }
+ 
+     function jD(DD, JD) {
+       return DD <= 0 ? 1 : 1 - Math.exp(-DD * JD)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L420` → after: `L26228-L26300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26228-L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26228-L26300) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L420)

```diff
-       return pp.map((pp => `<p>${(0,ko.i)(pp)}</p>`)).join("")
+       return {
+         constant: DD,
+         input: -1
+       }
+     }
+ 
+     function zD(DD, JD) {
+       return void 0 === DD ? 0 : eD(DD, 0, .001, 1e3, JD)
+     }
+ 
+     function jD(DD, JD) {
+       if (void 0 === DD || "add" === DD) return xD.g.Add;
+       if ("override" === DD) return xD.g.Override;
+       throw new uD(`${JD} must be "add" or "override"`)
+     }
+ 
+ ... (57 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L424` → after: `L26304-L26560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26304-L26560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26304-L26560) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L424)

```diff
-       return `<ul>${pp.map((pp=>`<li>${pp}</li>`)).join("")}</ul>`
+       if (DD.length > SD) return null;
+       try {
+         const JD = JSON.parse(DD);
+         return (0, dD.j)(JD) && "string" === typeof JD.target ? JD.target : null
+       } catch {
+         return null
+       }
+     }
+     class CD {
+       constructor(DD, JD) {
+         this.source = DD, this.options = JD, this.inputIndexByName = new Map;
+         for (const [FD, kD] of LD.f) this.inputIndexByName.set(FD, kD)
+       }
+       compile(DD) {
+         const JD = yD(DD, "the file");
+         if (hD(JD, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), JD.format_version !== xD.d) throw new uD(`format_version must be "${xD.d}"`);
+ ... (241 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L427-L428` → after: `L26563-L26564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26563-L26564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26563-L26564) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L427-L428)

```diff
-     function Wo(pp) {
-       return mo(pp.map(ko.i))
+     function ZD(DD, JD) {
+       return void 0 === DD[JD] ? {} : DD[JD]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L431-L436` → after: `L26578-L26581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26578-L26581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26578-L26581) · [Before (L431-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L431-L436)

```diff
-     function co(pp, op) {
-       return mo(pp.similarGames.map((pp => {
-         var gp, Tp;
-         const zp = null !== (gp = null === (Tp = Mo.d[pp]) || void 0 === Tp ? void 0 : Tp.name) && void 0 !== gp ? gp : op(Zp.e[pp].title);
-         return `<a href="${(0,ko.i)((0,ko.y)(pp))}">${(0,ko.i)(zp)}</a>`
-       })))
+     function RD(DD) {
+       return function(DD) {
+         return MD.has(DD)
+       }(DD) ? YD : ED
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L438-L443` → after: `L26583-L26696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26583-L26696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26583-L26696) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L438-L443)

```diff
-     async function Go(pp, op) {
-       const gp = (0, ko.D)(pp);
-       if (!gp) return null;
-       const Zp = await (0, Mo.l)(gp),
-         Tp = (0, Mo.h)(Zp),
-         zp = Zp.faq.map((pp => {
+     const HD = new Map([...ND].map((DD => [DD.toLowerCase(), DD])));
+ 
+     function oD(DD, JD) {
+       const FD = "builtIn" === JD,
+         kD = FD ? aD : ND,
+         sD = [],
+         UD = (DD, JD) => {
+           sD.push({
+             severity: BD.d.Error,
+             source: DD,
+             message: JD
+           })
+         },
+         xD = Object.keys(DD);
+       let dD = 0;
+       for (const hD of xD) dD += hD.length + ("string" === typeof DD[hD] ? DD[hD].length : 0);
+ ... (98 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L445-L446` → after: `L26698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26698) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L445-L446)

```diff
-             question: op,
-             answer: gp
+             clip: JD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L448-L450` → after: `L26700-L26881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26700-L26881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26700-L26881) · [Before (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L448-L450)

```diff
-           return `<h3>${(0,ko.i)(op)}</h3><p>${(0,ko.i)(gp)}</p>`
-         })).join("");
-       return `<main style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)"><article>${[`<header><h1>${(0,ko.i)(Zp.name)}</h1><p>${(0,ko.i)(Zp.description)}</p></header>`,no("section",Tp.whatIs,Xo(Zp.whatIs)),no("section",Tp.howToPlay,Xo(Zp.howToPlay)) … [truncated]
+           return (0, rD.g)(JD.id)
+         })));
+         return {
+           binding: dD.binding,
+           diagnostics: [...dD.diagnostics, lD(sD.file, `none of its clips replaces one the ${FD} plays (${[...DD].join(", ")}): they play only by name`)]
+         }
+       }
+       return dD
+     }
+ 
+     function lD(DD, JD) {
+       return {
+         severity: BD.d.Warning,
+         source: DD,
+         message: JD
+       }
+ ... (166 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L456` → after: `L26884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26884) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L456)

```diff
-   7449: (pp, op, gp) => {
+   45147: (DD, JD, FD) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L460` → after: `L26888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26888) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L460)

```diff
-       h: () => zp,
+       g: () => fD,
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L464-L467` → after: `L26892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26892) · [Before (L464-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L464-L467)

```diff
-       o: () => Ip,
-       s: () => lp,
-       t: () => Cp,
-       w: () => jp
+       q: () => GD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L469-L474` → after: `L26894-L26898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26894-L26898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26894-L26898) · [Before (L469-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L469-L474)

```diff
-     var Zp = gp(821);
-     const Tp = 24e3,
-       zp = "/docs/llms.txt",
-       Op = `${Zp.b}${zp}`,
-       Dp = "/llms.txt",
-       ap = "/docs/llms-full.txt";
+     var kD = FD(45152),
+       sD = FD(45159);
+     const UD = /^-?\d+(\.\d+f?)?$/,
+       xD = "{([",
+       dD = "})]";
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L477` → after: `L26901-L26926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26901-L26926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26901-L26926) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L477)

```diff
-       return pp || "index"
+       return "" === DD || "0" === DD || DD.length > sD.c ? DD : UD.test(DD) ? (-parseFloat(DD)).toString() : function(DD, JD) {
+         if (DD.includes("return ")) return function(DD, JD) {
+           let FD = "",
+             kD = 0,
+             sD = 0;
+           for (;;) {
+             const UD = DD.indexOf("return ", sD);
+             if (-1 === UD) break;
+             const xD = UD + 7,
+               dD = zD(DD, xD);
+             if (-1 !== dD) {
+               if (FD += DD.substring(kD, xD) + JD(DD.substring(xD, dD)), kD = dD, dD === DD.length) break;
+               sD = dD + 1
+             } else sD = jD(DD, xD) + 1
+           }
+           return FD + DD.substring(kD)
+ ... (10 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L481` → after: `L26930-L26961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26930-L26961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26930-L26961) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L481)

```diff
-       return `/docs/${Bp(pp)}.md`
+       let JD, FD = !0,
+         kD = 0,
+         sD = "";
+       for (const UD of DD) {
+         if (0 === kD) {
+           let DD, kD = !0;
+           if ("-" === UD && "*" !== JD && "/" !== JD) {
+             FD || JD || (sD += "+"), FD = !1;
+             continue
+           }
+           if (" " === UD || "\n" === UD) kD = !1;
+           else {
+             if ("+" === UD && "*" !== JD && "/" !== JD) {
+               sD += "-", FD = !1;
+               continue
+             }
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L485` → after: `L26965-L26967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26965-L26967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26965-L26967) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L485)

```diff
-       return `/docs/${Bp(pp)}/${op+1}.md`
+       for (let FD = JD; FD < DD.length; FD++)
+         if (tD(DD[FD])) return FD;
+       return DD.length
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L490-L493` → after: `L26971-L26998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R26971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L26971-L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L26971-L26998) · [Before (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L490-L493)

```diff
-       const op = bp.exec(pp);
-       return null === op ? null : {
-         name: op[1],
-         part: void 0 === op[2] ? null : Number(op[2])
+       return "\n" === DD || "\r" === DD || "\u2028" === DD || "\u2029" === DD
+     }
+     class eD extends Error {}
+     const yD = 3600,
+       hD = /^(\d+(\.\d*)?|\.\d+)$/;
+ 
+     function rD(DD, JD) {
+       const FD = hD.test(DD) ? Number(DD) : NaN;
+       if (!(FD >= 0 && FD <= yD)) throw new eD(`${JD}: keyframe time "${DD}" must be a number of seconds from 0 to ${yD}`);
+       return FD
+     }
+ 
+     function GD(DD, JD) {
+       const FD = DD.lerp_mode;
+       if (void 0 === FD || "linear" === FD) return !1;
+       if ("catmullrom" === FD) return !0;
+ ... (12 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L499-L502` → after: `L27028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L27028) · [Before (L499-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L499-L502)

```diff
-       const op = qp.exec(pp);
-       if (null === op) return null;
-       const [, gp = "", Zp] = op;
-       return void 0 === Zp ? Ip(gp) : lp(gp, Number(Zp) - 1)
+       return "number" === typeof DD ? 0 === DD ? 0 : -DD : uD(DD)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L506` → after: `L27032-L27046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27032-L27046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L27032-L27046) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L506)

```diff
-       return `/docsHtml/${Bp(pp)}.html`
+       let JD = !1;
+       for (let sD = 0; sD < DD.length; sD++) {
+         const UD = DD[sD],
+           xD = DD[sD + 1];
+         void 0 !== xD && 2 === xD.dataPoints.length && (FD = UD.dataPoints[UD.dataPoints.length - 1], kD = xD.dataPoints[0], String(FD[0]) === String(kD[0]) && String(FD[1]) === String(kD[1]) && String(FD[2]) === String(kD[2])) ? (xD.dataPoints.splice(0, 1), nD(UD), JD = !0) : vo … [truncated]
+       }
+       var FD, kD
+     }
+ 
+     function nD(DD) {
+       DD.step = !0, DD.catmullRom = !1
+     }
+ 
+     function qD(DD) {
+       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L509` → after: `L27049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L27049) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L509)

```diff
-   41252: (pp, op, gp) => {
+   45129: (DD, JD, FD) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L511` → after: `L27051-L27833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27051-L27833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L27051-L27833) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L511)

```diff
-       e: () => Tp
+       b: () => xF
+     });
+     const kD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
+       sD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
+       UD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
+       xD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       dD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
+       uD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       pD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
+       zD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
+       jD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       tD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Camel","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","hi … [truncated]
+       eD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Capitano Explovissimo","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       yD = JSON.parse('{"format_version":"1.8.0","animations":{"animation.car.front_roll":{"loop":true,"animation_length":1,"bones":{"FrontLeftWheel":{"rotation":["q.anim_time * 360",0,0]},"FrontRightWheel":{"rotation":["q.anim_time * 360",0,0]}}},"animation.car.back_roll":{"loop … [truncated]
+       hD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Cave Golem","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.336,"offset":11.92,"min":41.28,"max":64.16,"rise":12,"fall":12},"armsFree":{"from":"aimi … [truncated]
+       rD = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"City Mini","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpeed","mi … [truncated]
+ ... (767 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L513` → after: `L27835-L27879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27835-L27879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L27835-L27879) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L513)

```diff
-     var Zp = gp(129);
+     var kD = FD(870),
+       sD = FD(12684),
+       UD = FD(45299);
+ 
+     function xD(DD, JD) {
+       return null !== JD && void 0 !== JD ? JD : DD ? 0 : kD.g.ezBridgeGrowMs
+     }
+     const dD = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+ 
+     function uD(DD, JD, FD, kD, sD) {
+       for (const [UD, xD, uD] of dD) {
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/124.js` (Changed code · before: `L517` → after: `L27899-L27920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851R27899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-74918bc08f94a5e52c17ff4cfce213b6e2ac95323f494d0403b2a026ea1f5851) · [After (L27899-L27920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/124.js#L27899-L27920) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/124.js#L517)

```diff
-       return null !== (op = null === (gp = (0, Zp.o)(pp)) || void 0 === gp ? void 0 : gp.defaultListedVariation) && void 0 !== op ? op : pp
+       const UD = DD.msPerRound,
+         xD = kD(JD.fireRate),
+         dD = void 0 === xD ? void 0 : 60 / xD * 1e3,
+         uD = null !== dD && void 0 !== dD ? dD : UD,
+         pD = kD(JD.fireRateWithHeldTouch),
+         zD = void 0 === pD ? uD : 60 / pD * 1e3,
+         jD = kD(JD.cadenceMs),
+         tD = null !== (FD = null !== (sD = null !== jD && void 0 !== jD ? jD : dD) && void 0 !== sD ? sD : DD.cadenceMs) && void 0 !== FD ? FD : UD,
+         eD = void 0 !== (yD = JD.equipDelay) && null !== yD && yD >= 0 ? yD : void 0;
+       var yD;
+       const hD = JD => null !== eD && void 0 !== eD ? eD : JD || void 0 !== jD ? void 0 : DD.equipDelay;
+       return {
+         mouseMs: uD,
+         touchMs: zD,
+         cadenceMs: tD,
+         mouseEquipDelay: hD(void 0 !== xD),
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/125.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/125.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L2)

```diff
- export const ids = [125, 297];
+ export const ids = [125];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L4)

```diff
-   40762: (pp, op, gp) => {
+   11944: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L6-L7)

```diff
-       d: () => Dp,
-       f: () => Op
+       e: () => dD,
+       h: () => UD,
+       l: () => xD,
+       n: () => uD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L9-L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L9-L11)

```diff
-     var Zp = gp(6053);
-     let Tp = null,
-       zp = null;
+     var kD = FD(2742);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L36` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L15) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L36)

```diff
-       return null !== (op = null === (gp = Tp) || void 0 === gp ? void 0 : gp.has(pp)) && void 0 !== op && op
+       return null !== (DD = null === (JD = kD.e.get("_spectatorHud")) || void 0 === JD ? void 0 : JD.watchingId) && void 0 !== DD ? DD : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L85-L101` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L18-L19) · [Before (L85-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L85-L101)

```diff
-     function Rp(pp) {
-       return `team-${pp.iconName}`
-     }
-     const Fp = new Map;
-     for (const [kp, Mp] of Object.entries(vp)) {
-       const pp = Rp(Mp),
-         op = Vp.E[kp];
-       op && Fp.set(op.toLowerCase(), {
-         icon: pp,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
- ... (1 more removed lines; see GitHub link above)
+     function UD() {
+       return null !== sD()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L107-L109` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L23-L24) · [Before (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L107-L109)

```diff
-       if (pp !== Ap) {
-         Ap = pp;
-         for (const pp of yp) pp()
+       return function() {
+         UD() || DD(...arguments)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L113-L115` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L28-L31) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L113-L115)

```diff
-     function Jp(pp) {
-       var op;
-       return "string" === typeof pp && Ap && null !== (op = Fp.get(pp.toLowerCase())) && void 0 !== op ? op : null
+     function dD(DD, JD) {
+       if (null === DD || void 0 === DD) return !1;
+       const FD = sD();
+       return null === FD ? JD(DD) : `${DD}` === `${FD}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L119-L121` → after: `L35-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L35-L39) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L119-L121)

```diff
-       return yp.add(pp), () => {
-         yp.delete(pp)
-       }
+       let JD = sD();
+       return kD.e.subscribe("_spectatorHud", (() => {
+         const FD = sD();
+         FD !== JD && (JD = FD, DD(FD))
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L124` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L42) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L124)

```diff
-   40660: (pp, op, gp) => {
+   42225: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L126-L127` → after: `L44-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L44-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L44-L55) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L126-L127)

```diff
-       e: () => Tp,
-       h: () => Op
+       B: () => qD,
+       C: () => cD,
+       c: () => pD,
+       d: () => hD,
+       g: () => SD,
+       h: () => LD,
+       k: () => nD,
+       n: () => fD,
+       r: () => rD,
+       u: () => yD,
+       v: () => BD,
+       x: () => ID
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L129` → after: `L57-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L57-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L57-L66) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L129)

```diff
-     var Zp = gp(10737);
+     var kD = FD(1815),
+       sD = FD(42227),
+       UD = FD(22);
+     const xD = "clientGameCraftableMarksChanged",
+       dD = "clientGameCraftableLocksChanged",
+       uD = "clientGameCraftableOrderChanged",
+       pD = "selectCraftable";
+     let zD = new Set,
+       jD = new Map,
+       tD = new Map;
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L131-L137` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L68-L69) · [Before (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L131-L137)

```diff
-     function Tp(pp) {
-       const [op, gp, , , Zp] = pp.icon;
-       return {
-         width: op,
-         height: gp,
-         path: "string" === typeof Zp ? Zp : Zp.join(" ")
-       }
+     function eD() {
+       return zD
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L144-L145` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L73-L74) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L144-L145)

```diff
-       var op;
-       return null !== (op = zp.get(pp)) && void 0 !== op ? op : null
+       const JD = new Set(DD);
+       (0, sD.e)(JD, zD) || (zD = JD, UD.h.zj(xD, zD))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L169-L170` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L90) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L169-L170)

```diff
-       Tp = pp, zp++, (0, Zp.d)();
-       for (const op of Op) op()
+       DD.length === tD.size && DD.every(((DD, JD) => tD.get(DD) === JD)) || (tD = new Map(DD.map(((DD, JD) => [DD, JD]))), UD.h.zj(uD, tD))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L173-L174` → after: `L93-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L93-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L93-L124) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L173-L174)

```diff
-     function Ip(pp) {
-       Op.add(pp)
+     function LD(DD, JD, FD, kD) {
+       if (! function(DD, JD, FD) {
+           return DD.size > 0 || JD.size > 0 || FD.size > 0
+         }(JD, FD, kD)) return DD;
+       const sD = DD => {
+         const kD = FD.get(DD.name);
+         var sD;
+         return kD ? null !== (sD = kD.stepsAway) && void 0 !== sD ? sD : 1 : JD.has(DD.name) ? -1 : 0
+       };
+       return [...DD].sort(((DD, JD) => sD(DD) - sD(JD) || ((DD, JD) => {
+         const FD = kD.get(DD.name),
+           sD = kD.get(JD.name);
+         return void 0 === FD || void 0 === sD ? (void 0 === FD ? 1 : 0) - (void 0 === sD ? 1 : 0) : Number(JD.haveIngredients) - Number(DD.haveIngredients) || FD - sD
+       })(DD, JD)))
+     }
+ 
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L187-L189` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L128) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L187-L189)

```diff
-       return Tp ??= gp.e(84).then((() => gp(44617))).catch((pp => {
-         throw Tp = null, pp
-       })), Tp
+       yD([]), rD(new Map), BD([])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L193-L198` → after: `L132-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L132-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L132-L140) · [Before (L193-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L193-L198)

```diff
-       return zp ??= Promise.all([Op(), (0, Zp.f)()]).then((pp => {
-         let [op] = pp;
-         return op
-       }), (pp => {
-         throw zp = null, pp
-       })), zp
+       return (0, kD.b)(xD, eD)
+     }
+ 
+     function ID() {
+       return (0, kD.b)(dD, hD)
+     }
+ 
+     function cD() {
+       return (0, kD.b)(uD, GD)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L201` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L143) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L201)

```diff
-   40668: (pp, op, gp) => {
+   41976: (DD, JD, FD) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L203` → after: `L145-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L145-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L145-L150) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L203)

```diff
-       c: () => vp
+       b: () => xD,
+       e: () => hD,
+       h: () => sD,
+       l: () => dD,
+       n: () => pD,
+       o: () => tD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L205-L225` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L152-L155) · [Before (L205-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L205-L225)

```diff
-     var Zp = gp(7465),
-       Tp = gp(1597),
-       zp = gp(756),
-       Op = gp(2678),
-       Dp = gp(40674),
-       ap = gp(40653);
-     const Bp = 10,
-       Ip = 3,
-       lp = 3,
-       bp = [{
-         healthFraction: .25,
-         colour: "#ff0000"
-       }, {
-         healthFraction: .5,
-         colour: "#ffaa00"
-       }, {
- ... (5 more removed lines; see GitHub link above)
+     var kD = FD(41981);
+     const sD = "data-camera-fade",
+       UD = "data-catches-game-presses",
+       xD = "data-camera-fade-layer";
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L228` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L158) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L228)

```diff
-       return "object" !== typeof pp || null === pp || Array.isArray(pp) ? void 0 : pp
+       return DD instanceof Element && DD.hasAttribute(UD)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L230` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L160) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L230)

```diff
-     const ip = new Set(Zp.e);
+     let uD = null;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L232-L233` → after: `L162-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L162-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L162-L171) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L232-L233)

```diff
-     function Up(pp, op) {
-       return "string" === typeof pp ? (0, ap.p)(pp, op) : op
+     function pD(DD) {
+       uD = DD
+     }
+ 
+     function zD() {
+       const DD = document.createElement("div"),
+         {
+           style: JD
+         } = DD;
+       return JD.position = "absolute", JD.left = "0", JD.right = "0", JD.pointerEvents = "none", DD
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L237` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L175-L176) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L237)

```diff
-       return Up(pp.width, Ip)
+       const JD = zD();
+       return JD.style[DD] = "0", JD.style.height = 100 * kD.e + "%", JD.style.background = "#000000", JD.style.pointerEvents = "auto", tD(JD), JD
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L240-L243` → after: `L179-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L179-L187) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L240-L243)

```diff
-     function dp(pp, op) {
-       var gp;
-       const Zp = null !== (gp = pp.applyTo) && void 0 !== gp ? gp : "both";
-       return "both" === Zp || Zp === op
+     function tD(DD) {
+       DD.setAttribute(UD, "");
+       const JD = ["touchstart", "touchmove", "touchend", "touchcancel"];
+       DD.addEventListener("mousedown", yD), DD.addEventListener("contextmenu", eD);
+       for (const FD of JD) DD.addEventListener(FD, eD);
+       return () => {
+         DD.removeAttribute(UD), DD.removeEventListener("mousedown", yD), DD.removeEventListener("contextmenu", eD);
+         for (const FD of JD) DD.removeEventListener(FD, eD)
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L247-L248` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L191) · [Before (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L247-L248)

```diff
-       const op = rp(pp);
-       return "glow" === pp.style ? op * lp : Math.ceil(op / 2) + 1
+       DD.preventDefault(), DD.stopPropagation()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L251-L280` → after: `L194-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L194-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L194-L201) · [Before (L251-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L251-L280)

```diff
-     function vp(pp, op, gp) {
-       var Zp, Ip;
-       const vp = null !== (Zp = Cp(pp.info)) && void 0 !== Zp ? Zp : {},
-         Sp = "string" === typeof pp.name ? pp.name : "",
-         Rp = vp.subtitle;
-       if (Array.isArray(vp.content) && 0 === vp.content.length && !(Array.isArray(Rp) && Rp.length > 0)) return null;
-       const Fp = "number" === typeof pp.hideNameSeed ? pp.hideNameSeed : null,
-         Ap = "" === Sp || !0 === pp.mesh ? Sp : (0, Tp.d)(Sp, !gp.canSeeRealPlayerNames, Fp);
-       if (!Ap && !vp.content) return null;
-       const yp = "string" === typeof pp.colour ? pp.colour : "default",
-         sp = Object.hasOwn(zp.r, yp) ? zp.r[yp] : void 0,
-         Jp = vp.content ? (0, ap.j)(vp.content, ap.b.DEFAULT_FONT_SIZE, gp, sp) : [{
-           kind: "text",
-           text: Ap,
-           size: ap.b.DEFAULT_FONT_SIZE,
-           colour: sp
- ... (14 more removed lines; see GitHub link above)
+     function yD(DD) {
+       eD(DD);
+       const JD = document.activeElement;
+       JD instanceof HTMLElement && JD !== document.body && JD.blur()
+     }
+     class hD {
+       constructor(DD) {
+         this.getContainer = DD, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L282-L315` → after: `L203-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L203-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L203-L211) · [Before (L282-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L282-L315)

```diff
-       Lp.push(...Jp);
-       const np = kp && "" !== Sp ? gp.socialBadge(Sp) : null;
-       null !== np && Lp.push({
-         kind: "rank",
-         rank: Op.j[np]
-       }), "number" === typeof pp.Wa && Lp.push({
-         kind: "text",
-         text: ` ${pp.Wa}m`,
-         size: ap.b.DEFAULT_FONT_SIZE,
-         colour: "#cef3ff"
-       });
-       const Xp = Rp ? (0, ap.j)(Rp, ap.b.DEFAULT_SUBTITLE_FONT_SIZE, gp) : null,
-         mp = "string" === typeof vp.backgroundColor ? vp.backgroundColor : "#22283b",
-         Wp = "string" === typeof vp.subtitleBackgroundColor ? vp.subtitleBackgroundColor : "#1a1e2d",
-         cp = Cp(vp.healthbar),
-         Gp = Cp(vp.border),
- ... (18 more removed lines; see GitHub link above)
+       setFade(DD, JD) {
+         var FD;
+         if (!this.elements && JD <= 0) return;
+         const {
+           fade: kD
+         } = this.getElements(), sD = null !== (FD = uD) && void 0 !== FD ? FD : this.getContainer();
+         kD.parentElement !== sD && sD.appendChild(kD);
+         const UD = this.markHost(JD > 0 ? uD : null, JD >= 1);
+         (DD !== this.colour || JD !== this.alpha || UD) && (DD !== this.colour && (kD.style.background = DD), kD.style.opacity = String(JD), kD.style.display = JD > 0 ? "" : "none", this.fadeKeeperHosts(JD), this.colour = DD, this.alpha = JD)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L317-L392` → after: `L213-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L213-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L213-L256) · [Before (L317-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L317-L392)

```diff
-       const Np = Hp.height + Yp.height + ep + fp,
-         po = Hp.width + ap.b.HORIZONTAL_PADDING,
-         oo = Yp.width + ap.b.HORIZONTAL_PADDING,
-         go = Math.max(po, oo),
-         Zo = (Kp - go) / 2,
-         To = Math.max(xp.height, Qp);
-       return {
-         width: Kp,
-         height: Np,
-         draw: pp => {
-           const op = [];
-           if (pp.fillStyle = mp, pp.fillRect(Zo, To, go, Hp.height), (0, ap.o)(Lp, (Kp - po) / 2 + ap.b.HORIZONTAL_PADDING / 2, To, Hp.height, pp, gp, op), Xp) {
-             const Zp = To + Hp.height;
-             pp.fillStyle = Wp, pp.fillRect(Zo, Zp, go, Yp.height), (0, ap.o)(Xp, (Kp - oo) / 2 + ap.b.HORIZONTAL_PADDING / 2, Zp, Yp.height, pp, gp, op)
-           }
-           let Zp = null;
- ... (60 more removed lines; see GitHub link above)
+       fadeKeeperHosts(DD) {
+         var JD;
+         const FD = null === (JD = this.markedHost) || void 0 === JD ? void 0 : JD.parentElement;
+         if (FD)
+           for (const kD of FD.querySelectorAll("[data-camera-keeper-host]")) kD.style.setProperty("--camera-fade-alpha", String(DD))
+       }
+       setLetterbox(DD, JD) {
+         if (DD === this.letterbox) return;
+         if (!this.elements && !DD) return;
+         const {
+           top: FD,
+           bottom: kD
+         } = this.getElements();
+         this.letterbox = DD;
+         const sD = !JD || "function" === typeof window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "none" : "transform 400ms ease-in-out";
+         FD.style.transition = sD, kD.style.transition = sD, FD.style.transform = DD ? "translateY(0)" : "translateY(-100%)", kD.style.transform = DD ? "translateY(0)" : "translateY(100%)"
+ ... (28 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L396` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L260) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L396)

```diff
-   40653: (pp, op, gp) => {
+   42161: (DD, JD, FD) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L399` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L263-L264) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L399)

```diff
-       f: () => Vp,
+       e: () => sD,
+       i: () => tD,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L401-L402` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L266) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L401-L402)

```diff
-       m: () => Rp,
-       n: () => Sp,
+       l: () => dD,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L405` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L269-L271) · [Before (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L405)

```diff
-       r: () => jp
+       q: () => pD,
+       t: () => uD,
+       u: () => zD
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L407-L420` → after: `L273-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L273-L276) · [Before (L407-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L407-L420)

```diff
-     var Zp = gp(756),
-       Tp = gp(432),
-       zp = gp(2787),
-       Op = gp(40660);
-     const Dp = {
-         DEFAULT_FONT_SIZE: 47,
-         DEFAULT_SUBTITLE_FONT_SIZE: 30,
-         HORIZONTAL_PADDING: 30,
-         VERTICAL_PADDING: 22,
-         TEXT_SHADOW_WIDTH: 2,
-         LINE_SPACING: 8,
-         EFFECT_ICON_SIZE: 70
-       },
-       ap = 41;
+     const kD = Math.PI / 2 - .001,
+       sD = .0066 * Math.PI / 180,
+       UD = 2 * Math.PI,
+       xD = 1e-9;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L422-L423` → after: `L278-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L278-L284) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L422-L423)

```diff
-     function Bp(pp) {
-       return `bolder ${pp}px 'Jetbrains Mono'`
+     function dD(DD, JD) {
+       JD.heading = DD.heading, JD.pitch = DD.pitch
+     }
+ 
+     function uD(DD, JD) {
+       const FD = JD - DD;
+       return FD - UD * Math.floor((FD + Math.PI) / UD)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L427` → after: `L288-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L288-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L288-L290) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L427)

```diff
-       return "object" === typeof pp && null !== pp
+       if (!Number.isFinite(DD)) return DD;
+       const JD = DD - UD * Math.floor(DD / UD);
+       return JD < UD ? JD : 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L431-L432` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L294) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L431-L432)

```diff
-       const gp = "number" === typeof pp ? pp : "string" === typeof pp ? Number(pp.replace("px", "")) : NaN;
-       return Number.isFinite(gp) && gp > 0 ? gp : op
+       return DD + uD(DD, JD)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L436` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L298) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L436)

```diff
-       return Ip(pp) ? pp : void 0
+       return Math.max(-kD, Math.min(kD, DD))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L439-L441` → after: `L301-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L301-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L301-L308) · [Before (L439-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L439-L441)

```diff
-     function jp(pp) {
-       const op = "number" === typeof pp ? Zp.s[pp] : pp;
-       return "string" === typeof op && Object.hasOwn(Zp.j, op) ? Zp.j[op] : void 0
+     function tD(DD, JD, FD) {
+       const kD = Math.cos(JD);
+       return FD[0] = kD * Math.sin(DD), FD[1] = -Math.sin(JD), FD[2] = kD * Math.cos(DD), FD
+     }
+ 
+     function eD(DD, JD, FD, kD) {
+       const sD = Math.sqrt(DD * DD + FD * FD);
+       return sD < xD && Math.abs(JD) < xD || (sD >= xD && (kD.heading = Math.atan2(DD, FD)), kD.pitch = jD(Math.atan2(-JD, sD) + 0)), kD
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L445` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L312) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L445)

```diff
-       return "string" === typeof pp ? pp : Ip(pp) ? "string" === typeof pp.translationKey ? op.translate(pp.translationKey, pp.params).map((pp => "string" === typeof pp ? pp : pp.icon)).join("") : "string" === typeof pp.entityName ? op.shownPlayerName(pp.entityName) : "" : void 0 … [truncated]
+       return eD(DD[0], DD[1], DD[2], JD)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L448-L506` → after: `L315-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L315-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L315-L335) · [Before (L448-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L448-L506)

```diff
-     function Cp(pp, op, gp, Zp) {
-       if (!Array.isArray(pp)) return [];
-       const zp = [];
-       for (const Bp of pp) {
-         var Op, ap;
-         if (Ip(Bp) && "chatTag" in Bp) {
-           zp.push({
-             kind: "rank",
-             rank: Bp
-           });
-           continue
-         }
-         if (Ip(Bp) && "icon" in Bp && !("mainRGB" in Bp)) {
-           const pp = bp(Bp.style);
-           zp.push({
-             kind: "icon",
- ... (43 more removed lines; see GitHub link above)
+     function hD(DD, JD, FD) {
+       return eD(JD[0] - DD[0], JD[1] - DD[1], JD[2] - DD[2], FD)
+     }
+   },
+   42436: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => tD,
+       e: () => pD,
+       f: () => jD,
+       g: () => zD
+     });
+     var kD = FD(42161);
+     const sD = -10 * Math.PI / 180,
+       UD = 80 * Math.PI / 180,
+       xD = 10 * Math.PI / 180;
+     let dD = 0,
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L510` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L339) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L510)

```diff
-       return void 0 !== pp && "rank" !== pp.kind
+       DD.dragHeading = dD, DD.dragPitch = uD, dD = 0, uD = 0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L513-L516` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L342-L343) · [Before (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L513-L516)

```diff
-     function Up(pp, op) {
-       const gp = ip(pp),
-         Zp = ip(op);
-       return void 0 === pp && !Zp || !gp && void 0 === op ? 0 : gp !== Zp ? .5 * Dp.HORIZONTAL_PADDING : 0
+     function jD() {
+       dD = 0, uD = 0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L520` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L407) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L520)

```diff
-       return "rank" === pp.kind ? Dp.DEFAULT_FONT_SIZE : pp.size
+       return Math.min(1, Math.max(0, DD))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L524-L527` → after: `L411-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L411-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L411-L413) · [Before (L524-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L524-L527)

```diff
-       return "icon" === pp.kind ? pp.size : "rank" === pp.kind ? pp.rank.icon === Zp.k ? zp.d + Dp.HORIZONTAL_PADDING : function(pp, op) {
-         const gp = op.rankIcon(pp.rank.icon);
-         return gp ? ap * (gp.width / gp.height) : ap
-       }(pp, gp) + Dp.HORIZONTAL_PADDING : (gp.glyphsShown(pp.text), op.font = Bp(pp.size), op.measureText(pp.text).width)
+       const kD = 1 - FD,
+         sD = FD * FD;
+       return 3 * (kD * kD) * FD * DD + 3 * kD * sD * JD + sD * FD
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L531-L545` → after: `L417-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L417-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L417-L439) · [Before (L531-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L531-L545)

```diff
-       if (0 === pp.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let Zp = 0;
-       for (const Op of pp) Zp = Math.max(Zp, rp(Op));
-       const Tp = [];
-       let zp = Up(void 0, pp[0]);
-       for (let Op = 0; Op < pp.length; Op++) {
-         const Zp = zp;
-         zp += dp(pp[Op], op, gp), zp += Up(pp[Op], pp[Op + 1]), Tp.push({
-           x: Zp,
-           width: zp - Zp
-         })
+       const kD = 1 - FD;
+       return 3 * (kD * kD) * DD + 6 * kD * FD * (JD - DD) + 3 * (FD * FD) * (1 - JD)
+     }
+ 
+     function zD(DD, JD) {
+       const FD = dD(DD);
+       if (0 === FD || 1 === FD) return FD;
+       const kD = dD(JD[0]),
+         sD = JD[1],
+         UD = dD(JD[2]),
+         xD = JD[3];
+       if (kD === sD && UD === xD) return FD;
+       let zD = FD,
+         jD = !1;
+       for (let tD = 0; tD < 8; tD++) {
+         const DD = uD(kD, UD, zD) - FD;
+ ... (7 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L547-L550` → after: `L441-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L441-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L441-L449) · [Before (L547-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L547-L550)

```diff
-       return {
-         width: zp,
-         height: Zp + Dp.VERTICAL_PADDING,
-         sizes: Tp
+       if (!jD) {
+         let DD = 0,
+           JD = 1;
+         zD = FD;
+         for (let sD = 0; sD < 12; sD++) {
+           const sD = uD(kD, UD, zD);
+           if (Math.abs(sD - FD) < 1e-6) break;
+           FD > sD ? DD = zD : JD = zD, zD = (DD + JD) / 2
+         }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L554-L558` → after: `L454-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L454-L465) · [Before (L554-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L554-L558)

```diff
-     function vp(pp, op, gp, Zp, Tp, zp, Op) {
-       op += Up(void 0, pp[0]);
-       for (let Dp = 0; Dp < pp.length; Dp++) {
-         const ap = Sp(pp[Dp], op, gp, Zp, Tp, zp, Op);
-         op += 0 === ap ? 0 : ap + Up(pp[Dp], pp[Dp + 1])
+     function jD(DD) {
+       switch (DD) {
+         case "linear":
+           return kD;
+         case "easeIn":
+           return sD;
+         case "easeOut":
+           return UD;
+         case "easeInOut":
+           return xD;
+         default:
+           return DD
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L562-L608` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L497-L498) · [Before (L562-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L562-L608)

```diff
-     function Sp(pp, op, gp, Tp, Ip, lp, bp, jp) {
-       var qp;
-       if ("icon" === pp.kind) {
-         const Zp = (0, Op.h)(pp.icon);
-         var Cp;
-         if (Zp) return function(pp, op, gp, Zp, Tp, zp) {
-           const Op = Zp / Math.max(pp.width, pp.height);
-           Fp(zp, new Path2D(pp.path), op + (Zp - pp.width * Op) / 2, gp + (Zp - pp.height * Op) / 2, Op, Tp, "black")
-         }(Zp, op, gp + Dp.VERTICAL_PADDING / 2, pp.size, null !== (Cp = pp.colour) && void 0 !== Cp ? Cp : "white", Ip), pp.size;
-         const Tp = lp.iconImage(pp.icon);
-         return Tp && bp.push({
-           image: Tp,
-           x: op,
-           y: gp + Dp.VERTICAL_PADDING / 2,
-           size: pp.size
-         }), pp.size
- ... (31 more removed lines; see GitHub link above)
+     function jD(DD) {
+       zD = DD
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L611-L618` → after: `L501-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L501-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L501-L503) · [Before (L611-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L611-L618)

```diff
-     function Rp(pp, op) {
-       for (const {
-           image: gp,
-           x: Zp,
-           y: Tp,
-           size: zp
-         }
-         of pp) op.imageSmoothingEnabled = !1, op.drawImage(gp, Zp, Tp, zp, zp)
+     function tD() {
+       const DD = zD;
+       return zD = null, DD
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L621-L625` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L506-L507) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L621-L625)

```diff
-     function Fp(pp, op, gp, Zp, Tp, zp, Op) {
-       const ap = Dp.TEXT_SHADOW_WIDTH;
-       for (const Dp of [-1, 1])
-         for (const zp of [-1, 1]) Ap(pp, op, gp + ap * Dp, Zp + ap * zp, Tp, Op);
-       Ap(pp, op, gp, Zp, Tp, zp)
+     function eD(DD) {
+       return "refetchCode" === DD || DD === kD.f || DD === kD.e || "devDownloadJson" === DD || DD.startsWith("Plugin")
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L628-L629` → after: `L510-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L510-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L510-L574) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L628-L629)

```diff
-     function Ap(pp, op, gp, Zp, Tp, zp) {
-       pp.save(), pp.translate(gp, Zp), pp.scale(Tp, Tp), pp.fillStyle = zp, pp.fill(op), pp.restore()
+     function yD(DD, JD) {
+       if ("refetchCode" !== DD)
+         if (DD !== kD.f)
+           if (DD !== kD.e)
+             if ("Plugin|WorldBuilder|WorldLinked" !== DD)
+               if ("Plugin|MobAiPlugin|ShowPetUi" !== DD)
+                 if (DD !== dD.e)
+                   if (DD !== sD)
+                     if (DD !== xD.g) Promise.all([FD.e(153), FD.e(149), FD.e(144)]).then((() => FD(55812))).then((FD => {
+                       let {
+                         runClientGameMessage: kD
+                       } = FD;
+                       kD(DD, JD)
+                     })).catch((JD => {
+                       console.error(`Game message ${DD} failed`, JD)
+                     }));
+ ... (49 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L632` → after: `L577-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L577-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L577-L580) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L632)

```diff
-   40728: (pp, op, gp) => {
+   42227: (DD, JD, FD) => {
+     function kD(DD, JD) {
+       return DD.size === JD.size && [...DD].every((DD => JD.has(DD)))
+     }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L634-L635` → after: `L582-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L582-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L582-L587) · [Before (L634-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L634-L635)

```diff
-       c: () => go,
-       d: () => ao,
+       e: () => kD
+     })
+   },
+   7553: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L637-L642` → after: `L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L589) · [Before (L637-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L637-L642)

```diff
-       j: () => Np,
-       k: () => po,
-       l: () => oo,
-       o: () => bo,
-       p: () => Kp,
-       r: () => tp
+       k: () => dD
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L644-L659` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L591-L592) · [Before (L644-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L644-L659)

```diff
-     var Zp = gp(7465),
-       Tp = gp(40769),
-       zp = gp(38252),
-       Op = gp(6047),
-       Dp = gp(6041),
-       ap = gp(1892),
-       Bp = gp(40646),
-       Ip = gp(106),
-       lp = gp(1591),
-       bp = gp(40674),
-       jp = gp(40731),
-       qp = gp(441),
-       Cp = gp(40735);
-     const ip = "Jetbrains Mono",
-       Up = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
-       rp = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
+     var kD = FD(4121),
+       sD = FD(7559);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L662-L665` → after: `L595-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L595-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L595-L599) · [Before (L662-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L662-L665)

```diff
-       return pp.split(",").map((pp => {
-         const [op, gp = op] = pp.slice(2).split("-");
-         return [parseInt(op, 16), parseInt(gp, 16)]
-       }))
+       let {
+         action: JD,
+         flags: FD
+       } = DD;
+       return "mid-fire" === JD && 0 !== (FD & kD.b.AltLeftClick)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L667-L671` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L601) · [Before (L667-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L667-L671)

```diff
-     const Vp = {
-         latin: dp(Up),
-         rest: dp(rp)
-       },
-       vp = new RegExp(`[${Vp.rest.map((pp=>{let[op,gp]=pp;return`\\u{${op.toString(16)}}-\\u{${gp.toString(16)}}`})).join("")}]`, "u");
+     const xD = new Set;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L674-L675` → after: `L604-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L604-L605) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L674-L675)

```diff
-       return op => {
-         console.warn(`[bloxd-wasm-client] the text font's ${pp} file did not load`, op)
+       return xD.add(DD), () => {
+         xD.delete(DD)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L678-L704` → after: `L608-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L608-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L608-L635) · [Before (L678-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L678-L704)

```diff
-     const Rp = ["latin", "rest"];
-     const Fp = new Set,
-       Ap = new Set;
-     let yp = !1;
-     var sp = gp(40753),
-       Jp = gp(11054),
-       Lp = gp(10484),
-       kp = gp(10657),
-       Mp = gp(10759),
-       np = gp(10890),
-       Xp = gp(10907),
-       mp = gp(10923),
-       Wp = gp(40660);
-     const cp = {
-         youtube: Jp.g,
-         "person-military-pointing": Lp.g,
- ... (11 more removed lines; see GitHub link above)
+ 
+     function uD(DD) {
+       const JD = sD.e[255 & DD];
+       if (void 0 === JD) return;
+       const FD = DD >>> 8 & 255,
+         UD = {
+           action: JD,
+           down: 0 !== (FD & kD.b.Down),
+           flags: FD,
+           press: DD >>> 16
+         };
+       for (const kD of xD) kD(UD)
+     }
+   },
+   42108: (DD, JD, FD) => {
+     FD.d(JD, {
+ ... (12 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L706-L718` → after: `L637-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L637-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L637-L643) · [Before (L706-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L706-L718)

```diff
-     const Pp = new Set;
-     const Hp = 397,
-       Yp = 1,
-       xp = {
-         translate: pp => [pp],
-         keyBindingText: pp => pp,
-         socialBadge: () => null,
-         hiddenNames: {},
-         loadsFontRest: !1
-       };
-     let Qp = null,
-       Ep = 0,
-       hp = "none";
+     const zD = [0, 0];
+ 
+     function jD(DD, JD) {
+       if (pD = 0 !== DD || 0 !== JD, (0, xD.e)() && pD) return !1;
+       const FD = (0, UD.s)(sD.j.Joystick, 0, DD, JD, 0);
+       return FD && (zD[0] = DD, zD[1] = JD), FD
+     }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L723` → after: `L648-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L648-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L648-L656) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L723)

```diff
-     const ep = new Set;
+     const eD = {
+       Action1: 1,
+       Action2: 2,
+       Action3: 3,
+       Attack: 4,
+       Use: 5,
+       Interact: 6,
+       Boost: 7
+     };
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L726-L728` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L659) · [Before (L726-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L726-L728)

```diff
-       return ep.add(pp), () => {
-         ep.delete(pp)
-       }
+       return DD.classList.contains("TouchKeyHit") && rD() ? null : DD.firstElementChild
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L788` → after: `L663-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L663-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L663-L669) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L788)

```diff
-       Object.assign(xp, pp), xp.loadsFontRest && Np.loadRest(), Kp(!1)
+       return DD.classList.contains("TouchKeyHit") && !DD.classList.contains("CanvasZone") ? {
+         whole: !rD(),
+         keyBox: null
+       } : {
+         whole: !1,
+         keyBox: GD(yD(DD))
+       }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L791-L802` → after: `L672-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L672-L673) · [Before (L791-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L791-L802)

```diff
-     function oo(pp) {
-       if (pp === Qp) return;
-       const op = Qp;
-       Qp = pp,
-         function(pp) {
-           if (yp) return !0;
-           const op = pp.flatMap((pp => null === pp ? [] : [(0, qp.sc)(pp)]));
-           for (const gp of Ap)
-             for (const pp of op)
-               if (gp.includes(pp)) return !0;
-           return !1
-         }([op, pp]) && Kp()
+     function rD() {
+       return document.documentElement.classList.contains(dD.m)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L806-L807` → after: `L677-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L677-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L677-L680) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L806-L807)

```diff
-       if ("none" === hp || null === pp) return;
-       pp(Hp, "all" === hp ? 0 : Yp, new Uint8Array(0)) && (hp = "none")
+       return !(DD instanceof HTMLElement) || DD.offsetWidth <= 0 || DD.offsetHeight <= 0 ? null : {
+         width: DD.offsetWidth,
+         height: DD.offsetHeight
+       }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L812-L854` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L683-L685) · [Before (L812-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L812-L854)

```diff
-     function zo(pp, op, gp) {
-       var Zp;
-       const Tp = gp ? `${pp}#${gp.join(",")}` : pp,
-         zp = Zo.get(Tp);
-       if (zp) return zp.image;
-       const Op = {
-         image: null !== (Zp = To.get(Tp)) && void 0 !== Zp ? Zp : null
-       };
-       return Zo.set(Tp, Op), op().then((async pp => {
-         if (null === pp) return null;
-         const op = new Image;
-         op.crossOrigin = "anonymous", op.src = pp, await op.decode();
-         const Zp = await createImageBitmap(op);
-         if (!gp) return Zp;
-         try {
-           return function(pp, op) {
- ... (27 more removed lines; see GitHub link above)
+     function BD(DD, JD) {
+       const FD = DD => Math.min(65535, Math.round(4 * DD));
+       return (FD(DD) | FD(JD) << 16) >>> 0
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L858-L861` → after: `L689-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L689-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L689-L693) · [Before (L858-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L858-L861)

```diff
-       return Oo.has(pp) ? zo(`icon:${pp}`, (async () => {
-         var op, gp;
-         return null !== (op = null === (gp = (0, jp.f)()) || void 0 === gp ? void 0 : gp.textureUrl(pp)) && void 0 !== op ? op : (await (0, sp.d)()).ingameIconUrl(pp)
-       })) : null
+       return {
+         x: DD.left + DD.width / 2,
+         y: DD.top + DD.height / 2,
+         radius: Math.min(DD.width, DD.height) / 2
+       }
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L863-L871` → after: `L695-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L695-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L695-L732) · [Before (L863-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L863-L871)

```diff
-     let Io = "unasked";
-     const bo = {
-       get canSeeRealPlayerNames() {
-         return Ip.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return Ip.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
+     const SD = new class {
+       constructor(DD) {
+         this.write = DD, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
+       }
+       set(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         JD ? this.elements.set(DD, {
+           element: JD,
+           hidden: FD
+         }) : this.elements.delete(DD), this.measureOne(DD)
+       }
+       measure() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           left: this.canvasLeft,
+           top: this.canvasTop
+         };
+ ... (22 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L921` → after: `L735-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L735-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L735-L759) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L921)

```diff
-     }
+       measureOne(DD) {
+         const JD = this.shown(DD);
+         if (!JD) return void this.write(sD.j.TouchZone, DD, 0, 0, 0);
+         const {
+           rect: FD,
+           element: kD
+         } = JD, UD = LD(FD);
+         this.write(sD.j.TouchZone, DD, UD.x - this.canvasLeft, UD.y - this.canvasTop, BD(FD.width, FD.height));
+         const xD = GD(yD(kD));
+         this.write(sD.j.TouchZone, 256 | DD, 0, 0, xD ? BD(xD.width, xD.height) : 0)
+       }
+       shown(DD) {
+         const JD = this.elements.get(DD),
+           FD = kD.e.get("worldPanelHud");
+         if (!JD || JD.hidden || "none" === FD) return null;
+         const sD = JD.element.getBoundingClientRect();
+ ... (9 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L923-L926` → after: `L761-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L761-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L761-L769) · [Before (L923-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L923-L926)

```diff
-   40735: (pp, op, gp) => {
-     function Zp() {
-       return gp(40739)
-     }
+   42271: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => sD,
+       e: () => kD,
+       h: () => dD
+     });
+     const kD = "Plugin|Achievements",
+       sD = 8,
+       UD = ["snapshot", "unlock", "claimed", "progress", "seeded", "levelUp", "ui"];
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L928-L929` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L771-L772) · [Before (L928-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L928-L929)

```diff
-     function Tp() {
-       return gp(40744)
+     function xD(DD) {
+       return "object" === typeof DD && null !== DD && !Array.isArray(DD)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L933` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L776) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L933)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(pp)
+       return xD(DD) && UD.includes(DD.achKind) ? DD : (console.warn("Ignored a malformed achievements message"), null)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L937` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L782) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L937)

```diff
-       f: () => Zp,
+       d: () => xD,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L939-L941` → after: `L784-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L784-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L784-L790) · [Before (L939-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L939-L941)

```diff
-     })
-   },
-   40769: (pp, op, gp) => {
+     });
+     const kD = "Plugin|RankBenefits|Popup",
+       sD = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
+       UD = 32,
+       xD = 4e3,
+       dD = 200;
+ 
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L943-L948` → after: `L792-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L792-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L792-L831) · [Before (L943-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L943-L948)

```diff
-       let op = zp[pp];
-       const gp = pp.split(" ");
-       if (gp.splice(gp.length - 2, 2), gp.length > 0) {
-         const pp = gp.join(" "),
-           Zp = Tp[pp];
-         Zp && (op = Zp)
+       if ("object" !== typeof DD || null === DD) return null;
+       const {
+         benefit: JD,
+         titleKey: FD,
+         textKey: kD,
+         params: xD,
+         lapsed: uD,
+         textKeyNoPurchase: pD,
+         details: zD,
+         noteKey: jD,
+         onlyWhereSold: tD,
+         limitLine: eD
+       } = DD;
+       if (yD = JD, !sD.includes(yD) || "string" !== typeof FD || "string" !== typeof kD || "boolean" !== typeof uD) return null;
+       var yD;
+       const hD = {};
+ ... (24 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L953-L954` → after: `L837-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L837-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L837-L841) · [Before (L953-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L953-L954)

```diff
-       c: () => zp,
-       f: () => Zp
+       e: () => dD,
+       f: () => xD,
+       i: () => sD,
+       j: () => UD,
+       n: () => kD
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L957-L972` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L844-L845) · [Before (L957-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L957-L972)

```diff
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
-         White: [249, 255, 254]
+         logs: "worldCodeLogsInChat",
+         errors: "worldCodeErrorsInChat"
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/125.js` (Changed code · before: `L974-L992` → after: `L847-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e253f347af0350b8d75039b870a91f9fb67505f56adfc8e0e92678e308a287c1) · [After (L847-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/125.js#L847-L850) · [Before (L974-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/125.js#L974-L992)

```diff
-       zp = {
-         "Wood Helmet": [163, 120, 69],
-         "Wood Chestplate": [163, 120, 69],
-         "Wood Leggings": [163, 120, 69],
-         "Wood Boots": [163, 120, 69],
-         "Wood Gauntlets": [163, 120, 69]
-       }
-   },
-   7465: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Zp
-     });
-     const Zp = ["Damage", "Damage Reduction", "Speed", "VoidJump", "Fist", "Frozen", "Hydrated", "Invisible", "Jump Boost", "Poisoned", "Slowness", "Weakness", "Health Regen", "Healing Pulse", "Haste", "Double Jump", "Heat Resistance", "Gliding", "Boating", "Obsidian Boating", "R … [truncated]
-   },
-   40739: (pp, op, gp) => {
-     pp.exports = gp.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
- ... (3 more removed lines; see GitHub link above)
+       sD = "init";
+     const UD = /^(?:Logging too many errors\n)?(?:First|Last) error of \d+ errors:\n/,
+       xD = "worldCodeCallbackActivity",
+       dD = "codeBlockRun"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/126.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/126.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L4)

```diff
-   7482: (pp, op, gp) => {
+   43960: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L6-L7)

```diff
-       b: () => Xp,
-       d: () => np
+       d: () => UD,
+       e: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L9-L28` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L9-L10) · [Before (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L9-L28)

```diff
-     var Zp = gp(7489),
-       Tp = gp(432);
-     const zp = 120,
-       Op = 260,
-       Dp = 1.15,
-       ap = 1.2,
-       Bp = 2,
-       Ip = 1.08,
-       lp = .8,
-       bp = .95,
-       jp = 8,
-       qp = "[\"')\\]\u300d\u300f\uff09]*",
-       Cp = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${qp}$`),
-       ip = new RegExp(`[?\uff1f]${qp}$`),
-       Up = new RegExp(`[!\uff01]${qp}$`),
-       rp = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
- ... (4 more removed lines; see GitHub link above)
+     var kD = FD(22);
+     let sD = !1;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L30-L33` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L12-L13) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L30-L33)

```diff
-     function Rp(pp) {
-       let op = 2166136261;
-       for (let gp = 0; gp < pp.length; gp++) op ^= pp.charCodeAt(gp), op = Math.imul(op, 16777619);
-       return (op >>> 0) / 4294967295 * 2 - 1
+     function UD() {
+       return sD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L37-L50` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L17) · [Before (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L37-L50)

```diff
-       var op;
-       if (Vp.test(pp)) return 1;
-       const gp = pp.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
-         Zp = gp.replace(/[^0-9]/g, "");
-       if (Zp.length > 0 && !/\p{L}/u.test(gp)) return Math.min(Zp.length, 4);
-       const Tp = null !== (op = gp.match(Sp)) && void 0 !== op ? op : [];
-       if (0 === Tp.length) {
-         var zp, Op;
-         const pp = null !== (zp = null === (Op = gp.match(/\p{L}/gu)) || void 0 === Op ? void 0 : Op.length) && void 0 !== zp ? zp : 0;
-         return 0 === pp ? 0 : Math.min(Math.max(1, Math.round(pp / 2.5)), jp)
-       }
-       const Dp = gp.replace(/[^\p{L}]/gu, ""),
-         ap = Tp.length > 1 && "e" === Tp.at(-1) && Dp.endsWith("e") && !Dp.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(pp.replace(/[^\p{L}]/gu, ""));
-       return Math.min(Tp.length - (ap ? 1 : 0), jp)
+       sD !== DD && (sD = DD, kD.h.zj("replayViewer|videoExportChanged"))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L54` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L29) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L54)

```diff
-       return pp.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
+       kD = DD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L57-L59` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L32-L33) · [Before (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L57-L59)

```diff
-     function yp(pp) {
-       const op = pp.replace(/[^\p{L}]/gu, "");
-       return op.length >= 2 && op === op.toUpperCase() && op !== op.toLowerCase()
+     function UD() {
+       return kD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L61-L141` → after: `L35-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L35-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L35-L54) · [Before (L61-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L61-L141)

```diff
- 
-     function sp(pp, op) {
-       var gp;
-       const jp = op && (0, Zp.m)(op),
-         qp = null !== (gp = null === jp || void 0 === jp ? void 0 : jp.syllableMs) && void 0 !== gp ? gp : Zp.e,
-         dp = function(pp) {
-           const op = [];
-           for (const Zp of (0, Tp.gc)(pp))
-             if ("string" === typeof Zp)
-               for (const pp of Zp.split(/(\s+)/)) {
-                 if ("" === pp) continue;
-                 if (/^\s+$/.test(pp)) {
-                   op.push({
-                     kind: "space",
-                     text: pp
-                   });
- ... (65 more removed lines; see GitHub link above)
+     let xD = !1;
+     async function dD(DD, JD) {
+       if (!xD) {
+         xD = !0;
+         try {
+           const [{
+             reloadBloxd: kD
+           }, {
+             NotificationProvider: sD
+           }] = await Promise.all([Promise.resolve().then((() => FD(2481))), Promise.resolve().then((() => FD(1748)))]);
+           if (!DD || !0 === await sD.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L186` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L60) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L186)

```diff
-   65286: (pp, op, gp) => {
+   41849: (DD, JD, FD) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L188` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L62-L65) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L188)

```diff
-       d: () => Do
+       e: () => tD,
+       i: () => zD,
+       j: () => eD,
+       m: () => jD
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L190-L230` → after: `L67-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L67-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L67-L70) · [Before (L190-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L190-L230)

```diff
-     var Zp = gp(976),
-       Tp = gp(106),
-       zp = gp(3944),
-       Op = gp(44221),
-       Dp = gp(65280),
-       ap = gp(12357),
-       Bp = gp(44246);
-     const Ip = 16,
-       lp = Math.sqrt(16 / 24),
-       bp = .05,
-       jp = {
-         colours: [
-           [255, 130, 35],
-           [255, 95, 20]
-         ],
-         alpha: 1,
- ... (25 more removed lines; see GitHub link above)
+     var kD = FD(424),
+       sD = FD(1098),
+       UD = FD(1194),
+       xD = FD(27);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L232-L239` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L72-L74) · [Before (L232-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L232-L239)

```diff
-         ...jp,
-         colours: [
-           [255, 110, 30],
-           [200, 60, 15]
-         ],
-         size: [.09, .12],
-         life: [.8, 1.4],
-         hold: .4
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L241-L244` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L76-L77) · [Before (L241-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L241-L244)

```diff
-       rp = [0, 0, 0];
-     var dp = function(pp) {
-       return pp[pp.Free = 0] = "Free", pp[pp.Hanging = 1] = "Hanging", pp[pp.Falling = 2] = "Falling", pp
-     }(dp || {});
+       uD = "playSessionGameNameWithVariation",
+       pD = "wasMatchmakePlayer";
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L247-L252` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L80-L81) · [Before (L247-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L247-L252)

```diff
-       return {
-         xs: new Int32Array(Ip),
-         ys: new Int32Array(Ip),
-         zs: new Int32Array(Ip),
-         ceilings: new Uint16Array(Ip)
-       }
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
+       (0, UD.h)(DD, dD)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L477` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L85) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L477)

```diff
-       return !0
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).setItem(pD, !0)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L480-L489` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L88-L90) · [Before (L480-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L480-L489)

```diff
-     function Xp(pp, op, gp, Zp) {
-       return (pp - Zp[0]) ** 2 + (op - Zp[1]) ** 2 + (gp - Zp[2]) ** 2
-     }
- 
-     function mp(pp, op) {
-       pp[0] = op[0], pp[1] = op[1], pp[2] = op[2]
-     }
- 
-     function Wp(pp, op, gp, Zp) {
-       pp[0] = op, pp[1] = gp, pp[2] = Zp
+     function tD() {
+       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
+       return (0, UD.b)(DD, dD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L493-L494` → after: `L94-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L94-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L94-L113) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L493-L494)

```diff
-       let [op, gp] = pp;
-       return op + Math.random() * (gp - op)
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD.l;
+       const FD = (0, UD.b)(JD, dD),
+         zD = function(DD) {
+           const JD = DD.getItem(uD);
+           return "string" !== typeof JD ? null : JD
+         }(JD),
+         jD = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).getItem(pD)
+         }(JD);
+       let tD;
+       return tD = null !== FD && null !== zD && (0, UD.e)(JD, dD) && function(DD, JD, FD) {
+           const sD = (0, kD.cc)(DD),
+             UD = (0, kD.cc)(JD),
+             xD = (0, kD.Zb)(DD),
+             dD = (0, kD.Zb)(JD);
+           return !(sD !== UD || !FD) || sD === UD && xD === dD
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L496-L557` → after: `L115-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L115-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L115-L127) · [Before (L496-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L496-L557)

```diff
-     const Gp = 17,
-       wp = Math.ceil(4.25),
-       Pp = 64,
-       Hp = 6 - .3 * Math.SQRT2,
-       Yp = {
-         colours: [
-           [255, 205, 95],
-           [255, 120, 35]
-         ],
-         alpha: 1,
-         size: [.05, .09],
-         life: [1.2, 2.2],
-         power: [.5, 1],
-         lift: -.1,
-         spread: .3,
-         count: 1,
- ... (46 more removed lines; see GitHub link above)
+   },
+   44028: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => tD,
+       h: () => dD,
+       j: () => zD,
+       l: () => xD,
+       p: () => uD,
+       r: () => jD
+     });
+     var kD = FD(5625);
+     let sD = null,
+       UD = null;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L560-L568` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L130-L132) · [Before (L560-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L560-L568)

```diff
-       return Math.ceil((op * pp.life[1] + 1) * pp.count)
-     }
-     const Np = Kp(Yp, 4),
-       po = Kp(xp, .5),
-       oo = Kp(Qp, .5),
-       go = Kp(Ep, .6);
- 
-     function Zo(pp, op, gp, Zp, Tp, zp, Op) {
-       pp.xs[op] = gp, pp.ys[op] = Zp, pp.zs[op] = Tp, pp.blockIds[op] = zp, pp.surfaceYs[op] = Op
+       return sD = DD, UD = null, uD(JD), () => {
+         sD === DD && (sD = null, UD = null)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L572-L577` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L136-L137) · [Before (L572-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L572-L577)

```diff
-       return {
-         xs: new Int32Array(Pp),
-         ys: new Int32Array(Pp),
-         zs: new Int32Array(Pp),
-         blockIds: new Uint16Array(Pp),
-         surfaceYs: new Float32Array(Pp)
+       return null === UD ? null : {
+         ...UD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L580-L674` → after: `L140-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L140-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L140-L145) · [Before (L580-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L580-L674)

```diff
-     class zo {
-       constructor(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         this.localPlayerId = pp, this.sounds = op, this.lava = new Uint8Array(65536), this.fluidColumn = (0, Op.g)(), this.embers = new Dp.h(Yp, Np, hp), this.pops = new Dp.h(xp, po, tp), this.popSmoke = new Dp.h(Qp, oo, ep), this.smoke = new Dp.h(Ep, go, fp), this.drips = new vp … [truncated]
-         for (const gp of (0, Op.d)("lava")) this.lava[gp] = 1;
-         this.eye = op ? new Rp(pp, this.lava) : null
-       }
-       get sourceCount() {
-         return this.count
-       }
-       drawNoParticles() {
-         this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
-       }
-       onAfterRender(pp, op) {
-         this.frame++;
-         const gp = pp.particlesEnabled();
- ... (79 more removed lines; see GitHub link above)
+ 
+     function uD(DD) {
+       var JD;
+       null !== (JD = sD) && void 0 !== JD && JD(DD) && (UD = {
+         ...DD
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L677-L678` → after: `L149-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L149-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L149-L157) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L677-L678)

```diff
-     function Oo(pp, op, gp, Zp, Tp) {
-       return Math.min(pp + Math.min(op / gp, Zp) * Tp, 2)
+     function zD() {
+       return function(DD, JD) {
+         return null === DD ? JD : null === JD ? DD : Math.min(DD, JD)
+       }("undefined" === typeof location ? null : function(DD) {
+         const JD = new URLSearchParams(DD).get("renderDistanceMax");
+         if (null === JD || !/^\d{1,2}$/.test(JD)) return null;
+         const FD = Number(JD);
+         return FD >= 1 && FD <= 64 ? FD : null
+       }(location.search), (0, kD.o)() ? pD : null)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L682-L697` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L161-L163) · [Before (L682-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L682-L697)

```diff
-       let gp;
-       const zp = new zo(pp, new kp(pp, op));
-       return {
-         onCreate(pp) {
-           gp = pp,
-             function() {
-               return "undefined" !== typeof window && (pp = (0, Tp.isMobile)(), op = (0, Zp.e)(), pp && null !== op && ao.has(op));
-               var pp, op
-             }() && zp.drawNoParticles()
-         },
-         onAfterRender(pp) {
-           zp.onAfterRender(gp, pp)
-         },
-         onClose() {
-           zp.dispose(gp)
-         }
+       return null === JD ? DD : {
+         horizontal: Math.min(DD.horizontal, JD),
+         vertical: DD.vertical
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L700-L773` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L166-L171) · [Before (L700-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L700-L773)

```diff
-     const ao = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
-   },
-   65280: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Zp,
-       h: () => zp
-     });
-     const Zp = 1 / .6,
-       Tp = {
-         kind: "smokePuff"
-       };
-     class zp {
-       constructor(pp, op, gp) {
-         this.style = pp, this.capacity = op, this.half = gp, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
-       }
-       emit(pp, op, gp) {
- ... (58 more removed lines; see GitHub link above)
+ 
+     function tD(DD, JD) {
+       return null === JD ? DD : jD(null !== DD && void 0 !== DD ? DD : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, JD)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L776` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L174) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L776)

```diff
-   44221: (pp, op, gp) => {
+   7553: (DD, JD, FD) => {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L781-L784` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L177-L178) · [Before (L781-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L781-L784)

```diff
-       f: () => Dp,
-       g: () => dp,
-       k: () => ap,
-       n: () => bp
+       h: () => UD,
+       k: () => dD
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L786-L819` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L180-L181) · [Before (L786-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L786-L819)

```diff
-     var Zp = gp(12466),
-       Tp = gp(12357);
-     const zp = Zp.o.map((pp => {
-         const op = (0, Zp.i)(pp.source, pp.reach).map((pp => Tp.k[pp].id)),
-           gp = "water" === pp.family;
-         return Object.freeze({
-           name: pp.kind,
-           family: pp.family,
-           reach: pp.reach,
-           stepTicks: gp ? 5 : 10,
-           slopeDistance: gp ? 4 : 2,
-           sourceId: Tp.k[pp.source].id,
-           fallingId: Tp.k[(0, Zp.f)(pp.source)].id,
-           flowingIds: Object.freeze(op),
-           makesSources: gp,
-           stillId: Tp.k[pp.still].id
- ... (18 more removed lines; see GitHub link above)
+     var kD = FD(4121),
+       sD = FD(7559);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L822` → after: `L184-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L184-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L184-L188) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L822)

```diff
-       return zp.find((op => op.name === pp))
+       let {
+         action: JD,
+         flags: FD
+       } = DD;
+       return "mid-fire" === JD && 0 !== (FD & kD.b.AltLeftClick)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L826` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L193-L195) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L826)

```diff
-       return null === pp ? void 0 : Op.get(pp)
+       return xD.add(DD), () => {
+         xD.delete(DD)
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L834-L835` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L199-L208) · [Before (L834-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L834-L835)

```diff
-       var op, gp;
-       return null !== (op = null === (gp = ap(pp)) || void 0 === gp ? void 0 : gp.kind.family) && void 0 !== op ? op : bp(pp)
+       const JD = sD.e[255 & DD];
+       if (void 0 === JD) return;
+       const FD = DD >>> 8 & 255,
+         UD = {
+           action: JD,
+           down: 0 !== (FD & kD.b.Down),
+           flags: FD,
+           press: DD >>> 16
+         };
+       for (const kD of xD) kD(UD)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L838-L840` → after: `L218-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L218-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L218-L222) · [Before (L838-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L838-L840)

```diff
-     function bp(pp) {
-       var op;
-       return null === pp ? null : null !== (op = Ip.get(pp)) && void 0 !== op ? op : null
+     function sD(DD, JD) {
+       kD = {
+         conn: DD,
+         reason: JD
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L845-L850` → after: `L226-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L226-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L226-L228) · [Before (L845-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L845-L850)

```diff
-       return zp.filter((op => op.family === pp)).flatMap((pp => [pp.stillId, pp.sourceId, pp.fallingId, ...pp.flowingIds]))
-     }
-     const qp = 2;
- 
-     function Cp(pp, op) {
-       return op && "water" === pp ? qp : 0
+       var JD;
+       const FD = (null === (JD = kD) || void 0 === JD ? void 0 : JD.conn) === DD ? kD.reason : null;
+       return kD = null, FD
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L852-L854` → after: `L230-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L230-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L230-L241) · [Before (L852-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L852-L854)

```diff
-     const ip = 64,
-       Up = 15,
-       rp = 128;
+   },
+   41343: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD,
+       g: () => uD,
+       k: () => dD,
+       n: () => pD
+     });
+     var kD = FD(2724);
+     let sD = null,
+       UD = 0;
+     const xD = new Set;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1028` → after: `L252-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L252-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L252-L253) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L1028)

```diff
-       return "string" !== typeof pp ? pp : Object.hasOwn(zp, pp) ? zp[pp] : null
+       sD = DD, UD++, (0, kD.d)();
+       for (const JD of xD) JD()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1031-L1032` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L256-L257) · [Before (L1031-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L1031-L1032)

```diff
-     function Dp(pp, op, gp) {
-       return Math.min(gp, Math.max(op, pp))
+     function zD(DD) {
+       xD.add(DD)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/126.js` (Changed code · before: `L1036-L1057` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-955dc2b3fb0fee6525ee9a78ea3186556945bfb4c392c14dbdb9a3276559b47b) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/126.js#L271-L275) · [Before (L1036-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/126.js#L1036-L1057)

```diff
-       const op = Dp(pp.durationMs, 10, 500),
-         gp = Dp(pp.attackMs, 0, op),
-         {
-           intonation: Tp
-         } = pp;
-       return {
-         waveform: Zp.includes(pp.waveform) ? pp.waveform : "sine",
-         pitchHz: Dp(pp.pitchHz, 20, 4e3),
-         glideSemitones: Dp(pp.glideSemitones, -24, 24),
-         durationMs: op,
-         attackMs: gp,
-         releaseMs: Dp(pp.releaseMs, 0, op - gp),
-         lowpassHz: null === pp.lowpassHz ? null : Dp(pp.lowpassHz, 20, 2e4),
-         volume: Dp(pp.volume, 0, 2),
-         intonation: {
-           variationSemitones: Dp(Tp.variationSemitones, 0, 6),
- ... (6 more removed lines; see GitHub link above)
+       kD = DD
+     }
+ 
+     function UD() {
+       return kD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/127.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/127.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596)

#### 1. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L2)

```diff
- export const ids = [127];
+ export const ids = [127, 310];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L4-L13)

```diff
-   7501: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       Howl: () => Tp.Howl,
-       Howler: () => Tp.Howler,
-       howlerOutput: () => ap,
-       howlerResumed: () => Rp,
-       musicOutput: () => Vp,
-       readyAudioContext: () => Ap,
-       resumeHowler: () => Sp,
-       whenAudioOutput: () => ip
+   41378: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => dD,
+       f: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L15-L19` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L9-L11) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L15-L19)

```diff
-     var Zp, Tp = gp(7509),
-       zp = gp(6194),
-       Op = gp(6865);
-     const Dp = Tp.Howler,
-       ap = Dp;
+     var kD = FD(6030);
+     let sD = null,
+       UD = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L23-L29` → after: `L36-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L36-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L36-L279) · [Before (L23-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L23-L29)

```diff
-       if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
-       const gp = navigator.audioSession;
-       let Zp;
-       "auto" === (null === gp || void 0 === gp ? void 0 : gp.type) && (gp.type = "ambient");
-       try {
-         Zp = new AudioContext({
-           sampleRate: 44100
+       return null !== (JD = null === (FD = sD) || void 0 === FD ? void 0 : FD.has(DD)) && void 0 !== JD && JD
+     }
+   },
+   41267: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => nD,
+       c: () => ZD,
+       e: () => VD,
+       i: () => bD
+     });
+     var kD = FD(41276),
+       sD = FD(9838),
+       UD = FD(9929),
+       xD = FD(41285),
+       dD = FD(41287),
+       uD = FD(41293),
+ ... (228 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L31-L54` → after: `L281-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L281-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L281-L718) · [Before (L31-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L31-L54)

```diff
-       } catch {
-         return
-       }
-       const Tp = Zp.createGain();
-       Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
-     }
-     Dp._mobileUnloaded = !0;
-     const Ip = Dp.volume.bind(Tp.Howler);
-     Dp.volume = function() {
-       return Bp(), Ip(...arguments)
-     };
-     const lp = Dp.mute.bind(Tp.Howler);
-     Dp.mute = pp => (Bp(), lp(pp));
-     const bp = Tp.Howl.prototype,
-       jp = bp.init;
-     bp.init = function(pp) {
- ... (8 more removed lines; see GitHub link above)
+       }
+       bD.push(...VD);
+       const mD = TD && "" !== nD ? FD.socialBadge(nD) : null;
+       null !== mD && bD.push({
+         kind: "rank",
+         rank: xD.i[mD]
+       }), "number" === typeof DD.Dp && bD.push({
+         kind: "text",
+         text: ` ${DD.Dp}m`,
+         size: uD.d.DEFAULT_FONT_SIZE,
+         colour: "#cef3ff"
+       });
+       const KD = qD ? (0, uD.i)(qD, uD.d.DEFAULT_SUBTITLE_FONT_SIZE, FD) : null,
+         ED = "string" === typeof fD.backgroundColor ? fD.backgroundColor : "#22283b",
+         YD = "string" === typeof fD.subtitleBackgroundColor ? fD.subtitleBackgroundColor : "#1a1e2d",
+         MD = hD(fD.healthbar),
+ ... (422 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L57-L70` → after: `L721-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L721-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L721-L737) · [Before (L57-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L57-L70)

```diff
-       for (; Dp._html5AudioPool.length < Dp.html5PoolSize;) {
-         const pp = new Audio;
-         pp._unlocked = !0, Dp._releaseHtml5Audio(pp)
-       }
-       for (const op of Dp._howls)
-         if (!op._webAudio)
-           for (const gp of op._getSoundIds()) {
-             var pp;
-             const Zp = null === (pp = op._soundById(gp)) || void 0 === pp ? void 0 : pp._node;
-             Zp && !Zp._unlocked && (Zp._unlocked = !0, Zp.load())
-           }
-     }
-     Dp._setup = function() {
-       if (null === Cp || void 0 === Cp || Cp.call(this), Dp.ctx && Dp.masterGain && qp.length > 0) {
+       return PD
+     }
+     const QD = new Set;
+ 
+     function XD(DD) {
+       return QD.add(DD), () => {
+         QD.delete(DD)
+       }
+     }
+ 
+     function wD() {
+       PD++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (ID.clear(), cD.clear(), CD = !1, lD = "all") : "none" === lD && (lD = "notBoards");
+       for (const DD of QD) DD()
+     }(0, tD.i)((() => {
+       wD(!1)
+     })), (0, uD.o)((() => {
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L72-L76` → after: `L739-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L739-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L739-L759) · [Before (L72-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L72-L76)

```diff
-         qp = [];
-         for (const gp of op) try {
-           gp()
-         } catch (pp) {
-           console.error("Audio output waiter failed", pp)
+         return aD = !1, DD
+       })() && wD(!1)
+     }));
+     const WD = new class {
+       constructor(DD) {
+         this.loaded = DD, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
+       }
+       load() {
+         if (null === this.latin) {
+           this.latin = new FontFace(rD, `url(${(0,hD.i)()}) format("woff2")`, {
+             unicodeRange: GD
+           }).load().then((DD => {
+             document.fonts.add(DD), this.land("latin")
+           }), nD("Latin"));
+           const DD = new FontFace(rD, `url(${(0,hD.m)()}) format("woff2")`, {
+             unicodeRange: BD,
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L78-L115` → after: `L761-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L761-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L761-L954) · [Before (L78-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L78-L115)

```diff
-       }
-     }, (0, Op.m)() && (Dp._unlockAudio = () => {
-       const pp = Dp.ctx;
-       if (Dp._audioUnlocked || !pp) return;
-       Dp.autoUnlock = !1;
-       const op = pp.createBuffer(1, 1, 22050);
-       Dp._scratchBuffer = op;
-       const gp = new AbortController;
-       let Zp = "afterPaint";
-       const Tp = () => {
-           var Zp;
-           if (Dp._audioUnlocked) return;
-           null === (Zp = Dp._autoResume) || void 0 === Zp || Zp.call(Dp);
-           const Tp = pp.createBufferSource();
-           Tp.buffer = op, Tp.connect(pp.destination), Tp.start(0), pp.resume().catch((() => {})), Tp.onended = () => {
-             Tp.disconnect(0), Dp._audioUnlocked = !0, gp.abort();
- ... (22 more removed lines; see GitHub link above)
+         return this.latin
+       }
+       land(DD) {
+         this.landed.add(DD), this.loaded(DD)
+       }
+       drawsWithout(DD, JD) {
+         return !this.landed.has(DD) && ("latin" === DD || fD.test(JD) || JD.includes("\\u"))
+       }
+       loadRest() {
+         var DD;
+         this.restWanted || (this.restWanted = !0, null === (DD = this.rest) || void 0 === DD || DD.load())
+       }
+       async untilLoadedFor(DD) {
+         await this.load(), this.loadFor(DD), await document.fonts.load(`16px '${rD}'`, DD).catch((JD => {
+           console.warn("[bloxd-wasm-client] the text font did not load for", DD, JD)
+         }))
+ ... (178 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/127.js` (Changed code · before: `L117-L179` → after: `L956-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dedf8e0d03336d74bb3b6a5c8e88c9c64144923bd4c8dbfc4d48d40f2a82d596) · [After (L956-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/127.js#L956-L992) · [Before (L117-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/127.js#L117-L179)

```diff
-     let rp = 0;
-     const dp = null === (Zp = Dp._autoSuspend) || void 0 === Zp ? void 0 : Zp.bind(Tp.Howler);
- 
-     function Vp() {
-       Ap();
-       const {
-         ctx: pp,
-         masterGain: op
-       } = Dp;
-       return pp && op ? {
-         ctx: pp,
-         destination: op,
-         holdAwake: pp => {
-           var op, gp;
-           (rp += pp ? 1 : -1, pp) ? null === (op = Dp._autoResume) || void 0 === op || op.call(Dp): null === (gp = Dp._autoSuspend) || void 0 === gp || gp.call(Dp)
-         },
- ... (47 more removed lines; see GitHub link above)
+     const sD = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/128.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/128.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [127, 128, 240];
+ export const ids = [128];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L4-L13` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L7) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L4-L13)

```diff
-   7501: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       Howl: () => Tp.Howl,
-       Howler: () => Tp.Howler,
-       howlerOutput: () => ap,
-       howlerResumed: () => Rp,
-       musicOutput: () => Vp,
-       readyAudioContext: () => Ap,
-       resumeHowler: () => Sp,
-       whenAudioOutput: () => ip
+   7600: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => KD,
+       g: () => mD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L15-L19` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L9-L28) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L15-L19)

```diff
-     var Zp, Tp = gp(7509),
-       zp = gp(6194),
-       Op = gp(6865);
-     const Dp = Tp.Howler,
-       ap = Dp;
+     var kD = FD(7608),
+       sD = FD(414);
+     const UD = 120,
+       xD = 260,
+       dD = 1.15,
+       uD = 1.2,
+       pD = 2,
+       zD = 1.08,
+       jD = .8,
+       tD = .95,
+       eD = 8,
+       yD = "[\"')\\]\u300d\u300f\uff09]*",
+       hD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${yD}$`),
+       rD = new RegExp(`[?\uff1f]${yD}$`),
+       GD = new RegExp(`[!\uff01]${yD}$`),
+       BD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L21-L50` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L30-L34) · [Before (L21-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L21-L50)

```diff
-     function Bp() {
-       var pp, op;
-       if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
-       const gp = navigator.audioSession;
-       let Zp;
-       "auto" === (null === gp || void 0 === gp ? void 0 : gp.type) && (gp.type = "ambient");
-       try {
-         Zp = new AudioContext({
-           sampleRate: 44100
-         })
-       } catch {
-         return
-       }
-       const Tp = Zp.createGain();
-       Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
-     }
- ... (14 more removed lines; see GitHub link above)
+     function qD(DD) {
+       let JD = 2166136261;
+       for (let FD = 0; FD < DD.length; FD++) JD ^= DD.charCodeAt(FD), JD = Math.imul(JD, 16777619);
+       return (JD >>> 0) / 4294967295 * 2 - 1
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L53` → after: `L37-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L37-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L37-L50) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L53)

```diff
-       Dp.ctx && Dp.masterGain ? pp() : qp.push(pp)
+       var JD;
+       if (SD.test(DD)) return 1;
+       const FD = DD.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
+         kD = FD.replace(/[^0-9]/g, "");
+       if (kD.length > 0 && !/\p{L}/u.test(FD)) return Math.min(kD.length, 4);
+       const sD = null !== (JD = FD.match(nD)) && void 0 !== JD ? JD : [];
+       if (0 === sD.length) {
+         var UD, xD;
+         const DD = null !== (UD = null === (xD = FD.match(/\p{L}/gu)) || void 0 === xD ? void 0 : xD.length) && void 0 !== UD ? UD : 0;
+         return 0 === DD ? 0 : Math.min(Math.max(1, Math.round(DD / 2.5)), eD)
+       }
+       const dD = FD.replace(/[^\p{L}]/gu, ""),
+         uD = sD.length > 1 && "e" === sD.at(-1) && dD.endsWith("e") && !dD.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(DD.replace(/[^\p{L}]/gu, ""));
+       return Math.min(sD.length - (uD ? 1 : 0), eD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L56-L67` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L53-L54) · [Before (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L56-L67)

```diff
-     function Up() {
-       for (; Dp._html5AudioPool.length < Dp.html5PoolSize;) {
-         const pp = new Audio;
-         pp._unlocked = !0, Dp._releaseHtml5Audio(pp)
-       }
-       for (const op of Dp._howls)
-         if (!op._webAudio)
-           for (const gp of op._getSoundIds()) {
-             var pp;
-             const Zp = null === (pp = op._soundById(gp)) || void 0 === pp ? void 0 : pp._node;
-             Zp && !Zp._unlocked && (Zp._unlocked = !0, Zp.load())
-           }
+     function cD(DD) {
+       return DD.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L69-L71` → after: `L56-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L56-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L56-L106) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L69-L71)

```diff
-     Dp._setup = function() {
-       if (null === Cp || void 0 === Cp || Cp.call(this), Dp.ctx && Dp.masterGain && qp.length > 0) {
-         const op = qp;
+ 
+     function CD(DD) {
+       const JD = DD.replace(/[^\p{L}]/gu, "");
+       return JD.length >= 2 && JD === JD.toUpperCase() && JD !== JD.toLowerCase()
+     }
+ 
+     function ZD(DD, JD) {
+       var FD;
+       const eD = JD && (0, kD.n)(JD),
+         yD = null !== (FD = null === eD || void 0 === eD ? void 0 : eD.syllableMs) && void 0 !== FD ? FD : kD.c,
+         LD = function(DD) {
+           const JD = [];
+           for (const kD of (0, sD.oc)(DD))
+             if ("string" === typeof kD)
+               for (const DD of kD.split(/(\s+)/)) {
+                 if ("" === DD) continue;
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L73-L76` → after: `L108-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L108-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L108-L141) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L73-L76)

```diff
-         for (const gp of op) try {
-           gp()
-         } catch (pp) {
-           console.error("Audio output waiter failed", pp)
+       let ZD = [];
+       for (const kD of LD) "space" !== kD.kind && (ZD.push(kD), hD.test(kD.text) && (nD.push(ZD), ZD = []));
+       nD.push(ZD);
+       const VD = [];
+       let bD = 0;
+       for (const kD of nD) {
+         var TD, iD;
+         const DD = null !== (TD = null === (iD = kD.at(-1)) || void 0 === iD ? void 0 : iD.text) && void 0 !== TD ? TD : "",
+           JD = rD.test(DD),
+           FD = GD.test(DD),
+           sD = kD.map((DD => "word" === DD.kind ? ID(DD.text) : 1)),
+           LD = sD.findLastIndex((DD => DD > 0));
+         for (const [rD, GD] of kD.entries()) {
+           const DD = "word" === GD.kind,
+             kD = sD[rD];
+           GD.delayMs = bD;
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L79-L115` → after: `L144-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L144-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L144-L188) · [Before (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L79-L115)

```diff
-     }, (0, Op.m)() && (Dp._unlockAudio = () => {
-       const pp = Dp.ctx;
-       if (Dp._audioUnlocked || !pp) return;
-       Dp.autoUnlock = !1;
-       const op = pp.createBuffer(1, 1, 22050);
-       Dp._scratchBuffer = op;
-       const gp = new AbortController;
-       let Zp = "afterPaint";
-       const Tp = () => {
-           var Zp;
-           if (Dp._audioUnlocked) return;
-           null === (Zp = Dp._autoResume) || void 0 === Zp || Zp.call(Dp);
-           const Tp = pp.createBufferSource();
-           Tp.buffer = op, Tp.connect(pp.destination), Tp.start(0), pp.resume().catch((() => {})), Tp.onended = () => {
-             Tp.disconnect(0), Dp._audioUnlocked = !0, gp.abort();
-             for (const pp of Dp._howls) pp._emit("unlock")
- ... (21 more removed lines; see GitHub link above)
+       return {
+         pieces: LD.map((DD => "space" === DD.kind ? DD : "icon" === DD.kind ? {
+           kind: "icon",
+           icon: DD.text,
+           delayMs: DD.delayMs
+         } : {
+           kind: "word",
+           text: DD.text,
+           delayMs: DD.delayMs
+         })),
+         blips: VD
+       }
+     }
+     var VD = FD(1447),
+       bD = FD(1495),
+       TD = FD(2719);
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L117-L118` → after: `L190-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L190-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L190-L265) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L117-L118)

```diff
-     let rp = 0;
-     const dp = null === (Zp = Dp._autoSuspend) || void 0 === Zp ? void 0 : Zp.bind(Tp.Howler);
+     var kD = FD(905),
+       sD = FD(105),
+       UD = FD(3853),
+       xD = FD(45406),
+       dD = FD(66278),
+       uD = FD(46516);
+     class pD {
+       constructor() {
+         this.bounds = new Int32Array(6 * uD.f), this.next = new Float64Array(4 * uD.f), this.sent = new Float64Array(4 * uD.f), this.aY = 0, this.midX = 0, this.midY = 0, this.midZ = 0
+       }
+       Zj(DD, JD, FD, kD, sD) {
+         this.midX = DD + kD / 2, this.midY = JD + sD / 2, this.midZ = FD + kD / 2;
+         const UD = this.bounds;
+         for (let xD = 0; xD < UD.length; xD += 6) UD[xD] = UD[xD + 1] = UD[xD + 2] = 2147483647, UD[xD + 3] = UD[xD + 4] = UD[xD + 5] = -2147483648
+       }
+       add(DD, JD, FD, kD) {
+ ... (60 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L120-L147` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L267-L268) · [Before (L120-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L120-L147)

```diff
-     function Vp() {
-       Ap();
-       const {
-         ctx: pp,
-         masterGain: op
-       } = Dp;
-       return pp && op ? {
-         ctx: pp,
-         destination: op,
-         holdAwake: pp => {
-           var op, gp;
-           (rp += pp ? 1 : -1, pp) ? null === (op = Dp._autoResume) || void 0 === op || op.call(Dp): null === (gp = Dp._autoSuspend) || void 0 === gp || gp.call(Dp)
-         },
-         sleep: () => {
-           var op;
-           if (rp > 0 || "suspending" === Dp.state || "running" !== pp.state) return;
- ... (12 more removed lines; see GitHub link above)
+     function GD(DD) {
+       return Math.sqrt(2 * (DD / 4 - yD) / 24)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L150-L151` → after: `L271-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L271-L273) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L150-L151)

```diff
-     function vp() {
-       Dp._suspendTimer && (clearTimeout(Dp._suspendTimer), Dp._suspendTimer = null)
+     function BD(DD) {
+       const JD = zD.h[DD];
+       return 0 !== DD && !JD.model && !JD.st && !JD.transTex
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L155-L158` → after: `L291-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L291-L295) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L155-L158)

```diff
-       const pp = Dp.ctx;
-       if (pp && "running" !== pp.state) {
-         if ("suspending" === Dp.state) return Dp._resumeAfterSuspend = !0, void pp.resume().catch((() => {}));
-         vp(), pp.resume().then(Fp, (() => {}))
+       return {
+         xs: new Int32Array(tD),
+         ys: new Int32Array(tD),
+         zs: new Int32Array(tD),
+         ceilings: new Uint16Array(tD)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L163` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L564) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L163)

```diff
-       "suspending" !== Dp.state ? Fp() : Dp._resumeAfterSuspend = !0
+       return !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L166-L170` → after: `L567-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L567-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L567-L655) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L166-L170)

```diff
-     function Fp() {
-       var pp;
-       Dp.state = "running";
-       for (const op of Dp._howls) op._emit("resume");
-       null === (pp = Dp._autoSuspend) || void 0 === pp || pp.call(Dp)
+     function MD(DD, JD, FD, kD) {
+       return (DD - kD[0]) ** 2 + (JD - kD[1]) ** 2 + (FD - kD[2]) ** 2
+     }
+ 
+     function ND(DD, JD) {
+       DD[0] = JD[0], DD[1] = JD[1], DD[2] = JD[2]
+     }
+ 
+     function aD(DD, JD, FD, kD) {
+       DD[0] = JD, DD[1] = FD, DD[2] = kD
+     }
+ 
+     function RD(DD) {
+       let [JD, FD] = DD;
+       return JD + Math.random() * (FD - JD)
+     }
+ ... (73 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L174-L175` → after: `L659-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L659-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L659-L785) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L174-L175)

```diff
-       var pp;
-       (Dp.volume(), Dp.ctx && Dp.autoUnlock) && (null === (pp = Dp._unlockAudio) || void 0 === pp || pp.call(Dp))
+       return {
+         xs: new Int32Array(gD),
+         ys: new Int32Array(gD),
+         zs: new Int32Array(gD),
+         blockIds: new Uint16Array(gD),
+         surfaceYs: new Float32Array(gD)
+       }
+     }
+     class dJ {
+       constructor(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         this.localPlayerId = DD, this.sounds = JD, this.lava = new Uint8Array(65536), this.fluidColumn = (0, xD.n)(), this.embers = new dD.g(PD, JJ, XD), this.pops = new dD.g(lD, FJ, wD), this.popSmoke = new dD.g(OD, kJ, WD), this.smoke = new dD.g(QD, sJ, AD), this.drips = new qD … [truncated]
+         for (const FD of (0, xD.d)("lava")) this.lava[FD] = 1;
+         this.eye = JD ? new CD(DD, this.lava) : null
+       }
+       get sourceCount() {
+ ... (111 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L177-L179` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L787) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L177-L179)

```diff
-     dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
-       console.error("Button click sound failed to load", pp)
-     }))
+     const zJ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/128.js` (Changed code · before: `L181-L194` → after: `L789-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdcR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f1314363e0ead602ebca12dbb0658f02acd3da92dccf4c866b095075fbc08fdc) · [After (L789-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/128.js#L789-L1043) · [Before (L181-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/128.js#L181-L194)

```diff
-   12314: (pp, op, gp) => {
-     gp.r(op);
-     var Zp = gp(7501),
-       Tp = gp(12316),
-       zp = gp(12324),
-       Op = gp(2271);
-     let Dp = null;
-     (0, Op.e)((pp => {
-       Dp ??= new Zp.Howl({
-         src: [...(0, zp.u)("uiClick").src]
-       });
-       const op = Dp.play(Tp.e);
-       (0, Tp.h)(Dp, .5 * pp, op)
-     }))
+   66278: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD,
+       g: () => UD
+     });
+     const kD = 1 / .6,
+       sD = {
+         kind: "smokePuff"
+       };
+     class UD {
+       constructor(DD, JD, FD) {
+         this.style = DD, this.capacity = JD, this.half = FD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
+       }
+       emit(DD, JD, FD) {
+         var kD;
+         let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
+ ... (239 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/129.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/129.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [127, 129];
+ export const ids = [129];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L77` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L4) · [Before (L4-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L4-L77)

```diff
-   37639: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       countDecodesAs: () => lp,
-       decodedAudio: () => bp
-     });
-     var Zp = gp(5824),
-       Tp = gp(7501);
-     const zp = Tp.Howler,
-       Op = new Map;
-     let Dp = 0;
-     const ap = {
-         song: 0,
-         sound: 0
-       },
-       Bp = new WeakMap,
-       Ip = new WeakSet;
- ... (58 more removed lines; see GitHub link above)
+   7616: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L88-L90` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L15-L17) · [Before (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L88-L90)

```diff
-     var Zp, Tp = gp(7509),
-       zp = gp(6194),
-       Op = gp(6865);
+     var kD, sD = FD(7620),
+       UD = FD(6184),
+       xD = FD(6942);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L96` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L23) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L96)

```diff
-       if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
+       if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L108` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L35) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L108)

```diff
-       Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
+       sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L152` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L79) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L152)

```diff
-     }, (0, Op.m)() && (Dp._unlockAudio = () => {
+     }, (0, xD.l)() && (dD._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L177` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L104) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L177)

```diff
-           } else "afterPaint" === Zp && (Zp = "queued", (0, zp.c)(op.timeStamp, (() => {
+           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L185` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L112) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L185)

```diff
-       for (const zp of Op.c) document.addEventListener(zp, Bp, {
+       for (const UD of xD.b) document.addEventListener(UD, pD, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/129.js` (Changed code · before: `L250` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010cR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-861b52b3ee20e0ce31eea1d19f40820348247737e18ddd5ba3289c0cecdb010c) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/129.js#L177) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/129.js#L250)

```diff
-     dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
+     LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/130.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/130.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66)

#### 1. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [127, 129, 130];
+ export const ids = [129, 130, 246];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L4-L90` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L4) · [Before (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L4-L90)

```diff
-   37639: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       countDecodesAs: () => lp,
-       decodedAudio: () => bp
-     });
-     var Zp = gp(5824),
-       Tp = gp(7501);
-     const zp = Tp.Howler,
-       Op = new Map;
-     let Dp = 0;
-     const ap = {
-         song: 0,
-         sound: 0
-       },
-       Bp = new WeakMap,
-       Ip = new WeakSet;
- ... (71 more removed lines; see GitHub link above)
+   7616: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L101-L103` → after: `L15-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L15-L17) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L101-L103)

```diff
-     var Zp, Tp = gp(7509),
-       zp = gp(6194),
-       Op = gp(6865);
+     var kD, sD = FD(7620),
+       UD = FD(6184),
+       xD = FD(6942);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L109` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L23) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L109)

```diff
-       if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
+       if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L121` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L35) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L121)

```diff
-       Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
+       sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L165` → after: `L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L79) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L165)

```diff
-     }, (0, Op.m)() && (Dp._unlockAudio = () => {
+     }, (0, xD.l)() && (dD._unlockAudio = () => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L190` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L104) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L190)

```diff
-           } else "afterPaint" === Zp && (Zp = "queued", (0, zp.c)(op.timeStamp, (() => {
+           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L198` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L112) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L198)

```diff
-       for (const zp of Op.c) document.addEventListener(zp, Bp, {
+       for (const UD of xD.b) document.addEventListener(UD, pD, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L263` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L177) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L263)

```diff
-     dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
+     LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L267-L303` → after: `L181-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L181-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L181-L186) · [Before (L267-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L267-L303)

```diff
-   37653: (pp, op, gp) => {
-     function Zp(pp, op) {
-       let {
-         afterJoin: gp,
-         joining: Zp,
-         idle: Tp,
-         fetchFile: zp,
-         Qo: Op = () => !1
-       } = op;
-       const Dp = op => {
-         op >= pp.length || Op() || gp((() => {
-           Tp((() => {
-             Op() || (Zp() ? Dp(op) : zp(pp[op]).catch((() => {})).finally((() => {
-               Dp(op + 1)
-             })))
-           }))
- ... (21 more removed lines; see GitHub link above)
+   12608: (DD, JD, FD) => {
+     FD.r(JD);
+     var kD = FD(7616),
+       sD = FD(12612),
+       UD = FD(12619),
+       xD = FD(2202);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/130.js` (Changed code · before: `L305-L602` → after: `L188-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-56b6949b7650c79ddb1c5e446885209feb6359985b859296d4103cf9bf3f7f66) · [After (L188-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/130.js#L188-L193) · [Before (L305-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/130.js#L305-L602)

```diff
- 
-     function zp(pp) {
-       return Tp = pp, () => {
-         Tp === pp && (Tp = null)
-       }
-     }
- 
-     function Op() {
-       return null !== Tp
-     }
- 
-     function Dp(pp, op, gp, zp) {
-       const Op = function(pp, op) {
-         return "randomCannon" === pp || "randomFirecracker" === pp ? "explosion" : pp.startsWith("gun") ? /_shot_|^headshot/.test(op) ? "combat" : null : pp.startsWith("mob") ? "creature" : /^(hit\d*|bow|successfulBowHit)$/.test(op) ? "combat" : /^(chestOpen|chestClose|doorOpen|d … [truncated]
-       }(pp, op);
-       if (null === Op || !Tp) return;
- ... (282 more removed lines; see GitHub link above)
+     (0, xD.e)((DD => {
+       dD ??= new kD.Howl({
+         src: [...(0, UD.z)("uiClick").src]
+       });
+       const JD = dD.play(sD.c);
+       (0, sD.e)(dD, .5 * DD, JD)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/131.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/131.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703)

#### 1. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [127, 131];
+ export const ids = [129, 131];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L4)

```diff
-   41215: (pp, op, gp) => {
+   38040: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L6)

```diff
-       recoverAudio: () => Dp
+       countDecodesAs: () => jD,
+       decodedAudio: () => tD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L8-L11` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L9-L31) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L8-L11)

```diff
-     var Zp = gp(6194),
-       Tp = gp(7501),
-       zp = gp(6865);
-     let Op = null;
+     var kD = FD(5813),
+       sD = FD(7616);
+     const UD = sD.Howler,
+       xD = new Map;
+     let dD = 0;
+     const uD = {
+         song: 0,
+         sound: 0
+       },
+       pD = new WeakMap,
+       zD = new WeakSet;
+ 
+     function jD(DD, JD) {
+       return pD.set(DD, JD), DD
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L14-L31` → after: `L34-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L34-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L34-L74) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L14-L31)

```diff
-       var op;
-       const gp = Tp.howlerOutput.ctx;
-       if (!gp) return;
-       if (null === (op = Op) || void 0 === op || op.abort(), Op = null, "hidden" !== document.visibilityState && ("running" === gp.state ? (0, Tp.howlerResumed)() : (0, Tp.resumeHowler)(), pp()), "running" === gp.state) return;
-       const Dp = new AbortController;
-       Op = Dp;
-       const ap = pp => {
-         "running" !== gp.state ? (0, Zp.c)(pp.timeStamp, Tp.resumeHowler) : Dp.abort()
-       };
-       for (const Zp of zp.e) document.addEventListener(Zp, ap, {
-         capture: !0,
-         signal: Dp.signal
-       });
-       gp.addEventListener("statechange", (() => {
-         "running" === gp.state && Dp.abort()
-       }), {
- ... (2 more removed lines; see GitHub link above)
+       if (zD.has(DD)) return;
+       zD.add(DD);
+       const JD = 1 === DD.decodeAudioData.length,
+         FD = DD.decodeAudioData.bind(DD);
+       DD.decodeAudioData = (DD, kD, sD) => {
+         const zD = DD => {
+           const JD = UD._howls.filter((DD => "loaded" !== DD._state));
+           try {
+             null === kD || void 0 === kD || kD(DD)
+           } finally {
+             const FD = JD.find((DD => "loaded" === DD._state));
+             void 0 !== FD && "string" === typeof FD._src && function(DD, JD, FD) {
+               var kD;
+               dD += FD - (null !== (kD = xD.get(JD)) && void 0 !== kD ? kD : 0), xD.set(JD, FD);
+               const sD = pD.get(DD);
+               void 0 !== sD && uD[sD]++
+ ... (25 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L34` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L77) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L34)

```diff
-   7501: (pp, op, gp) => {
+   7616: (DD, JD, FD) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L45-L47` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L88-L90) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L45-L47)

```diff
-     var Zp, Tp = gp(7509),
-       zp = gp(6194),
-       Op = gp(6865);
+     var kD, sD = FD(7620),
+       UD = FD(6184),
+       xD = FD(6942);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L53` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L96) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L53)

```diff
-       if (Dp.ctx || !Dp.usingWebAudio || "undefined" === typeof AudioContext || !(0, Op.m)()) return;
+       if (dD.ctx || !dD.usingWebAudio || "undefined" === typeof AudioContext || !(0, xD.l)()) return;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L65` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L108) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L65)

```diff
-       Tp.gain.setValueAtTime(Dp._muted ? 0 : null !== (pp = Dp._volume) && void 0 !== pp ? pp : 1, Zp.currentTime), Tp.connect(Zp.destination), Dp.ctx = Zp, Dp.masterGain = Tp, null === (op = Dp._setup) || void 0 === op || op.call(Dp)
+       sD.gain.setValueAtTime(dD._muted ? 0 : null !== (DD = dD._volume) && void 0 !== DD ? DD : 1, kD.currentTime), sD.connect(kD.destination), dD.ctx = kD, dD.masterGain = sD, null === (JD = dD._setup) || void 0 === JD || JD.call(dD)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L109` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L152) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L109)

```diff
-     }, (0, Op.m)() && (Dp._unlockAudio = () => {
+     }, (0, xD.l)() && (dD._unlockAudio = () => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L134` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L177) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L134)

```diff
-           } else "afterPaint" === Zp && (Zp = "queued", (0, zp.c)(op.timeStamp, (() => {
+           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L142` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L185) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L142)

```diff
-       for (const zp of Op.c) document.addEventListener(zp, Bp, {
+       for (const UD of xD.b) document.addEventListener(UD, pD, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/131.js` (Changed code · before: `L207` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-108421cec07e8a6e70741a9f8a0737b2894859440300d99a19b6b3e0be45c703) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/131.js#L250) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/131.js#L207)

```diff
-     dp && (Dp._autoSuspend = () => rp > 0 ? Tp.Howler : dp()), Promise.all([gp.e(241), gp.e(240)]).then((() => gp(12314))).catch((pp => {
+     LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/132.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/132.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L3)

```diff
- export const ids = [132];
+ export const ids = [129, 131, 132];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L5-L27` → after: `L4-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L4-L50) · [Before (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L5-L27)

```diff
-   7509: (pp, op, gp) => {
-     var Zp;
-     ! function() {
-       var Tp = function() {
-         this.init()
-       };
-       Tp.prototype = {
-         init: function() {
-           var pp = this || zp;
-           return pp._counter = 1e3, pp._html5AudioPool = [], pp.html5PoolSize = 10, pp._codecs = {}, pp._howls = [], pp._muted = !1, pp._volume = 1, pp._canPlayEvent = "canplaythrough", pp._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, p … [truncated]
-         },
-         volume: function(pp) {
-           var op = this || zp;
-           if (pp = parseFloat(pp), op.ctx || jp(), "undefined" !== typeof pp && pp >= 0 && pp <= 1) {
-             if (op._volume = pp, op._muted) return op;
-             op.usingWebAudio && op.masterGain.gain.setValueAtTime(pp, zp.ctx.currentTime);
- ... (7 more removed lines; see GitHub link above)
+   38040: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       countDecodesAs: () => jD,
+       decodedAudio: () => tD
+     });
+     var kD = FD(5813),
+       sD = FD(7616);
+     const UD = sD.Howler,
+       xD = new Map;
+     let dD = 0;
+     const uD = {
+         song: 0,
+         sound: 0
+       },
+       pD = new WeakMap,
+       zD = new WeakSet;
+ ... (31 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L41-L72` → after: `L53-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L53-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L53-L152) · [Before (L41-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L41-L72)

```diff
-         },
-         stop: function() {
-           for (var pp = this || zp, op = 0; op < pp._howls.length; op++) pp._howls[op].stop();
-           return pp
-         },
-         unload: function() {
-           for (var pp = this || zp, op = pp._howls.length - 1; op >= 0; op--) pp._howls[op].unload();
-           return pp.usingWebAudio && pp.ctx && "undefined" !== typeof pp.ctx.close && (pp.ctx.close(), pp.ctx = null, jp()), pp
-         },
-         codecs: function(pp) {
-           return (this || zp)._codecs[pp.replace(/^x-/, "")]
-         },
-         _setup: function() {
-           var pp = this || zp;
-           if (pp.state = pp.ctx && pp.ctx.state || "suspended", pp._autoSuspend(), !pp.usingWebAudio)
-             if ("undefined" !== typeof Audio) try {
- ... (16 more removed lines; see GitHub link above)
+         };
+         if (!JD) return FD(DD, zD, sD);
+         const jD = FD(DD).then(zD);
+         return jD.catch((DD => {
+           null === sD || void 0 === sD || sD(DD)
+         })), jD
+       }
+     }(0, kD.c)(tD);
+     const yD = sD.Howl.prototype,
+       hD = yD.init;
+     yD.init = function(DD) {
+       return sD.Howler.volume(), UD.ctx && eD(UD.ctx), hD.call(this, DD)
+     };
+     const rD = yD.unload;
+     yD.unload = function() {
+       const DD = this._src,
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L74-L125` → after: `L154-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L154-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L154-L180) · [Before (L74-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L74-L125)

```diff
-           if (!op || "function" !== typeof op.canPlayType) return pp;
-           var gp = op.canPlayType("audio/mpeg;").replace(/^no$/, ""),
-             Zp = pp._navigator ? pp._navigator.userAgent : "",
-             Tp = Zp.match(/OPR\/([0-6].)/g),
-             Op = Tp && parseInt(Tp[0].split("/")[1], 10) < 33,
-             Dp = -1 !== Zp.indexOf("Safari") && -1 === Zp.indexOf("Chrome"),
-             ap = Zp.match(/Version\/(.*?) /),
-             Bp = Dp && ap && parseInt(ap[1], 10) < 15;
-           return pp._codecs = {
-             mp3: !(Op || !gp && !op.canPlayType("audio/mp3;").replace(/^no$/, "")),
-             mpeg: !!gp,
-             opus: !!op.canPlayType('audio/ogg; codecs="opus"').replace(/^no$/, ""),
-             ogg: !!op.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
-             oga: !!op.canPlayType('audio/ogg; codecs="vorbis"').replace(/^no$/, ""),
-             wav: !!(op.canPlayType('audio/wav; codecs="1"') || op.canPlayType("audio/wav")).replace(/^no$/, ""),
-             aac: !!op.canPlayType("audio/aac;").replace(/^no$/, ""),
- ... (36 more removed lines; see GitHub link above)
+     }
+     dD._setup = function() {
+       if (null === hD || void 0 === hD || hD.call(this), dD.ctx && dD.masterGain && yD.length > 0) {
+         const JD = yD;
+         yD = [];
+         for (const FD of JD) try {
+           FD()
+         } catch (DD) {
+           console.error("Audio output waiter failed", DD)
+         }
+       }
+     }, (0, xD.l)() && (dD._unlockAudio = () => {
+       const DD = dD.ctx;
+       if (dD._audioUnlocked || !DD) return;
+       dD.autoUnlock = !1;
+       const JD = DD.createBuffer(1, 1, 22050);
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L128-L134` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L183-L184) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L128-L134)

```diff
-         _obtainHtml5Audio: function() {
-           var pp = this || zp;
-           if (pp._html5AudioPool.length) return pp._html5AudioPool.pop();
-           var op = (new Audio).play();
-           return op && "undefined" !== typeof Promise && (op instanceof Promise || "function" === typeof op.then) && op.catch((function() {
-             console.warn("HTML5 Audio pool exhausted, returning potentially locked audio object.")
-           })), new Audio
+         uD = () => {
+           GD(), sD()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L136-L168` → after: `L186-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L186-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L186-L192) · [Before (L136-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L136-L168)

```diff
-         _releaseHtml5Audio: function(pp) {
-           var op = this || zp;
-           return pp._unlocked && op._html5AudioPool.push(pp), op
-         },
-         _autoSuspend: function() {
-           var pp = this;
-           if (pp.autoSuspend && pp.ctx && "undefined" !== typeof pp.ctx.suspend && zp.usingWebAudio) {
-             for (var op = 0; op < pp._howls.length; op++)
-               if (pp._howls[op]._webAudio)
-                 for (var gp = 0; gp < pp._howls[op]._sounds.length; gp++)
-                   if (!pp._howls[op]._sounds[gp].Jl) return pp;
-             return pp._suspendTimer && clearTimeout(pp._suspendTimer), pp._suspendTimer = setTimeout((function() {
-               if (pp.autoSuspend) {
-                 pp._suspendTimer = null, pp.state = "suspending";
-                 var op = function() {
-                   pp.state = "suspended", pp._resumeAfterSuspend && (delete pp._resumeAfterSuspend, pp._autoResume())
- ... (17 more removed lines; see GitHub link above)
+         pD = JD => {
+           if (GD(), "inTap" === kD) {
+             if ("running" === DD.state) return;
+             console.warn("A click's resume after its frame left Howler's context suspended, so this click resumes it"), sD()
+           } else "afterPaint" === kD && (kD = "queued", (0, UD.d)(JD.timeStamp, (() => {
+             kD = "inTap", sD()
+           })))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L170-L266` → after: `L194-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L194-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L194-L228) · [Before (L170-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L170-L266)

```diff
-       Op.prototype = {
-         init: function(pp) {
-           var op = this;
-           return zp.ctx || jp(), op._autoplay = pp.autoplay || !1, op._format = "string" !== typeof pp.format ? pp.format : [pp.format], op._html5 = pp.html5 || !1, op._muted = pp.mute || !1, op._loop = pp.loop || !1, op._pool = pp.pool || 5, op._preload = "boolean" !== typeof pp … [truncated]
-             method: pp.xhr && pp.xhr.method ? pp.xhr.method : "GET",
-             headers: pp.xhr && pp.xhr.headers ? pp.xhr.headers : null,
-             withCredentials: !(!pp.xhr || !pp.xhr.withCredentials) && pp.xhr.withCredentials
-           }, op._duration = 0, op._state = "unloaded", op._sounds = [], op._endTimers = {}, op._queue = [], op._playLock = !1, op._onend = pp.onend ? [{
-             Il: pp.onend
-           }] : [], op._onfade = pp.onfade ? [{
-             Il: pp.onfade
-           }] : [], op._onload = pp.onload ? [{
-             Il: pp.onload
-           }] : [], op._onloaderror = pp.onloaderror ? [{
-             Il: pp.onloaderror
-           }] : [], op._onplayerror = pp.onplayerror ? [{
- ... (81 more removed lines; see GitHub link above)
+       for (const UD of ["touchstart", "touchend"]) document.addEventListener(UD, uD, {
+         capture: !0,
+         signal: FD.signal
+       });
+       for (const UD of xD.b) document.addEventListener(UD, pD, {
+         capture: !0,
+         signal: FD.signal
+       })
+     });
+     let BD = 0;
+     const LD = null === (kD = dD._autoSuspend) || void 0 === kD ? void 0 : kD.bind(sD.Howler);
+ 
+     function SD() {
+       cD();
+       const {
+         ctx: DD,
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L268-L617` → after: `L230-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L230-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L230-L366) · [Before (L268-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L268-L617)

```diff
-           if (!(Bp >= jp)) {
-             var Cp = Dp._node;
-             if (gp._webAudio) {
-               var ip = function() {
-                 gp._playLock = !1, qp(), gp._refreshBuffer(Dp);
-                 var pp = Dp._muted || gp._muted ? 0 : Dp._volume;
-                 Cp.gain.setValueAtTime(pp, zp.ctx.currentTime), Dp._playStart = zp.ctx.currentTime, "undefined" === typeof Cp.bufferSource.start ? Dp._loop ? Cp.bufferSource.noteGrainOn(0, Bp, 86400) : Cp.bufferSource.noteGrainOn(0, Bp, Ip) : Dp._loop ? Cp.bufferSource.start(0, B … [truncated]
-                   gp._emit("play", Dp._id), gp._loadQueue()
-                 }), 0)
-               };
-               "running" === zp.state && "interrupted" !== zp.ctx.state ? ip() : (gp._playLock = !0, gp.once("resume", ip), gp._clearTimer(Dp._id))
-             } else {
-               var Up = function() {
-                 Cp.currentTime = Bp, Cp.muted = Dp._muted || gp._muted || zp._muted || Cp.muted, Cp.volume = Dp._volume * zp.volume(), Cp.playbackRate = Dp._rate;
-                 try {
-                   var Zp = Cp.play();
- ... (334 more removed lines; see GitHub link above)
+           DD.suspend().then(kD, kD)
+         },
+         wake: nD
+       } : null
+     }
+ 
+     function fD() {
+       dD._suspendTimer && (clearTimeout(dD._suspendTimer), dD._suspendTimer = null)
+     }
+ 
+     function nD() {
+       const DD = dD.ctx;
+       if (DD && "running" !== DD.state) {
+         if ("suspending" === dD.state) return dD._resumeAfterSuspend = !0, void DD.resume().catch((() => {}));
+         fD(), DD.resume().then(ID, (() => {}))
+       }
+ ... (121 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L619-L632` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L368) · [Before (L619-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L619-L632)

```diff
-           return [pp]
-         },
-         _refreshBuffer: function(pp) {
-           return pp._node.bufferSource = zp.ctx.createBufferSource(), pp._node.bufferSource.buffer = ap[this._src], pp._panner ? pp._node.bufferSource.connect(pp._panner) : pp._node.bufferSource.connect(pp._node), pp._node.bufferSource.loop = pp._loop, pp._loop && (pp._node.buffe … [truncated]
-         },
-         _cleanBuffer: function(pp) {
-           var op = zp._navigator && zp._navigator.vendor.indexOf("Apple") >= 0;
-           if (zp._scratchBuffer && pp.bufferSource && (pp.bufferSource.onended = null, pp.bufferSource.disconnect(0), op)) try {
-             pp.bufferSource.buffer = zp._scratchBuffer
-           } catch (gp) {}
-           return pp.bufferSource = null, this
-         },
-         _clearSound: function(pp) {
-           /MSIE |Trident\//.test(zp._navigator && zp._navigator.userAgent) || (pp.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA")
+           uD.length > 0 && (0, pD.b)(uD, DD)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L634-L669` → after: `L370-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L370-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L370-L392) · [Before (L634-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L634-L669)

```diff
-       };
-       var Dp = function(pp) {
-         this._parent = pp, this.init()
-       };
-       Dp.prototype = {
-         init: function() {
-           var pp = this,
-             op = pp._parent;
-           return pp._muted = op._muted, pp._loop = op._loop, pp._volume = op._volume, pp._rate = op._rate, pp._seek = 0, pp.Jl = !0, pp._ended = !0, pp._sprite = "__default", pp._id = ++zp._counter, op._sounds.push(pp), pp.create(), pp
-         },
-         create: function() {
-           var pp = this,
-             op = pp._parent,
-             gp = zp._muted || pp._muted || pp._parent._muted ? 0 : pp._volume;
-           return op._webAudio ? (pp._node = "undefined" === typeof zp.ctx.createGain ? zp.ctx.createGainNode() : zp.ctx.createGain(), pp._node.gain.setValueAtTime(gp, zp.ctx.currentTime), pp._node.paused = !0, pp._node.connect(zp.masterGain)) : zp.noAudio || (pp._node = zp._obtai … [truncated]
-         },
- ... (20 more removed lines; see GitHub link above)
+       }({
+         ...zD,
+         fetchFile: xD.b,
+         canPlay: DD => !!dD.Howler.codecs(DD)
+       })
+   },
+   38084: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => pD,
+       f: () => zD
+     });
+     var kD = FD(7616),
+       sD = FD(892);
+     const UD = {
+         underground: {
+           hz: 450,
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L672-L688` → after: `L417-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L417-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L417-L467) · [Before (L672-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L672-L688)

```diff
-       var ap = {},
-         Bp = function(pp) {
-           var op = pp._src;
-           if (ap[op]) return pp._duration = ap[op].duration, void bp(pp);
-           if (/^data:[^;]+;base64,/.test(op)) {
-             for (var gp = atob(op.split(",")[1]), Zp = new Uint8Array(gp.length), Tp = 0; Tp < gp.length; ++Tp) Zp[Tp] = gp.charCodeAt(Tp);
-             lp(Zp.buffer, pp)
-           } else {
-             var zp = new XMLHttpRequest;
-             zp.open(pp._xhr.method, op, !0), zp.withCredentials = pp._xhr.withCredentials, zp.responseType = "arraybuffer", pp._xhr.headers && Object.keys(pp._xhr.headers).forEach((function(op) {
-               zp.setRequestHeader(op, pp._xhr.headers[op])
-             })), zp.onload = function() {
-               var op = (zp.status + "")[0];
-               "0" === op || "2" === op || "3" === op ? lp(zp.response, pp) : pp._emit("loaderror", null, "Failed loading audio file with status: " + zp.status + ".")
-             }, zp.onerror = function() {
-               pp._webAudio && (pp._html5 = !0, pp._webAudio = !1, pp._sounds = [], delete ap[op], pp.load())
- ... (1 more removed lines; see GitHub link above)
+       uD.set(xD, {
+         howl: UD,
+         id: JD,
+         muffle: FD,
+         restore: yD,
+         input: eD,
+         masterGain: pD
+       }), UD.once("stop", yD, JD), UD.loop(JD) || UD.once("end", yD, JD)
+     }
+ 
+     function zD(DD) {
+       (0, kD.whenAudioOutput)((() => {
+         (0, sD.d)((() => {
+           const {
+             ctx: JD,
+             masterGain: FD
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L690-L733` → after: `L469-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L469-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L469-L505) · [Before (L690-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L690-L733)

```diff
-         },
-         Ip = function(pp) {
-           try {
-             pp.send()
-           } catch (op) {
-             pp.onerror()
-           }
-         },
-         lp = function(pp, op) {
-           var gp = function() {
-               op._emit("loaderror", null, "Decoding audio data failed.")
-             },
-             Zp = function(pp) {
-               pp && op._sounds.length > 0 ? (ap[op._src] = pp, bp(op, pp)) : gp()
-             };
-           "undefined" !== typeof Promise && 1 === zp.ctx.decodeAudioData.length ? zp.ctx.decodeAudioData(pp).then(Zp).catch(gp) : zp.ctx.decodeAudioData(pp, Zp, gp)
- ... (28 more removed lines; see GitHub link above)
+           return FD
+         }(DD);
+         const kD = DD.createGain();
+         kD.gain.value = pD, zD.connect(FD).connect(kD).connect(JD)
+       }
+       return dD.set(FD, zD), zD
+     }
+   },
+   38047: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD,
+       g: () => sD,
+       j: () => kD
+     });
+ 
+     function kD(DD) {
+ ... (21 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L735-L782` → after: `L507-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L507-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L507-L515) · [Before (L735-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L735-L782)

```diff
-       }.apply(op, [])) || (pp.exports = Zp), op.Howler = zp, op.Howl = Op, "undefined" !== typeof gp.g ? (gp.g.HowlerGlobal = Tp, gp.g.Howler = zp, gp.g.Howl = Op, gp.g.Sound = Dp) : "undefined" !== typeof window && (window.HowlerGlobal = Tp, window.Howler = zp, window.Howl = Op, … [truncated]
-     }(),
-     function() {
-       var pp;
-       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(pp) {
-         var op = this;
-         if (!op.ctx || !op.ctx.listener) return op;
-         for (var gp = op._howls.length - 1; gp >= 0; gp--) op._howls[gp].stereo(pp);
-         return op
-       }, HowlerGlobal.prototype.pos = function(pp, op, gp) {
-         var Zp = this;
-         return Zp.ctx && Zp.ctx.listener ? (op = "number" !== typeof op ? Zp._pos[1] : op, gp = "number" !== typeof gp ? Zp._pos[2] : gp, "number" !== typeof pp ? Zp._pos : (Zp._pos = [pp, op, gp], "undefined" !== typeof Zp.ctx.listener.positionX ? (Zp.ctx.listener.positionX.setT … [truncated]
-       }, HowlerGlobal.prototype.orientation = function(pp, op, gp, Zp, Tp, zp) {
-         var Op = this;
-         if (!Op.ctx || !Op.ctx.listener) return Op;
-         var Dp = Op._orientation;
- ... (32 more removed lines; see GitHub link above)
+         return !(this.voices.length >= this.maxVoices && !this.dropLeastWorth(this.voices, DD)) && (this.voices.push(DD), !0)
+       }
+       dropLeastWorth(DD, JD) {
+         let FD = null,
+           kD = 1 / 0;
+         for (const sD of DD) {
+           if (!sD.canStop()) continue;
+           const DD = UD(sD, JD.startMs);
+           DD < kD && (FD = sD, kD = DD)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L784-L789` → after: `L517-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L517-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L517-L536) · [Before (L784-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L784-L789)

```diff
-         for (var zp = Zp._getSoundIds(gp), Op = 0; Op < zp.length; Op++) {
-           var Dp = Zp._soundById(zp[Op]);
-           if (Dp) {
-             if ("number" !== typeof pp) return Dp._stereo;
-             Dp._stereo = pp, Dp._pos = [pp, 0, 0], Dp._node && (Dp._pannerAttr.panningModel = "equalpower", Dp._panner && Dp._panner.pan || op(Dp, Tp), "spatial" === Tp ? "undefined" !== typeof Dp._panner.positionX ? (Dp._panner.positionX.setValueAtTime(pp, Howler.ctx.currentTime … [truncated]
-           }
+         return !(!FD || JD.loudness < kD) && (this.voices.splice(this.voices.indexOf(FD), 1), FD.stop(), !0)
+       }
+     }
+   },
+   38075: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => LD,
+       d: () => GD,
+       h: () => rD
+     });
+     var kD = FD(1633),
+       sD = FD(7616);
+     const UD = {
+         water: {
+           hz: 1600,
+           q: 1
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L792-L811` → after: `L629-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L629-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L629-L641) · [Before (L792-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L792-L811)

```diff
-       }, Howl.prototype.pos = function(pp, gp, Zp, Tp) {
-         var zp = this;
-         if (!zp._webAudio) return zp;
-         if ("loaded" !== zp._state) return zp._queue.push({
-           event: "pos",
-           action: function() {
-             zp.pos(pp, gp, Zp, Tp)
-           }
-         }), zp;
-         if (gp = "number" !== typeof gp ? 0 : gp, Zp = "number" !== typeof Zp ? -.5 : Zp, "undefined" === typeof Tp) {
-           if ("number" !== typeof pp) return zp._pos;
-           zp._pos = [pp, gp, Zp]
-         }
-         for (var Op = zp._getSoundIds(Tp), Dp = 0; Dp < Op.length; Dp++) {
-           var ap = zp._soundById(Op[Dp]);
-           if (ap) {
- ... (4 more removed lines; see GitHub link above)
+       }
+     }
+     class sD {
+       constructor() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         this.booleans = {}, this._onUpdate = void 0, this._onUpdate = DD
+       }
+       setBooleanType(DD, JD) {
+         const FD = this._getTotalBooleanVal();
+         this.booleans[DD] = !!JD;
+         const kD = this.getTotalBooleanVal();
+         var sD;
+         kD !== FD && (null === (sD = this._onUpdate) || void 0 === sD || sD.call(this, kD, this.booleans));
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L813-L832` → after: `L643-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L643-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L643-L669) · [Before (L813-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L813-L832)

```diff
-       }, Howl.prototype.orientation = function(pp, gp, Zp, Tp) {
-         var zp = this;
-         if (!zp._webAudio) return zp;
-         if ("loaded" !== zp._state) return zp._queue.push({
-           event: "orientation",
-           action: function() {
-             zp.orientation(pp, gp, Zp, Tp)
-           }
-         }), zp;
-         if (gp = "number" !== typeof gp ? zp._orientation[1] : gp, Zp = "number" !== typeof Zp ? zp._orientation[2] : Zp, "undefined" === typeof Tp) {
-           if ("number" !== typeof pp) return zp._orientation;
-           zp._orientation = [pp, gp, Zp]
-         }
-         for (var Op = zp._getSoundIds(Tp), Dp = 0; Dp < Op.length; Dp++) {
-           var ap = zp._soundById(Op[Dp]);
-           if (ap) {
- ... (4 more removed lines; see GitHub link above)
+       }
+       removeBoolean(DD) {
+         const JD = this._getTotalBooleanVal();
+         delete this.booleans[DD];
+         const FD = this._getTotalBooleanVal();
+         var kD;
+         null !== FD && FD !== JD && (null === (kD = this._onUpdate) || void 0 === kD || kD.call(this, FD, this.booleans));
+         return null !== FD && void 0 !== FD && FD
+       }
+       getBooleanType(DD) {
+         return this.booleans[DD]
+       }
+       getTotalBooleanVal() {
+         throw new Error("This is an abstract class, use BooleanAndCombinator")
+       }
+       forceUpdate() {
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/132.js` (Changed code · before: `L893` → after: `L672-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-942cd03821e125e11e650cb22ff6cfce596599b820007ad33a8d6e68377745a7) · [After (L672-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/132.js#L672-L686) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/132.js#L893)

```diff
-     }()
+       _getTotalBooleanVal() {
+         let DD = !1,
+           JD = !1;
+         for (const FD in this.booleans) DD = !0, JD ||= this.booleans[FD];
+         return DD ? JD : null
+       }
+     }
+   },
+   38087: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => kD,
+       e: () => sD
+     });
+     const kD = 15,
+       sD = 3
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/133.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/133.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61)

#### 1. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [133];
+ export const ids = [129, 133];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/133.js#L4)

```diff
-   7517: (pp, op, gp) => {
+   41815: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/133.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/133.js#L6)

```diff
-       default: () => Vp
+       recoverAudio: () => dD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L8-L39` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/133.js#L8-L21) · [Before (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/133.js#L8-L39)

```diff
-     var Zp = gp(2030),
-       Tp = gp(64),
-       zp = gp(1521),
-       Op = gp(1437),
-       Dp = gp(1432),
-       ap = gp(2838),
-       Bp = gp(2023),
-       Ip = gp(1962),
-       lp = gp(1427),
-       bp = gp(1401),
-       jp = gp(1954),
-       qp = gp(1875),
-       Cp = gp(5190),
-       ip = gp(2050),
-       Up = gp(1620);
-     const rp = [{
- ... (16 more removed lines; see GitHub link above)
+     var kD = FD(6184),
+       sD = FD(7616),
+       UD = FD(6942);
+     let xD = null;
+ 
+     function dD(DD) {
+       var JD;
+       const FD = sD.howlerOutput.ctx;
+       if (!FD) return;
+       if (null === (JD = xD) || void 0 === JD || JD.abort(), xD = null, "hidden" !== document.visibilityState && ("running" === FD.state ? (0, sD.howlerResumed)() : (0, sD.resumeHowler)(), DD()), "running" === FD.state) return;
+       const dD = new AbortController;
+       xD = dD;
+       const uD = DD => {
+         "running" !== FD.state ? (0, kD.d)(DD.timeStamp, sD.resumeHowler) : dD.abort()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L41-L42` → after: `L23-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L23-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/133.js#L23-L151) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/133.js#L41-L42)

```diff
- 
-     function Vp() {
+       for (const kD of UD.f) document.addEventListener(kD, uD, {
+         capture: !0,
+         signal: dD.signal
+       });
+       FD.addEventListener("statechange", (() => {
+         "running" === FD.state && dD.abort()
+       }), {
+         signal: dD.signal
+       })
+     }
+   },
+   7616: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       Howl: () => sD.Howl,
+       Howler: () => sD.Howler,
+       howlerOutput: () => uD,
+ ... (113 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L44-L47` → after: `L153-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L153-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/133.js#L153-L196) · [Before (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/133.js#L44-L47)

```diff
-         t: pp
-       } = (0, zp.D)(), op = (0, Bp.useNavigatePreserveSearch)(), gp = (0, Zp.r)(), {
-         isUserContextUpdating: Vp
-       } = (0, Op.d)(), vp = (0, ap.j)("studio"), Sp = (0, Dp.i)(), Rp = (Fp = gp.pathname).startsWith(ip.u) ? null : Fp.startsWith(dp.docs) ? "docs" : Fp.startsWith(dp.leaderboard) ? "leaderboard" : "myGames";
+         ctx: DD,
+         masterGain: JD
+       } = dD;
+       return DD && JD ? {
+         ctx: DD,
+         destination: JD,
+         holdAwake: DD => {
+           var JD, FD;
+           (BD += DD ? 1 : -1, DD) ? null === (JD = dD._autoResume) || void 0 === JD || JD.call(dD): null === (FD = dD._autoSuspend) || void 0 === FD || FD.call(dD)
+         },
+         sleep: () => {
+           var JD;
+           if (BD > 0 || "suspending" === dD.state || "running" !== DD.state) return;
+           fD(), null === (JD = dD._autoSuspend) || void 0 === JD || JD.call(dD);
+           const FD = dD._suspendTimer;
+           if (null === FD || void 0 === FD) return;
+ ... (28 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/133.js` (Changed code · before: `L49-L110` → after: `L198-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cf6e569688945368b473f459ac6e49493e0d75e8afed1ae76f8181306ec33f61) · [After (L198-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/133.js#L198-L209) · [Before (L49-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/133.js#L49-L110)

```diff
-       const Ap = function(pp) {
-         return pp.startsWith(ip.u) ? {
-           title: "studio:backToStudio",
-           icon: "arrow-left",
-           to: dp.myGames
-         } : {
-           title: "studio:leaveStudio",
-           icon: "left-from-bracket",
-           to: "/"
-         }
-       }(gp.pathname);
-       return (0, Tp.useEffect)((() => {
-         bp.b.close({
-           gameState: "studio"
-         })
-       }), []), (0, Up.jsxs)("div", {
- ... (46 more removed lines; see GitHub link above)
+       dD.state = "running";
+       for (const JD of dD._howls) JD._emit("resume");
+       null === (DD = dD._autoSuspend) || void 0 === DD || DD.call(dD)
+     }
+ 
+     function cD() {
+       var DD;
+       (dD.volume(), dD.ctx && dD.autoUnlock) && (null === (DD = dD._unlockAudio) || void 0 === DD || DD.call(dD))
+     }
+     LD && (dD._autoSuspend = () => BD > 0 ? sD.Howler : LD()), Promise.all([FD.e(247), FD.e(246)]).then((() => FD(12608))).catch((DD => {
+       console.error("Button click sound failed to load", DD)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/134.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/134.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L4-L116` → after: `L5-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L5-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/134.js#L5-L27) · [Before (L4-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/134.js#L4-L116)

```diff
-   7537: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => bp
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(1875),
-       Op = gp(1962),
-       Dp = gp(5043),
-       ap = gp(848),
-       Bp = gp(4986),
-       Ip = gp(6288),
-       lp = gp(1620);
- 
-     function bp(pp) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+   7620: (DD, JD, FD) => {
+     var kD;
+     ! function() {
+       var sD = function() {
+         this.init()
+       };
+       sD.prototype = {
+         init: function() {
+           var DD = this || UD;
+           return DD._counter = 1e3, DD._html5AudioPool = [], DD.html5PoolSize = 10, DD._codecs = {}, DD._howls = [], DD._muted = !1, DD._volume = 1, DD._canPlayEvent = "canplaythrough", DD._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, D … [truncated]
+         },
+         volume: function(DD) {
+           var JD = this || UD;
+           if (DD = parseFloat(DD), JD.ctx || eD(), "undefined" !== typeof DD && DD >= 0 && DD <= 1) {
+             if (JD._volume = DD, JD._muted) return JD;
+             JD.usingWebAudio && JD.masterGain.gain.setValueAtTime(DD, UD.ctx.currentTime);
+ ... (7 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L118-L229` → after: `L29-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L29-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/134.js#L29-L830) · [Before (L118-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/134.js#L118-L229)

```diff
-         })]
-       })
-     }
- 
-     function Ap() {
-       const {
-         t: pp
-       } = (0, Bp.D)(), op = (0, ip.useNavigatePreserveSearch)(), {
-         userContext: gp,
-         isUserContextUpdating: Tp
-       } = (0, Ip.d)(), {
-         isCreating: dp,
-         create: Vp
-       } = (0, Up.l)(), [Ap, yp] = (0, Zp.useState)(null), [sp, Jp] = (0, Zp.useState)(null), [Lp, kp] = (0, Zp.useState)(!1);
-       (0, Zp.useEffect)((() => {
-         Tp || (kp(!1), lp.d.getPublishedGamePreviews(gp, {
- ... (96 more removed lines; see GitHub link above)
+           return JD._volume
+         },
+         mute: function(DD) {
+           var JD = this || UD;
+           JD.ctx || eD(), JD._muted = DD, JD.usingWebAudio && JD.masterGain.gain.setValueAtTime(DD ? 0 : JD._volume, UD.ctx.currentTime);
+           for (var FD = 0; FD < JD._howls.length; FD++)
+             if (!JD._howls[FD]._webAudio)
+               for (var kD = JD._howls[FD]._getSoundIds(), sD = 0; sD < kD.length; sD++) {
+                 var xD = JD._howls[FD]._soundById(kD[sD]);
+                 xD && xD._node && (xD._node.muted = !!DD || xD._muted)
+               }
+           return JD
+         },
+         stop: function() {
+           for (var DD = this || UD, JD = 0; JD < DD._howls.length; JD++) DD._howls[JD].stop();
+           return DD
+ ... (786 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L231-L294` → after: `L832-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L832-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/134.js#L832-L858) · [Before (L231-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/134.js#L231-L294)

```diff
-         }), mp && (0, Rp.jsx)(Fp, {})]
-       })
-     }
-   },
-   7541: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op,
-       h: () => zp
-     });
-     var Zp = gp(2050),
-       Tp = gp(1620);
- 
-     function zp(pp) {
-       let {
-         thumbnail: op,
-         name: gp
- ... (48 more removed lines; see GitHub link above)
+         }
+         return UD
+       }, Howl.prototype.pannerAttr = function() {
+         var DD, FD, kD, sD = this,
+           UD = arguments;
+         if (!sD._webAudio) return sD;
+         if (0 === UD.length) return sD._pannerAttr;
+         if (1 === UD.length) {
+           if ("object" !== typeof UD[0]) return (kD = sD._soundById(parseInt(UD[0], 10))) ? kD._pannerAttr : sD._pannerAttr;
+           DD = UD[0], "undefined" === typeof FD && (DD.pannerAttr || (DD.pannerAttr = {
+             coneInnerAngle: DD.coneInnerAngle,
+             coneOuterAngle: DD.coneOuterAngle,
+             coneOuterGain: DD.coneOuterGain,
+             distanceModel: DD.distanceModel,
+             maxDistance: DD.maxDistance,
+             refDistance: DD.refDistance,
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/134.js` (Changed code · before: `L296-L304` → after: `L860-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85eR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-73ebf70303693ec5ae896bb61bb828faba6fe09f19401506c3d9287b8a3be85e) · [After (L860-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/134.js#L860-L894) · [Before (L296-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/134.js#L296-L304)

```diff
-         }), (0, Op.jsx)("tbody", {
-           children: gp.map(((pp, op) => (0, Op.jsx)(Zp.Fragment, {
-             children: Dp(pp, op)
-           }, Tp(pp))))
-         })]
-       })
-     }
-   },
-   7529: () => {}
+         } else 2 === UD.length && (DD = UD[0], FD = parseInt(UD[1], 10));
+         for (var xD = sD._getSoundIds(FD), dD = 0; dD < xD.length; dD++)
+           if (kD = sD._soundById(xD[dD])) {
+             var uD = kD._pannerAttr;
+             uD = {
+               coneInnerAngle: "undefined" !== typeof DD.coneInnerAngle ? DD.coneInnerAngle : uD.coneInnerAngle,
+               coneOuterAngle: "undefined" !== typeof DD.coneOuterAngle ? DD.coneOuterAngle : uD.coneOuterAngle,
+               coneOuterGain: "undefined" !== typeof DD.coneOuterGain ? DD.coneOuterGain : uD.coneOuterGain,
+               distanceModel: "undefined" !== typeof DD.distanceModel ? DD.distanceModel : uD.distanceModel,
+               maxDistance: "undefined" !== typeof DD.maxDistance ? DD.maxDistance : uD.maxDistance,
+               refDistance: "undefined" !== typeof DD.refDistance ? DD.refDistance : uD.refDistance,
+               rolloffFactor: "undefined" !== typeof DD.rolloffFactor ? DD.rolloffFactor : uD.rolloffFactor,
+               panningModel: "undefined" !== typeof DD.panningModel ? DD.panningModel : uD.panningModel
+             };
+             var pD = kD._panner;
+             pD ? (pD.coneInnerAngle = uD.coneInnerAngle, pD.coneOuterAngle = uD.coneOuterAngle, pD.coneOuterGain = uD.coneOuterGain, pD.distanceModel = uD.distanceModel, pD.maxDistance = uD.maxDistance, pD.refDistance = uD.refDistance, pD.rolloffFactor = uD.rolloffFactor, pD.pann … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/135.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/135.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L4-L17` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4) · [Before (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L4-L17)

```diff
-   7537: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => bp
-     });
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(1875),
-       Op = gp(1962),
-       Dp = gp(5043),
-       ap = gp(848),
-       Bp = gp(4986),
-       Ip = gp(6288),
-       lp = gp(1620);
- 
+   55536: DD => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L19-L44` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L6-L7) · [Before (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L19-L44)

```diff
-       let {
-         game: op
-       } = pp;
-       const gp = (0, ap.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         Zp = (0, Bp.f)(op, gp),
-         bp = (0, Dp.c)(Zp),
-         jp = void 0 !== bp.blurhash;
-       return (0, lp.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [bp.isLoading && !jp && (0, lp.jsx)(Op.d, {
-           loaderType: "Secondary"
-         }), !bp.failed && (null !== bp.src || jp) && (0, lp.jsx)("div", {
-           className: Tp()("SchematicImage", Ip.j, {
-             SchematicImageFadeIn: bp.fadeIn && !jp
-           }),
-           style: (0, Ip.f)(bp),
- ... (10 more removed lines; see GitHub link above)
+       var JD = new Error("Cannot find module '" + DD + "'");
+       throw JD.code = "MODULE_NOT_FOUND", JD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L47-L49` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L11-L14) · [Before (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L47-L49)

```diff
-   9152: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => Gp
+   55597: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => kD,
+       c: () => sD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L51-L90` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L16) · [Before (L51-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L51-L90)

```diff
-     gp(7529);
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(432),
-       Dp = gp(1362),
-       ap = gp(421),
-       Bp = gp(1355),
-       Ip = gp(1521),
-       lp = gp(2011),
-       bp = gp(6313),
-       jp = gp(1437),
-       qp = gp(7537),
-       Cp = gp(4782),
-       ip = gp(1954),
-       Up = gp(6697),
- ... (24 more removed lines; see GitHub link above)
+     const kD = "Sends one question to the AI",
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L92-L95` → after: `L18-L3022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L18-L3022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L18-L3022) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L92-L95)

```diff
-         playsPerDay: null,
-         avgPlaytimeMinutes: null,
-         retention: null
-       };
+         title: kD,
+         "data-asks-ai": !0
+       }
+   },
+   55508: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD
+     });
+     const kD = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ ... (2989 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L98-L112` → after: `L4348-L4350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4348-L4350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4348-L4350) · [Before (L98-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L98-L112)

```diff
-       let {
-         position: op
-       } = pp;
-       const gp = Fp.e[op];
-       return (0, yp.jsxs)("td", {
-         className: zp()("StudioLeaderboardPosition", {
-           StudioLeaderboardTopPosition: void 0 !== gp,
-           [`StudioLeaderboardTopPosition${op}`]: void 0 !== gp
-         }),
-         children: [void 0 !== gp && (0, yp.jsx)("img", {
-           className: "StudioLeaderboardPositionItem",
-           src: gp,
-           alt: ""
-         }), op]
-       })
+       return {
+         notAfter: DD
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L116-L132` → after: `L4367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4367) · [Before (L116-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L116-L132)

```diff
-       let {
-         discoverability: op
-       } = pp;
-       const {
-         playsPerDay: gp,
-         avgPlaytimeMinutes: Tp,
-         retention: zp
-       } = null === op ? Xp : (0, bp.g)(op);
-       return (0, yp.jsxs)(Zp.Fragment, {
-         children: [(0, yp.jsx)("td", {
-           children: null !== gp ? (0, bp.b)(gp) : "-"
-         }), (0, yp.jsx)("td", {
-           children: null !== Tp ? (0, bp.c)(Tp) : "-"
-         }), (0, yp.jsx)("td", {
-           children: null !== zp ? (0, bp.f)(zp) : "-"
-         })]
- ... (1 more removed lines; see GitHub link above)
+       return JD => uD(JD, DD)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L136-L142` → after: `L4371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4371) · [Before (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L136-L142)

```diff
-       let {
-         discoverability: op
-       } = pp;
-       return (0, yp.jsx)("td", {
-         className: "StudioLeaderboardEngagementScore",
-         children: void 0 !== (null === op || void 0 === op ? void 0 : op.engagementScore) ? (0, ap.H)(Math.round(op.engagementScore)) : "-"
-       })
+       return JD => !DD.test(JD.input.slice(0, JD.index))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L145-L159` → after: `L4374-L4376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4374-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4374-L4376) · [Before (L145-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L145-L159)

```diff
-     function Gp() {
-       var pp, op;
-       const {
-         t: gp
-       } = (0, Ip.D)(), Tp = (0, Vp.useNavigatePreserveSearch)(), {
-         userContext: zp,
-         isUserContextUpdating: Fp
-       } = (0, jp.d)(), Xp = (0, Sp.u)(), [Gp, wp] = (0, vp.i)(), Pp = (Hp = Gp.get(Lp), sp.some((pp => pp.scope === Hp)) ? Hp : Mp);
-       var Hp;
-       const Yp = function(pp) {
-           return Op.V.includes(pp) ? pp : null
-         }(Gp.get(kp)),
-         xp = (0, vp.e)(Gp.get(vp.c)),
-         [Qp, Ep] = (0, Zp.useState)(null),
-         [hp, tp] = (0, Zp.useState)(!1);
+     function uD(DD, JD) {
+       return DD.index > 0 && new RegExp(`[${JD}]`).test(DD.input[DD.index - 1])
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L161-L191` → after: `L4378-L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4378-L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4378-L4397) · [Before (L161-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L161-L191)

```diff
-       function ep(pp) {
-         wp((op => {
-           (0, vp.f)(op, Lp, pp.scope === Mp ? null : pp.scope), (0, vp.f)(op, kp, pp.category), (0, vp.h)(op, pp.page)
-         }))
-       }
-       const fp = !Fp && zp.playerHasRank("developer"),
-         Kp = fp && "allGames" === Pp,
-         Np = fp && "dormantGames" === Pp;
-       (0, Zp.useEffect)((() => {
-         if (Fp) return;
-         let pp = !1;
-         return Ep(null), tp(!1), lp.d.getPublishedGamePreviews(zp, {
-           searchQuery: null,
-           pageNumber: xp,
-           pageSize: Jp,
-           onlyFavouriteGames: !1,
- ... (15 more removed lines; see GitHub link above)
+     function pD(DD, JD, FD) {
+       return function(DD) {
+         return void 0 !== DD && "function" !== typeof DD
+       }(FD) ? function(DD, JD, FD) {
+         const kD = JD.flags.replace(/[gy]/g, ""),
+           sD = new RegExp(`[^${FD}](?:${JD.source})`, `${kD}g`),
+           UD = [],
+           xD = FD => {
+             const kD = FD.index + FD[0].length;
+             return ("" === FD[0] ? tD(DD, JD, kD) : kD) - 1
+           },
+           dD = new RegExp(`(?:${JD.source})`, `${kD}y`).exec(DD);
+         if (dD) {
+           if (UD.push(dD), !JD.global) return UD;
+           sD.lastIndex = xD(dD)
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L193-L395` → after: `L4399-L4409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4399-L4409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4399-L4409) · [Before (L193-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L193-L395)

```diff
-       }), [Fp, Kp, Np, Yp, xp, zp]);
-       const po = null !== (pp = null === Qp || void 0 === Qp ? void 0 : Qp.results) && void 0 !== pp ? pp : null,
-         oo = function(pp, op, gp) {
-           const [Tp, zp] = (0, Zp.useState)({}), Op = gp ? (null !== pp && void 0 !== pp ? pp : []).flatMap((pp => "firstPartyGame" === pp.type ? [(0, Dp.e)(pp.gameNameWithVariation, !0)] : [])).join(",") : "", ap = (0, Zp.useMemo)((() => "" === Op ? [] : Op.split(",")), [Op]);
-           return (0, Zp.useEffect)((() => {
-             if (0 === ap.length) return void zp({});
-             let pp = !1;
-             return lp.d.getGamesByAnalyticsIds(op, ap).then((op => {
-               pp || zp(op)
-             })).catch((pp => {
-               console.error("Failed to load first party discoverability for the studio leaderboard", pp)
-             })), () => {
-               pp = !0
-             }
-           }), [ap, op]), Tp
-         }(po, zp, fp),
- ... (187 more removed lines; see GitHub link above)
+         return UD
+       }(DD, JD, FD.notAfter) : function(DD, JD, FD) {
+         const kD = new RegExp(JD.source, `${JD.flags.replace(/[gy]/g,"")}g`),
+           sD = [];
+         for (let UD = kD.exec(DD); UD; UD = kD.exec(DD))
+           if (!FD || FD(UD)) {
+             if (sD.push(UD), !JD.global) break;
+             "" === UD[0] && (kD.lastIndex = tD(DD, JD, kD.lastIndex))
+           } else kD.lastIndex = tD(DD, JD, UD.index);
+         return sD
+       }(DD, JD, FD)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L406-L420` → after: `L4412-L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4412-L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4412-L4416) · [Before (L406-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L406-L420)

```diff
-     function zp(pp) {
-       let {
-         thumbnail: op,
-         name: gp
-       } = pp;
-       return (0, Tp.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, Tp.jsx)("div", {
-           className: "StudioTableThumbnail",
-           children: op
-         }), (0, Tp.jsx)("span", {
-           className: "StudioTableGameName",
-           children: gp
-         })]
-       })
+     function zD(DD, JD, FD, kD) {
+       let sD = "",
+         UD = 0;
+       for (const xD of pD(DD, JD, FD)) sD += DD.slice(UD, xD.index) + kD(xD), UD = xD.index + xD[0].length;
+       return sD + DD.slice(UD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L423-L431` → after: `L4419-L4423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4419-L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4419-L4423) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L423-L431)

```diff
-     function Op(pp) {
-       let {
-         game: op
-       } = pp;
-       return (0, Tp.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, Zp.o)(op),
-         alt: ""
-       })
+     function jD(DD, JD, FD) {
+       const kD = [];
+       let sD = 0;
+       for (const UD of pD(DD, JD, FD)) kD.push(DD.slice(sD, UD.index)), sD = UD.index + UD[0].length;
+       return [...kD, DD.slice(sD)]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L433-L441` → after: `L4425-L4428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4425-L4428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4425-L4428) · [Before (L433-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L433-L441)

```diff
-   },
-   9012: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Zp
-     });
-     const Zp = {
-       1: gp(9020),
-       2: gp(9028),
-       3: gp(9031)
+ 
+     function tD(DD, JD, FD) {
+       var kD;
+       return FD + (JD.unicode && (null !== (kD = DD.codePointAt(FD)) && void 0 !== kD ? kD : 0) > 65535 ? 2 : 1)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L444-L452` → after: `L4431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4431) · [Before (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L444-L452)

```diff
-   7539: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Dp
-     });
-     var Zp = gp(64),
-       Tp = gp(1396),
-       zp = gp.n(Tp),
-       Op = gp(1620);
- 
+   55576: DD => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L454-L474` → after: `L4433-L4434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4433-L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4433-L4434) · [Before (L454-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L454-L474)

```diff
-       let {
-         columns: op,
-         rows: gp,
-         getRowKey: Tp,
-         renderRow: Dp,
-         className: ap
-       } = pp;
-       return (0, Op.jsxs)("table", {
-         className: zp()("Table", ap),
-         children: [(0, Op.jsx)("thead", {
-           children: (0, Op.jsx)("tr", {
-             children: op.map((pp => (0, Op.jsx)("th", {
-               children: pp.header
-             }, pp.key)))
-           })
-         }), (0, Op.jsx)("tbody", {
- ... (5 more removed lines; see GitHub link above)
+       var JD = new Error("Cannot find module '" + DD + "'");
+       throw JD.code = "MODULE_NOT_FOUND", JD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/135.js` (Changed code · before: `L477-L486` → after: `L4438-L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992eR4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c66dd453d6a95c33d79cbc9ac45ea3a48728fef22ebb1b1ee18a0e2b94c8992e) · [After (L4438-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/135.js#L4438-L4445) · [Before (L477-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/135.js#L477-L486)

```diff
-   7529: () => {},
-   9020: pp => {
-     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGVJREFUGJVjYKAZ4LF0YGBgYPiPhrErsn9/8v/Tv5//P/37+b/9+5NYFaMowqaYCaby2Z4fDAwMDAwO684xOKw7hyLGwMDAwIhmKlxSyoWD4aCgOVwNskK4YgYGBhRFuAB2HxMLAPX+QYFf3uJZAAAAAElFTkSuQmCC"
-   },
-   9028: pp => {
-     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAKhJREFUOI1jYBhxgJGQAntrHgYGBgaGg0e//EcWDw0NZWRgYGBYvXo1inom6rkNAjBciMtFv18bQhhCEBexMqtgdSlNXYjXRbgAzKUws6juQhZ0AUIu+7HWA6+BtA9DuAthLtr/GatG3rA7WM2iXRiG+AkwMjAwMLCKnsfqUnQX2Whx … [truncated]
-   },
-   9031: pp => {
-     pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABQAAAAUCAYAAACNiR0NAAAAAXNSR0IArs4c6QAAAK9JREFUOI3l0zEKwjAYhuE3QY+hWEWQ4lwovYE4WY+pDg7iBURwlrYgWtGD1EGCtk3aJZn6jV9+fh5CAp2LaBuY+zMArklW/PfreCUANttdaV7as31TE5pEyf0BwNQbAdCXUit1KmwUmaKkapd1Ya9atMn2h2PjQvdClVv+BCBNM+15 … [truncated]
-   }
+   55532: () => {},
+   55565: () => {},
+   55556: () => {},
+   55583: () => {},
+   55563: () => {},
+   55560: () => {},
+   55548: () => {},
+   55569: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/136.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/136.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00)

#### 1. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L4-L5` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L18) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L4-L5)

```diff
-   7603: (pp, op, gp) => {
-     var Zp = gp(7610);
+   9436: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => tD,
+       e: () => eD,
+       i: () => jD,
+       j: () => yD
+     });
+     var kD = FD(66),
+       sD = FD(7637),
+       UD = FD(1927),
+       xD = FD(7630),
+       dD = FD(9440),
+       uD = FD(1385);
+     const pD = "shaderPackListingView",
+       zD = "shaderPackListingFilterOpen";
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L7` → after: `L20-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L20-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L20-L24) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L7)

```diff
-     function Tp() {}
+     function jD() {
+       var DD;
+       const [JD, FD] = (0, dD.c)(pD, sD.M[0]);
+       return [null !== (DD = sD.M.find((DD => DD === JD))) && void 0 !== DD ? DD : sD.M[0], FD]
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L9-L16` → after: `L26-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L26-L30) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L9-L16)

```diff
-     function zp() {}
-     zp.resetWarningCache = Tp, pp.exports = function() {
-       function pp(pp, op, gp, Tp, zp, Op) {
-         if (Op !== Zp) {
-           var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Dp.name = "Invariant Violation", Dp
-         }
-       }
+     function tD() {
+       (0, kD.useEffect)((() => () => {
+         window.location.pathname.startsWith(xD.$) || (0, xD.q)()
+       }), [])
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L18-L45` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L32-L33) · [Before (L18-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L18-L45)

```diff
-       function op() {
-         return pp
-       }
-       pp.isRequired = pp;
-       var gp = {
-         array: pp,
-         bigint: pp,
-         bool: pp,
-         func: pp,
-         number: pp,
-         object: pp,
-         string: pp,
-         symbol: pp,
-         any: pp,
-         arrayOf: op,
-         element: pp,
- ... (12 more removed lines; see GitHub link above)
+     function eD() {
+       return (0, dD.c)(zD, !1)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L87-L93` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L36) · [Before (L87-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L87-L93)

```diff
-     function Mp(pp) {
-       var op, gp, Dp, Mp;
-       let {
-         gameNameWithVariation: np,
-         close: Xp,
-         initialDefaultGamemode: mp
-       } = pp;
+     function yD() {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L95-L153` → after: `L38-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L38-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L38-L40) · [Before (L95-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L95-L153)

```diff
-         t: Wp
-       } = (0, Cp.D)(), cp = (0, Up.useNavigatePreserveSearch)(), [Gp, wp] = (0, zp.useState)("Enter"), [Pp, Hp] = (0, zp.useState)(""), Yp = zp.useRef(null), xp = null === (op = Sp.e[np]) || void 0 === op ? void 0 : op.showWorldsInsteadOfCustomLobbies, Qp = xp ? 1 : null === (gp  … [truncated]
-       mp || (mp = "classic_creative" === np || "classic_creativeFlat" === np ? "creative" : "classic" === np ? "peaceful" : "survival");
-       const tp = {
-         baseOptions: {
-           gameNameWithVariation: xp ? "classic" : np,
-           name: "",
-           visibility: "unlisted"
-         },
-         listedOptions: {
-           description: "",
-           color: "",
-           emojis: ""
-         },
-         mapOptions: {
-           mapType: "classic_creativeFlat" === np ? "flat" : "default",
- ... (43 more removed lines; see GitHub link above)
+         userContext: DD,
+         isUserContextUpdating: JD
+       } = (0, uD.b)(), [FD, sD] = (0, kD.useState)(null), xD = (0, kD.useRef)(new Set);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L156-L162` → after: `L43-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L43-L46) · [Before (L156-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L156-L162)

```diff
-         fp({
-           ...ep,
-           worldOptions: {
-             ...ep.worldOptions,
-             [pp]: op
-           }
-         })
+         sD((FD => {
+           const kD = new Set(FD);
+           return JD ? kD.add(DD) : kD.delete(DD), kD
+         }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L164-L181` → after: `L48-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L48-L52) · [Before (L164-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L164-L181)

```diff
- 
-       function Zo(pp) {
-         fp({
-           ...ep,
-           mapOptions: {
-             ...ep.mapOptions,
-             ...pp
-           }
-         })
-       }(0, zp.useEffect)((() => {
-         bp.e.getNewStarterName().then((pp => {
-           fp((op => "" !== op.baseOptions.name ? op : {
-             ...op,
-             baseOptions: {
-               ...op.baseOptions,
-               name: pp
- ... (2 more removed lines; see GitHub link above)
+       return (0, kD.useEffect)((() => {
+         if (JD) return;
+         let FD = !1;
+         return UD.b.getFavouriteShaderPacks(DD).then((DD => {
+           FD || sD(new Set(DD))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L183-L538` → after: `L54-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L54-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L54-L70) · [Before (L183-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L183-L538)

```diff
-           console.error("Error getting new starter name:", pp)
-         }))
-       }), []), (0, zp.useEffect)((() => {
-         "customSchematic" === ep.mapOptions.mapType && null === Kp && (0, Ip.postJsonWithMetricsCookiesAndJsonResponse)(`${lp.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
-           retries: 0,
-           minTimeout: 3e3
-         }).then((pp => {
-           Np(pp)
-         }))
-       }), [ep.mapOptions.mapType, Kp]);
-       const To = {
-           tpRequests: {
-             isEnabled: () => !ep.worldOptions.disableTpRequests,
-             dF: pp => {
-               go("disableTpRequests", !pp)
-             }
- ... (340 more removed lines; see GitHub link above)
+           console.error("Failed to get favourite shader packs", DD), FD || sD(new Set)
+         })), () => {
+           FD = !0
+         }
+       }), [DD, JD]), {
+         isFavourite: DD => null === FD ? null : FD.has(DD),
+         toggle: function(JD) {
+           if (null === FD || xD.current.has(JD)) return;
+           xD.current.add(JD);
+           const kD = !FD.has(JD);
+           dD(JD, kD), (kD ? UD.b.favouriteShaderPack(DD, JD) : UD.b.unfavouriteShaderPack(DD, JD)).catch((DD => {
+             console.error("Failed to change a favourite shader pack", DD), dD(JD, !kD)
+           })).finally((() => {
+             xD.current.delete(JD)
+           }))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L541` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L73) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L541)

```diff
-   37613: (pp, op, gp) => {
+   7630: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L543` → after: `L75-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L75-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L75-L100) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L543)

```diff
-       c: () => ap
+       $: () => xD,
+       C: () => RD,
+       E: () => hD,
+       F: () => BD,
+       H: () => VD,
+       J: () => jD,
+       N: () => TD,
+       R: () => rD,
+       T: () => aD,
+       X: () => MD,
+       db: () => ND,
+       e: () => uD,
+       eb: () => pD,
+       hb: () => dD,
+       i: () => LD,
+       kb: () => ED,
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L545-L549` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L102-L107) · [Before (L545-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L545-L549)

```diff
-     var Zp = gp(1396),
-       Tp = gp.n(Zp),
-       zp = gp(64),
-       Op = gp(6706),
-       Dp = gp(1620);
+     var kD = FD(7637),
+       sD = FD(708),
+       UD = FD(6774);
+     const xD = "/shader-packs",
+       dD = `${xD}/publish`,
+       uD = "/docs/shaders";
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L552-L566` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L110) · [Before (L552-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L552-L566)

```diff
-       let {
-         locked: op,
-         children: gp
-       } = pp;
-       const Zp = (0, zp.useRef)(null),
-         ap = (0, Op.e)(Zp, "y");
-       return (0, Dp.jsx)("div", {
-         ref: Zp,
-         className: Tp()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: ap.before,
-           CreateCustomLobbyBodyMoreBelow: ap.after
-         }),
-         "data-pad-ignore": op || void 0,
-         children: gp
-       })
+       return `${xD}/${encodeURIComponent(DD)}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L568-L582` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L112) · [Before (L568-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L568-L582)

```diff
-   },
-   37602: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => bp,
-       d: () => qp
-     });
-     var Zp = gp(64),
-       Tp = gp(1840),
-       zp = gp(1521),
-       Op = gp(1962),
-       Dp = gp(6261),
-       ap = gp(7556),
-       Bp = gp(1607),
-       Ip = gp(1655),
-       lp = gp(1620);
+     let zD = null;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L585-L618` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L115) · [Before (L585-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L585-L618)

```diff
-       let {
-         loading: op,
-         schematics: gp,
-         onSchematicPicked: Zp,
-         selectedSchematicIdList: Tp = [],
-         disableAutoExport: ap
-       } = pp;
-       const {
-         t: Bp
-       } = (0, zp.D)();
-       return (0, lp.jsxs)("div", {
-         className: "SchematicList",
-         children: [op && (0, lp.jsx)(Op.d, {}), !op && 0 === gp.length && (0, lp.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Bp("worldBuilder:noSavedSchematic")
-         }), !op && gp.map((pp => (0, lp.jsx)(Dp.e, {
- ... (18 more removed lines; see GitHub link above)
+       zD = DD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/136.js` (Changed code · before: `L621-L665` → after: `L118-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a7ffd272d782f5f4c47dd6f75e57d63849243a5e020dea3d9302e65e4417de00) · [After (L118-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/136.js#L118-L119) · [Before (L621-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/136.js#L621-L665)

```diff
-     function jp(pp) {
-       let {
-         ownedSchematics: op,
-         currentWorldSchematicId: gp,
-         onClose: Tp
-       } = pp;
-       const {
-         t: Op
-       } = (0, zp.D)(), [Dp, jp] = (0, Zp.useState)(null);
-       return (0, lp.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Dp && (0, lp.jsxs)(lp.Fragment, {
-           children: [(0, lp.jsx)(Ip.b, {
-             role: "heading",
-             "aria-level": 1,
-             children: Op("worldBuilder:schematicList")
- ... (29 more removed lines; see GitHub link above)
+     function tD() {
+       return zD
```
