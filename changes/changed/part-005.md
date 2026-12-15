# Changed — Bundle Modifications Report (Part 005 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `5 / 80` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 004](part-004.md) · [Part 006 →](part-006.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L55-L71` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L111-L114) · [Before (L55-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L55-L71)

```diff
-     function Dp(pp, op) {
-       var gp, Zp, Tp, zp, Op = {
-         label: 0,
-         sent: function() {
-           if (1 & Tp[0]) throw Tp[1];
-           return Tp[1]
-         },
-         trys: [],
-         ops: []
-       };
-       return zp = {
-         next: Dp(0),
-         throw: Dp(1),
-         return: Dp(2)
-       }, "function" === typeof Symbol && (zp[Symbol.iterator] = function() {
-         return this
- ... (1 more removed lines; see GitHub link above)
+     function mD(DD) {
+       TD = DD;
+       for (const JD of iD) JD()
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L73-L124` → after: `L116-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L116-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L116-L125) · [Before (L73-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L73-L124)

```diff
-       function Dp(Dp) {
-         return function(ap) {
-           return function(Dp) {
-             if (gp) throw new TypeError("Generator is already executing.");
-             for (; zp && (zp = 0, Dp[0] && (Op = 0)), Op;) try {
-               if (gp = 1, Zp && (Tp = 2 & Dp[0] ? Zp.return : Dp[0] ? Zp.throw || ((Tp = Zp.return) && Tp.call(Zp), 0) : Zp.next) && !(Tp = Tp.call(Zp, Dp[1])).done) return Tp;
-               switch (Zp = 0, Tp && (Dp = [2 & Dp[0], Tp.value]), Dp[0]) {
-                 case 0:
-                 case 1:
-                   Tp = Dp;
-                   break;
-                 case 4:
-                   return Op.label++, {
-                     value: Dp[1],
-                     done: !1
-                   };
- ... (36 more removed lines; see GitHub link above)
+     function KD() {
+       const DD = ND(),
+         JD = function() {
+           const [DD, JD] = (0, kD.useState)(TD);
+           return (0, kD.useEffect)((() => {
+             const DD = () => {
+               JD(TD)
+             };
+             return iD.add(DD), DD(), () => {
+               iD.delete(DD)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L126-L128` → after: `L127-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L127-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L127-L134) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L126-L128)

```diff
-           }([Dp, ap])
-         }
-       }
+           }), []), DD
+         }(),
+         FD = (0, GD.i)(),
+         sD = (0, tD.b)(),
+         {
+           isUiHidden: UD
+         } = (0, zD.p)(["isUiHidden"]);
+       return null === DD || JD === DD.key || FD || sD || UD ? null : DD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L132-L151` → after: `L137-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L137-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L137-L142) · [Before (L132-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L132-L151)

```diff
-     function ap(pp, op) {
-       var gp = "function" === typeof Symbol && pp[Symbol.iterator];
-       if (!gp) return pp;
-       var Zp, Tp, zp = gp.call(pp),
-         Op = [];
-       try {
-         for (;
-           (void 0 === op || op-- > 0) && !(Zp = zp.next()).done;) Op.push(Zp.value)
-       } catch (Dp) {
-         Tp = {
-           error: Dp
-         }
-       } finally {
-         try {
-           Zp && !Zp.done && (gp = zp.return) && gp.call(zp)
-         } finally {
- ... (4 more removed lines; see GitHub link above)
+     function ED() {
+       const {
+         isTouchScreen: DD,
+         menuStack: JD
+       } = (0, zD.p)(["isTouchScreen", "menuStack"]);
+       return !DD && (0, jD.j)(JD) && !(0, jD.l)(JD, sD.n.SHOP) && !(0, jD.l)(JD, sD.n.WORLD_CODE)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L154-L157` → after: `L162-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L162-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L162-L176) · [Before (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L154-L157)

```diff
-     function Bp(pp, op, gp) {
-       if (gp || 2 === arguments.length)
-         for (var Zp, Tp = 0, zp = op.length; Tp < zp; Tp++) !Zp && Tp in op || (Zp || (Zp = Array.prototype.slice.call(op, 0, Tp)), Zp[Tp] = op[Tp]);
-       return pp.concat(Zp || Array.prototype.slice.call(op))
+     function MD() {
+       const DD = KD(),
+         JD = ED(),
+         {
+           crosshairGameView: FD
+         } = (0, zD.p)(["crosshairGameView"]);
+       return null === DD || !JD || FD ? null : (0, bD.jsx)("div", {
+         className: "MatchReplayMenuRow",
+         children: (0, bD.jsx)(aD, {
+           offer: DD,
+           close: () => {
+             mD(DD.key)
+           }
+         })
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L244-L268` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L179-L181) · [Before (L244-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L244-L268)

```diff
-     function lp(pp, op) {
-       var gp = function(pp) {
-         var op = pp.name;
-         if (op && -1 !== op.lastIndexOf(".") && !pp.type) {
-           var gp = op.split(".").pop().toLowerCase(),
-             Zp = Ip.get(gp);
-           Zp && Object.defineProperty(pp, "type", {
-             value: Zp,
-             writable: !1,
-             configurable: !1,
-             enumerable: !0
-           })
-         }
-         return pp
-       }(pp);
-       if ("string" !== typeof gp.path) {
- ... (9 more removed lines; see GitHub link above)
+     function ND() {
+       const DD = (0, UD.n)("matchReplay");
+       return null !== DD && (0, eD.e)(DD.key) ? null : DD
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L273` → after: `L185-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L185-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L185-L231) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L273)

```diff
-       return "object" === typeof pp && null !== pp
+       let {
+         offer: JD,
+         close: FD,
+         escHint: kD = !1
+       } = DD;
+       const {
+         t: sD
+       } = (0, pD.I)(), UD = (0, BD.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+         isTouchScreen: jD
+       } = (0, zD.p)(["isTouchScreen"]);
+       return (0, bD.jsxs)(xD.e, {
+         level: 2,
+         surface: "hud",
+         className: "MatchReplayCard",
+         children: [null !== JD.play && (0, bD.jsxs)("div", {
+           className: "MatchReplayCardText",
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L276-L279` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L248-L250) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L276-L279)

```diff
-     function qp(pp) {
-       return rp(pp.target.files).map((function(pp) {
-         return lp(pp)
-       }))
+     function uD() {
+       const [DD, JD] = (0, kD.useState)(xD);
+       return (0, kD.useEffect)((() => (JD(xD), dD.add(JD))), []), DD
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L283-L293` → after: `L255-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L255-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L255-L264) · [Before (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L283-L293)

```diff
-       return Op(this, void 0, void 0, (function() {
-         return Dp(this, (function(op) {
-           switch (op.label) {
-             case 0:
-               return [4, Promise.all(pp.map((function(pp) {
-                 return pp.getFile()
-               })))];
-             case 1:
-               return [2, op.sent().map((function(pp) {
-                 return lp(pp)
-               }))]
+       return function(DD) {
+         const [JD, FD] = (0, kD.useState)((() => performance.now() >= DD));
+         return (0, kD.useEffect)((() => {
+           const JD = DD - performance.now();
+           if (JD <= 0) return void FD(!0);
+           const kD = window.setTimeout((() => {
+             FD(!0)
+           }), JD);
+           return () => {
+             window.clearTimeout(kD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L295-L296` → after: `L266-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L266-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L266-L267) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L295-L296)

```diff
-         }))
-       }))
+         }), [DD]), JD
+       }(DD + pD)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L299-L316` → after: `L272-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L272-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L272-L277) · [Before (L299-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L299-L316)

```diff
-     function ip(pp, op) {
-       return Op(this, void 0, void 0, (function() {
-         var gp;
-         return Dp(this, (function(Zp) {
-           switch (Zp.label) {
-             case 0:
-               return pp.items ? (gp = rp(pp.items).filter((function(pp) {
-                 return "file" === pp.kind
-               })), "drop" !== op ? [2, gp] : [4, Promise.all(gp.map(dp))]) : [3, 2];
-             case 1:
-               return [2, Up(Vp(Zp.sent()))];
-             case 2:
-               return [2, Up(rp(pp.files).map((function(pp) {
-                 return lp(pp)
-               })))]
-           }
- ... (2 more removed lines; see GitHub link above)
+     function eD(DD) {
+       (0, kD.useEffect)((() => {
+         if (DD) return rD(jD + 1, tD), () => {
+           rD(jD - 1, tD)
+         }
+       }), [DD])
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L320-L322` → after: `L281-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L281-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L281-L289) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L320-L322)

```diff
-       return pp.filter((function(pp) {
-         return -1 === bp.indexOf(pp.name)
-       }))
+       (0, kD.useEffect)((() => {
+         if (DD) return UD.e.set({
+           isChatFoldedByPostMatch: !0
+         }), () => {
+           UD.e.set({
+             isChatFoldedByPostMatch: !1
+           })
+         }
+       }), [DD])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L326-L331` → after: `L293-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L293-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L293-L297) · [Before (L326-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L326-L331)

```diff
-       if (null === pp) return [];
-       for (var op = [], gp = 0; gp < pp.length; gp++) {
-         var Zp = pp[gp];
-         op.push(Zp)
-       }
-       return op
+       (0, kD.useEffect)((() => {
+         if (DD) return rD(jD, tD + 1), () => {
+           rD(jD, tD - 1)
+         }
+       }), [DD])
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L334-L337` → after: `L300-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L300-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L300-L307) · [Before (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L334-L337)

```diff
-     function dp(pp) {
-       if ("function" !== typeof pp.webkitGetAsEntry) return vp(pp);
-       var op = pp.webkitGetAsEntry();
-       return op && op.isDirectory ? Rp(op) : vp(pp)
+     function rD(DD, JD) {
+       jD = DD, tD = JD, UD.e.set({
+         isUiHiddenByPostMatch: DD > 0
+       });
+       const FD = DD + JD > 0;
+       FD !== xD && (xD = FD, dD.forEach((DD => {
+         DD(FD)
+       })))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L340-L343` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L316-L317) · [Before (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L340-L343)

```diff
-     function Vp(pp) {
-       return pp.reduce((function(pp, op) {
-         return Bp(Bp([], ap(pp), !1), ap(Array.isArray(op) ? Vp(op) : [op]), !1)
-       }), [])
+     function sD() {
+       return (0, kD.f)("Leave current game and play recording?")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L346-L350` → after: `L330-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L330-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L330-L336) · [Before (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L346-L350)

```diff
-     function vp(pp) {
-       var op = pp.getAsFile();
-       if (!op) return Promise.reject("".concat(pp, " is not a File"));
-       var gp = lp(op);
-       return Promise.resolve(gp)
+     function xD(DD, JD, FD) {
+       var UD;
+       console.error(JD), kD.NotificationProvider.showAlertPopup({
+         title: DD,
+         subtitle: null !== (UD = (0, sD.m)(JD)) && void 0 !== UD ? UD : FD,
+         confirmText: "OK"
+       })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L354-L356` → after: `L340-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L340-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L340-L552) · [Before (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L354-L356)

```diff
-       return Op(this, void 0, void 0, (function() {
-         return Dp(this, (function(op) {
-           return [2, pp.isDirectory ? Rp(pp) : Fp(pp)]
+       xD(UD, DD, sD.e.cantOpen.text)
+     }
+   },
+   39029: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => tD,
+       e: () => jD,
+       i: () => eD
+     });
+     var kD = FD(66),
+       sD = FD(2711),
+       UD = FD(39038),
+       xD = FD(424);
+     const dD = "Someone";
+     class uD {
+       constructor(DD, JD) {
+ ... (197 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L359` → after: `L571-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L571-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L571-L577) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L359)

```diff
-     }
+     }), (() => {
+       var DD, JD;
+       return null !== (DD = null === (JD = sD.gameBridge.latest("replay")) || void 0 === JD ? void 0 : JD.id) && void 0 !== DD ? DD : null
+     }), (() => {
+       var DD, JD;
+       return null !== (DD = null === (JD = sD.gameBridge.latest("replayEdits")) || void 0 === JD ? void 0 : JD.playbackMark) && void 0 !== DD ? DD : null
+     }));
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L361-L394` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L579-L580) · [Before (L361-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L361-L394)

```diff
-     function Rp(pp) {
-       var op = pp.createReader();
-       return new Promise((function(pp, gp) {
-         var Zp = [];
-         ! function Tp() {
-           var zp = this;
-           op.readEntries((function(op) {
-             return Op(zp, void 0, void 0, (function() {
-               var zp, Op, ap;
-               return Dp(this, (function(Dp) {
-                 switch (Dp.label) {
-                   case 0:
-                     if (op.length) return [3, 5];
-                     Dp.label = 1;
-                   case 1:
-                     return Dp.trys.push([1, 3, , 4]), [4, Promise.all(Zp)];
- ... (18 more removed lines; see GitHub link above)
+     function jD(DD, JD) {
+       return zD.open(DD, (() => (0, UD.c)().open(DD, JD)))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L397-L409` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L583-L584) · [Before (L397-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L397-L409)

```diff
-     function Fp(pp) {
-       return Op(this, void 0, void 0, (function() {
-         return Dp(this, (function(op) {
-           return [2, new Promise((function(op, gp) {
-             pp.file((function(gp) {
-               var Zp = lp(gp, pp.fullPath);
-               op(Zp)
-             }), (function(pp) {
-               gp(pp)
-             }))
-           }))]
-         }))
-       }))
+     function tD(DD, JD, FD) {
+       zD.noteCrop(DD, JD, FD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L414-L420` → after: `L588-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L588-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L588-L614) · [Before (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L414-L420)

```diff
-       return function(pp) {
-         if (Array.isArray(pp)) return np(pp)
-       }(pp) || function(pp) {
-         if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
-       }(pp) || Mp(pp) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+       const [, JD] = (0, kD.useReducer)((DD => DD + 1), 0);
+       (0, kD.useEffect)((() => (JD(), zD.subscribe(JD))), []), (0, kD.useEffect)((() => {
+         zD.noteReplayId(DD)
+       }), [DD]);
+       const FD = zD.momentsFor(DD),
+         sD = zD.openedMarkFor(DD),
+         UD = zD.scopeFor(DD),
+         xD = null === FD || null === FD.me ? "all" : null !== UD && void 0 !== UD ? UD : FD.ownRecording ? "me" : "all",
+         pD = (0, kD.useMemo)((() => null === FD ? [] : function(DD, JD) {
+           const FD = new uD(DD, null === DD.me ? "all" : JD);
+           return DD.moments.filter((DD => FD.shows(DD))).map((DD => FD.marker(DD)))
+         }(FD, xD)), [FD, xD]),
+         jD = (0, kD.useCallback)((JD => {
+           null !== DD && zD.chooseScope(DD, JD)
+         }), [DD]);
+       return (0, kD.useMemo)((() => {
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L423-L431` → after: `L624-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L624-L627) · [Before (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L423-L431)

```diff
-     function sp(pp, op) {
-       var gp = Object.keys(pp);
-       if (Object.getOwnPropertySymbols) {
-         var Zp = Object.getOwnPropertySymbols(pp);
-         op && (Zp = Zp.filter((function(op) {
-           return Object.getOwnPropertyDescriptor(pp, op).enumerable
-         }))), gp.push.apply(gp, Zp)
-       }
-       return gp
+     function UD() {
+       const DD = (0, sD.n)(),
+         JD = (0, kD.h)("replay", (DD => null !== DD));
+       return DD || JD
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L435-L443` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L649) · [Before (L435-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L435-L443)

```diff
-       for (var op = 1; op < arguments.length; op++) {
-         var gp = null != arguments[op] ? arguments[op] : {};
-         op % 2 ? sp(Object(gp), !0).forEach((function(op) {
-           Lp(pp, op, gp[op])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : sp(Object(gp)).forEach((function(op) {
-           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
-         }))
-       }
-       return pp
+       return eD.has(DD)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L445-L452` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L651-L652) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L445-L452)

```diff
- 
-     function Lp(pp, op, gp) {
-       return op in pp ? Object.defineProperty(pp, op, {
-         value: gp,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : pp[op] = gp, pp
+     async function hD(DD) {
+       await LD(await (0, UD.e)(DD))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L454-L463` → after: `L654-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L654-L656) · [Before (L454-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L454-L463)

```diff
- 
-     function kp(pp, op) {
-       return function(pp) {
-         if (Array.isArray(pp)) return pp
-       }(pp) || function(pp, op) {
-         var gp = null == pp ? null : "undefined" !== typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
-         if (null == gp) return;
-         var Zp, Tp, zp = [],
-           Op = !0,
-           Dp = !1;
+     async function rD(DD, JD) {
+       if (!tD && GD(DD)) {
+         tD = !0;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L465-L468` → after: `L658-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L658-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L658-L672) · [Before (L465-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L465-L468)

```diff
-           for (gp = gp.call(pp); !(Op = (Zp = gp.next()).done) && (zp.push(Zp.value), !op || zp.length !== op); Op = !0);
-         } catch (ap) {
-           Dp = !0, Tp = ap
-         } finally {
+           if (!await (0, pD.d)() || !GD(DD)) return;
+           const kD = await (0, UD.e)(DD).catch((JD => {
+             var FD;
+             JD instanceof Error && JD.message === xD.e.matchNotKept.text && (eD.add(DD), (null === (FD = sD.e.values.matchReplay) || void 0 === FD ? void 0 : FD.key) === DD && sD.e.apply({
+               matchReplay: null
+             }));
+             throw JD
+           }));
+           if (!GD(DD)) return;
+           (0, jD.i)();
+           const {
+             pathname: dD,
+             search: uD
+           } = window.location;
+           dD.startsWith("/play/") && (0, zD.g)(dD + uD);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L470-L472` → after: `L674-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L674-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L674-L682) · [Before (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L470-L472)

```diff
-             Op || null == gp.return || gp.return()
-           } finally {
-             if (Dp) throw Tp
+             await LD({
+               bytes: kD.bytes,
+               source: {
+                 ...kD.source,
+                 followEntityId: JD
+               }
+             })
+           } catch (FD) {
+             throw BD() && (0, zD.g)("/"), FD
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L489-L492` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L690-L692) · [Before (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L489-L492)

```diff
-     function np(pp, op) {
-       (null == op || op > pp.length) && (op = pp.length);
-       for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
-       return Zp
+     function GD(DD) {
+       var JD;
+       return (null === (JD = sD.e.values.matchReplay) || void 0 === JD ? void 0 : JD.key) === DD && BD() && !(0, dD.f)()
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L523-L525` → after: `L695-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L695-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L695-L700) · [Before (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L523-L525)

```diff
-     function Yp(pp, op) {
-       var gp = "application/x-moz-file" === pp.type || (0, Ap.b)(pp, op);
-       return [gp, gp ? null : Gp(op)]
+     function BD() {
+       const {
+         websocketUrl: DD,
+         replay: JD
+       } = kD.gameBridge.latest("connectedGame");
+       return null !== DD && !JD
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L527-L536` → after: `L702-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L702-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L702-L703) · [Before (L527-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L527-L536)

```diff
- 
-     function xp(pp, op, gp) {
-       if (Qp(pp.size))
-         if (Qp(op) && Qp(gp)) {
-           if (pp.size > gp) return [!1, wp(gp)];
-           if (pp.size < op) return [!1, Pp(op)]
-         } else {
-           if (Qp(op) && pp.size < op) return [!1, Pp(op)];
-           if (Qp(gp) && pp.size > gp) return [!1, wp(gp)]
-         } return [!0, null]
+     async function LD(DD) {
+       (0, dD.j)(!0), await (0, uD.e)(DD.bytes, DD.source), kD.gameBridge.send("setReplayPlaying", !0)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L540` → after: `L721-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L721-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L721-L746) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L540)

```diff
-       return void 0 !== pp && null !== pp
+       let {
+         game: JD
+       } = DD;
+       const FD = (0, uD.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         kD = (0, pD.f)(JD, FD),
+         tD = (0, dD.e)(kD),
+         eD = void 0 !== tD.blurhash;
+       return (0, jD.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [tD.isLoading && !eD && (0, jD.jsx)(xD.c, {
+           loaderType: "Secondary"
+         }), !tD.failed && (null !== tD.src || eD) && (0, jD.jsx)("div", {
+           className: sD()("SchematicImage", zD.i, {
+             SchematicImageFadeIn: tD.fadeIn && !eD
+           }),
+           style: (0, zD.h)(tD),
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L544` → after: `L757-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L757-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L757-L765) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L544)

```diff
-       return "function" === typeof pp.isPropagationStopped ? pp.isPropagationStopped() : "undefined" !== typeof pp.cancelBubble && pp.cancelBubble
+       let {
+         children: JD,
+         showing: FD,
+         globallyUniqueKey: UD,
+         alwaysMountChildren: xD = !1,
+         doGameplayStartStopOnShow: dD = !0,
+         keepsMovement: uD = !1
+       } = DD;
+       return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L548-L550` → after: `L795-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L795-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L795-L813) · [Before (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L548-L550)

```diff
-       return pp.dataTransfer ? Array.prototype.some.call(pp.dataTransfer.types, (function(pp) {
-         return "Files" === pp || "application/x-moz-file" === pp
-       })) : !!pp.target && !!pp.target.files
+       const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
+       return (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const JD = document.querySelector(`.${pD}`),
+           FD = document.querySelector(`.${zD}`),
+           kD = () => {
+             const kD = DD.getBoundingClientRect(),
+               sD = JD ? JD.getBoundingClientRect().right : 0,
+               xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
+               dD = kD.left < sD + uD,
+               pD = kD.right > xD - uD;
+             UD(dD || pD)
+           };
+         kD();
+         const sD = new ResizeObserver(kD);
+         return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L553-L554` → after: `L822-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L822-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L822-L825) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L553-L554)

```diff
-     function tp(pp) {
-       pp.preventDefault()
+     function LD(DD, JD, FD) {
+       for (const kD of FD) JD.includes(kD) || DD.observe(kD);
+       for (const kD of JD) FD.includes(kD) || DD.unobserve(kD);
+       return FD
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L557-L564` → after: `L828-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L828-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L828-L829) · [Before (L557-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L557-L564)

```diff
-     function ep() {
-       for (var pp = arguments.length, op = new Array(pp), gp = 0; gp < pp; gp++) op[gp] = arguments[gp];
-       return function(pp) {
-         for (var gp = arguments.length, Zp = new Array(gp > 1 ? gp - 1 : 0), Tp = 1; Tp < gp; Tp++) Zp[Tp - 1] = arguments[Tp];
-         return op.some((function(op) {
-           return !Ep(pp) && op && op.apply(void 0, [pp].concat(Zp)), Ep(pp)
-         }))
-       }
+     function SD(DD, JD) {
+       return nD(DD).some((DD => qD(DD, JD)))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L567-L568` → after: `L832-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L832-L836) · [Before (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L567-L568)

```diff
-     function fp(pp) {
-       return "audio/*" === pp || "video/*" === pp || "image/*" === pp || "text/*" === pp || /\w+\/[-+.\w]+/g.test(pp)
+     function fD(DD, JD) {
+       return nD(DD).some((DD => {
+         var FD;
+         return DD.getBoundingClientRect().bottom > JD.top && 0 !== (null === (FD = DD.closest(`.${dD.i}-exit`)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().height) && qD(DD, JD)
+       }))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L572` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L840) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L572)

```diff
-       return /^.*\.[\w]+$/.test(pp)
+       return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L579-L586` → after: `L843-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L843-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L843-L846) · [Before (L579-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L579-L586)

```diff
-     function Zo(pp) {
-       return function(pp) {
-         if (Array.isArray(pp)) return Oo(pp)
-       }(pp) || function(pp) {
-         if ("undefined" !== typeof Symbol && null != pp[Symbol.iterator] || null != pp["@@iterator"]) return Array.from(pp)
-       }(pp) || zo(pp) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
+     function qD(DD, JD) {
+       const FD = DD.getBoundingClientRect(),
+         kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
+       return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L589-L607` → after: `L854-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L854-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L854-L873) · [Before (L589-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L589-L607)

```diff
-     function To(pp, op) {
-       return function(pp) {
-         if (Array.isArray(pp)) return pp
-       }(pp) || function(pp, op) {
-         var gp = null == pp ? null : "undefined" !== typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
-         if (null == gp) return;
-         var Zp, Tp, zp = [],
-           Op = !0,
-           Dp = !1;
-         try {
-           for (gp = gp.call(pp); !(Op = (Zp = gp.next()).done) && (zp.push(Zp.value), !op || zp.length !== op); Op = !0);
-         } catch (ap) {
-           Dp = !0, Tp = ap
-         } finally {
-           try {
-             Op || null == gp.return || gp.return()
- ... (3 more removed lines; see GitHub link above)
+     function cD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
+         FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
+       return (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const kD = new ResizeObserver((() => {
+           nD()
+         }));
+         kD.observe(DD), JD && JD !== DD && kD.observe(JD);
+         let dD = [],
+           tD = null;
+ 
+         function GD(DD, JD, FD) {
+           pD((kD => kD.top === DD && kD.bottom === JD && kD.belowToasts === FD ? kD : {
+ ... (4 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L615-L620` → after: `L876-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L876-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L876-L917) · [Before (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L615-L620)

```diff
-     function zo(pp, op) {
-       if (pp) {
-         if ("string" === typeof pp) return Oo(pp, op);
-         var gp = Object.prototype.toString.call(pp).slice(8, -1);
-         return "Object" === gp && pp.constructor && (gp = pp.constructor.name), "Map" === gp || "Set" === gp ? Array.from(pp) : "Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp) ? Oo(pp, op) : void 0
-       }
+         function fD(DD) {
+           var FD, kD;
+           const sD = null !== (FD = null === JD || void 0 === JD || null === (kD = JD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : 0;
+           return Math.ceil(DD + uD / 2) - Math.round(sD)
+         }
+ 
+         function nD() {
+           var JD;
+           const UD = DD.getBoundingClientRect(),
+             xD = Math.ceil(UD.bottom),
+             pD = function() {
+               var DD, JD;
+               const FD = yD.map((DD => document.querySelector(DD))).filter((DD => null !== DD));
+               tD = sD ? document.querySelector(rD) : null;
+               const UD = null === (DD = tD) || void 0 === DD ? void 0 : DD.closest(hD),
+                 xD = null === (JD = tD) || void 0 === JD ? void 0 : JD.closest(`.${jD}`);
+ ... (26 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L623-L626` → after: `L939-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L939-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L939-L943) · [Before (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L623-L626)

```diff
-     function Oo(pp, op) {
-       (null == op || op > pp.length) && (op = pp.length);
-       for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
-       return Zp
+     function tD() {
+       const DD = pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM);
+       return null === DD ? null : (pD.currentUrl.removeSearchParam(pD.MATCH_REPLAY_PARAM), function(DD) {
+         return "string" === typeof DD && xD.test(DD)
+       }(DD) ? DD : null)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L629-L637` → after: `L946-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L946-L947) · [Before (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L629-L637)

```diff
-     function Do(pp, op) {
-       var gp = Object.keys(pp);
-       if (Object.getOwnPropertySymbols) {
-         var Zp = Object.getOwnPropertySymbols(pp);
-         op && (Zp = Zp.filter((function(op) {
-           return Object.getOwnPropertyDescriptor(pp, op).enumerable
-         }))), gp.push.apply(gp, Zp)
-       }
-       return gp
+     function eD() {
+       return pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L641-L647` → after: `L951-L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L951-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L951-L971) · [Before (L641-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L641-L647)

```diff
-       for (var op = 1; op < arguments.length; op++) {
-         var gp = null != arguments[op] ? arguments[op] : {};
-         op % 2 ? Do(Object(gp), !0).forEach((function(op) {
-           Bo(pp, op, gp[op])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Do(Object(gp)).forEach((function(op) {
-           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
-         }))
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eD();
+       if (null === JD) return DD;
+       const FD = new URL(DD, window.location.origin);
+       return FD.searchParams.set(pD.MATCH_REPLAY_PARAM, JD), FD.pathname + FD.search + FD.hash
+     }
+     async function hD(DD) {
+       (0, jD.i)(jD.e.matchDownloading);
+       try {
+         return {
+           bytes: await uD.b.getMatchReplay(await zD.userContextManager.getCurrentUserContext(), DD),
+           source: {
+             fileName: DD.slice(DD.lastIndexOf("/") + 1)
+           }
+         }
+       } catch (FD) {
+         const DD = FD instanceof dD.c && 435 === FD.httpCode && ("object" === typeof(JD = FD.responseBody) && null !== JD && JD.reason === kD.reason) ? jD.e.matchNotKept : jD.e.matchDownloadFailed;
+ ... (5 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L649` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L973) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L649)

```diff
-       return pp
+       var JD
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L651-L658` → after: `L975-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L975-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L975-L995) · [Before (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L651-L658)

```diff
- 
-     function Bo(pp, op, gp) {
-       return op in pp ? Object.defineProperty(pp, op, {
-         value: gp,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : pp[op] = gp, pp
+   },
+   12098: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD
+     });
+     var kD = FD(18),
+       sD = FD(3031),
+       UD = FD(1748),
+       xD = FD(1812),
+       dD = FD(6457);
+     const uD = async () => {
+       if ((0, xD.j)()) {
+         if (!0 !== await UD.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L661-L674` → after: `L1006-L1007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L1006-L1007) · [Before (L661-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L661-L674)

```diff
-     function Io(pp, op) {
-       if (null == pp) return {};
-       var gp, Zp, Tp = function(pp, op) {
-         if (null == pp) return {};
-         var gp, Zp, Tp = {},
-           zp = Object.keys(pp);
-         for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || (Tp[gp] = pp[gp]);
-         return Tp
-       }(pp, op);
-       if (Object.getOwnPropertySymbols) {
-         var zp = Object.getOwnPropertySymbols(pp);
-         for (Zp = 0; Zp < zp.length; Zp++) gp = zp[Zp], op.indexOf(gp) >= 0 || Object.prototype.propertyIsEnumerable.call(pp, gp) && (Tp[gp] = pp[gp])
-       }
-       return Tp
+     function sD(DD) {
+       kD = DD
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L754-L1076` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L1011) · [Before (L754-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L754-L1076)

```diff
-       var pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
-         op = ao(ao({}, jo), pp),
-         gp = op.accept,
-         Tp = op.disabled,
-         zp = op.getFilesFromEvent,
-         Op = op.maxSize,
-         Dp = op.minSize,
-         ap = op.multiple,
-         Bp = op.maxFiles,
-         Ip = op.onDragEnter,
-         lp = op.onDragLeave,
-         bp = op.onDragOver,
-         jp = op.onDrop,
-         qp = op.onDropAccepted,
-         Cp = op.onDropRejected,
-         ip = op.onFileDialogCancel,
- ... (307 more removed lines; see GitHub link above)
+       return kD
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1078-L1111` → after: `L1013-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1013-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L1013-L1034) · [Before (L1078-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L1078-L1111)

```diff
- 
-     function io(pp, op) {
-       switch (op.type) {
-         case "focus":
-           return ao(ao({}, pp), {}, {
-             Py: !0
-           });
-         case "blur":
-           return ao(ao({}, pp), {}, {
-             Py: !1
-           });
-         case "openDialog":
-           return ao(ao({}, qo), {}, {
-             isFileDialogActive: !0
-           });
-         case "closeDialog":
- ... (18 more removed lines; see GitHub link above)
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
+ ... (6 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L1114-L1115` → after: `L1037-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L1037-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/145.js#L1037-L1054) · [Before (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/145.js#L1114-L1115)

```diff
- 
-     function Uo() {}
+   },
+   39045: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       f: () => xD
+     });
+     var kD = FD(2711),
+       sD = FD(1748);
+     async function UD(DD) {
+       return !0 === await sD.NotificationProvider.showPromptPopup({
+         title: DD,
+         confirmText: "general:yes",
+         cancelText: "general:no"
+       }).getResult()
+     }
+     async function xD(DD) {
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (113 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L5-L289` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L22) · [Before (L5-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L5-L289)

```diff
-   8814: function(pp, op, gp) {
-     var Zp;
-     ! function() {
-       var Tp, zp = 1e9,
-         Op = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         Dp = !0,
-         ap = "[DecimalError] ",
-         Bp = ap + "Invalid argument: ",
-         Ip = ap + "Exponent out of range: ",
-         lp = Math.floor,
- ... (269 more removed lines; see GitHub link above)
+   42121: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => rD,
+       c: () => BD,
+       g: () => eD,
+       k: () => SD,
+       o: () => tD,
+       r: () => LD,
+       s: () => GD
+     });
+     var kD = FD(38704),
+       sD = FD(4181),
+       UD = FD(4184),
+       xD = FD(11924),
+       dD = FD(1855),
+       uD = FD(41707),
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L291-L306` → after: `L24-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L24-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L24-L29) · [Before (L291-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L291-L306)

```diff
-       function yp(pp, op) {
-         var gp, Zp, zp, Op, Bp, Ip, lp, bp, jp, qp = 1,
-           Cp = pp,
-           ip = Cp.d,
-           Up = Cp.constructor,
-           rp = Up.precision;
-         if (Cp.s < 1) throw Error(ap + (Cp.s ? "NaN" : "-Infinity"));
-         if (Cp.eq(Tp)) return new Up(0);
-         if (null == op ? (Dp = !1, bp = rp) : bp = op, Cp.eq(10)) return null == op && (Dp = !0), Fp(Up, bp);
-         if (bp += 10, Up.precision = bp, Zp = (gp = Vp(ip)).charAt(0), Op = Rp(Cp), !(Math.abs(Op) < 15e14)) return lp = Fp(Up, bp + 2, rp).times(Op + ""), Cp = yp(new Up(Zp + "." + gp.slice(1)), bp - 10).plus(lp), Up.precision = rp, null == op ? (Dp = !0, Jp(Cp, rp)) : Cp;
-         for (; Zp < 7 && 1 != Zp || 1 == Zp && gp.charAt(1) > 3;) Zp = (gp = Vp((Cp = Cp.times(pp)).d)).charAt(0), qp++;
-         for (Op = Rp(Cp), Zp > 1 ? (Cp = new Up("0." + gp), Op++) : Cp = new Up(Zp + "." + gp.slice(1)), Ip = Bp = Cp = vp(Cp.minus(Tp), Cp.plus(Tp), bp), jp = Jp(Cp.times(Cp), bp), zp = 3;;) {
-           if (Bp = Jp(Bp.times(jp), bp), Vp((lp = Ip.plus(vp(Bp, new Up(zp), bp))).d).slice(0, bp) === Vp(Ip.d).slice(0, bp)) return Ip = Ip.times(2), 0 !== Op && (Ip = Ip.plus(Fp(Up, bp + 2, rp).times(Op + ""))), Ip = vp(Ip, new Up(qp), bp), Up.precision = rp, null == op ? (Dp = … [truncated]
-           Ip = lp, zp += 2
-         }
-       }
+     function tD() {
+       var DD;
+       return (0, dD.i)(sD.e, (0, sD.y)()), (0, jD.jsx)(jD.Fragment, {
+         children: null === (DD = (0, sD.y)()) || void 0 === DD ? void 0 : DD.content
+       })
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L308-L321` → after: `L31-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L31-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L31-L47) · [Before (L308-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L308-L321)

```diff
-       function sp(pp, op) {
-         var gp, Zp, Tp;
-         for ((gp = op.indexOf(".")) > -1 && (op = op.replace(".", "")), (Zp = op.search(/e/i)) > 0 ? (gp < 0 && (gp = Zp), gp += +op.slice(Zp + 1), op = op.substring(0, Zp)) : gp < 0 && (gp = op.length), Zp = 0; 48 === op.charCodeAt(Zp);) ++Zp;
-         for (Tp = op.length; 48 === op.charCodeAt(Tp - 1);) --Tp;
-         if (op = op.slice(Zp, Tp)) {
-           if (Tp -= Zp, gp = gp - Zp - 1, pp.e = lp(gp / 7), pp.d = [], Zp = (gp + 1) % 7, gp < 0 && (Zp += 7), Zp < Tp) {
-             for (Zp && pp.d.push(+op.slice(0, Zp)), Tp -= 7; Zp < Tp;) pp.d.push(+op.slice(Zp, Zp += 7));
-             Zp = 7 - (op = op.slice(Zp)).length
-           } else Zp -= Tp;
-           for (; Zp--;) op += "0";
-           if (pp.d.push(+op), Dp && (pp.e > ip || pp.e < -ip)) throw Error(Ip + gp)
-         } else pp.s = 0, pp.e = 0, pp.d = [0];
-         return pp
-       }
+     function eD(DD) {
+       var JD;
+       let {
+         show: FD
+       } = DD;
+       (0, dD.i)(sD.e, (0, sD.y)());
+       const uD = null === (JD = (0, sD.y)()) || void 0 === JD ? void 0 : JD.menu;
+       return (0, pD.useEffect)((() => {
+         var DD;
+         FD || (null === uD || void 0 === uD || null === (DD = uD.onClose) || void 0 === DD || DD.call(uD), (0, UD.q)())
+       }), [FD, uD]), (0, pD.useEffect)((() => FD ? (0, xD.h)(UD.x, UD.e) : void 0), [FD]), (0, jD.jsx)(kD.d, {
+         showing: FD,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === uD || void 0 === uD ? void 0 : uD.content
+       })
+     }
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L323-L345` → after: `L49-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L49-L52) · [Before (L323-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L323-L345)

```diff
-       function Jp(pp, op, gp) {
-         var Zp, Tp, zp, Op, ap, Bp, jp, Cp, Up = pp.d;
-         for (Op = 1, zp = Up[0]; zp >= 10; zp /= 10) Op++;
-         if ((Zp = op - Op) < 0) Zp += 7, Tp = op, jp = Up[Cp = 0];
-         else {
-           if ((Cp = Math.ceil((Zp + 1) / 7)) >= (zp = Up.length)) return pp;
-           for (jp = zp = Up[Cp], Op = 1; zp >= 10; zp /= 10) Op++;
-           Tp = (Zp %= 7) - 7 + Op
-         }
-         if (void 0 !== gp && (ap = jp / (zp = bp(10, Op - Tp - 1)) % 10 | 0, Bp = op < 0 || void 0 !== Up[Cp + 1] || jp % zp, Bp = gp < 4 ? (ap || Bp) && (0 == gp || gp == (pp.s < 0 ? 3 : 2)) : ap > 5 || 5 == ap && (4 == gp || Bp || 6 == gp && (Zp > 0 ? Tp > 0 ? jp / bp(10, Op -  … [truncated]
-         if (0 == Zp ? (Up.length = Cp, zp = 1, Cp--) : (Up.length = Cp + 1, zp = bp(10, 7 - Zp), Up[Cp] = Tp > 0 ? (jp / bp(10, Op - Tp) % bp(10, Tp) | 0) * zp : 0), Bp)
-           for (;;) {
-             if (0 == Cp) {
-               (Up[0] += zp) == qp && (Up[0] = 1, ++pp.e);
-               break
-             }
- ... (7 more removed lines; see GitHub link above)
+     function hD(DD) {
+       let JD = yD.get(DD);
+       return JD || (JD = new uD.c, yD.set(DD, JD)), JD
+     }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L347-L367` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L54-L63) · [Before (L347-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L347-L367)

```diff
-       function Lp(pp, op) {
-         var gp, Zp, Tp, zp, Op, ap, Bp, Ip, lp, bp, jp = pp.constructor,
-           Cp = jp.precision;
-         if (!pp.s || !op.s) return op.s ? op.s = -op.s : op = new jp(pp), Dp ? Jp(op, Cp) : op;
-         if (Bp = pp.d, bp = op.d, Zp = op.e, Ip = pp.e, Bp = Bp.slice(), Op = Ip - Zp) {
-           for ((lp = Op < 0) ? (gp = Bp, Op = -Op, ap = bp.length) : (gp = bp, Zp = Ip, ap = Bp.length), Op > (Tp = Math.max(Math.ceil(Cp / 7), ap) + 2) && (Op = Tp, gp.length = 1), gp.reverse(), Tp = Op; Tp--;) gp.push(0);
-           gp.reverse()
-         } else {
-           for ((lp = (Tp = Bp.length) < (ap = bp.length)) && (ap = Tp), Tp = 0; Tp < ap; Tp++)
-             if (Bp[Tp] != bp[Tp]) {
-               lp = Bp[Tp] < bp[Tp];
-               break
-             } Op = 0
-         }
-         for (lp && (gp = Bp, Bp = bp, bp = gp, op.s = -op.s), ap = Bp.length, Tp = bp.length - ap; Tp > 0; --Tp) Bp[ap++] = 0;
-         for (Tp = bp.length; Tp > Op;) {
- ... (5 more removed lines; see GitHub link above)
+     function rD(DD) {
+       let {
+         placement: JD = "bottom"
+       } = DD;
+       const FD = (0, pD.useRef)(null);
+       return (0, pD.useLayoutEffect)((() => hD(JD).claim(FD.current)), [JD]), (0, jD.jsx)("div", {
+         ref: FD,
+         id: `clientGameHud-${JD}`,
+         style: {
+           display: "contents"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L369-L379` → after: `L65-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L65-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L65-L66) · [Before (L369-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L369-L379)

```diff
-         for (; 0 === Bp[--ap];) Bp.pop();
-         for (; 0 === Bp[0]; Bp.shift()) --Zp;
-         return Bp[0] ? (op.d = Bp, op.e = Zp, Dp ? Jp(op, Cp) : op) : new jp(0)
-       }
- 
-       function kp(pp, op, gp) {
-         var Zp, Tp = Rp(pp),
-           zp = Vp(pp.d),
-           Op = zp.length;
-         return op ? (gp && (Zp = gp - Op) > 0 ? zp = zp.charAt(0) + "." + zp.slice(1) + Ap(Zp) : Op > 1 && (zp = zp.charAt(0) + "." + zp.slice(1)), zp = zp + (Tp < 0 ? "e" : "e+") + Tp) : Tp < 0 ? (zp = "0." + Ap(-Tp - 1) + zp, gp && (Zp = gp - Op) > 0 && (zp += Ap(Zp))) : Tp >=  … [truncated]
-       }
+       })
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L381-L383` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L68-L70) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L381-L383)

```diff
-       function Mp(pp, op) {
-         if (pp.length > op) return pp.length = op, !0
-       }
+     function GD(DD) {
+       return (0, uD.e)(hD(DD))
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L385-L399` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L72-L80) · [Before (L385-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L385-L399)

```diff
-       function np(pp) {
-         if (!pp || "object" !== typeof pp) throw Error(ap + "Object expected");
-         var op, gp, Zp, Tp = ["precision", 1, zp, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (op = 0; op < Tp.length; op += 3)
-           if (void 0 !== (Zp = pp[gp = Tp[op]])) {
-             if (!(lp(Zp) === Zp && Zp >= Tp[op + 1] && Zp <= Tp[op + 2])) throw Error(Bp + gp + ": " + Zp);
-             this[gp] = Zp
-           } if (void 0 !== (Zp = pp[gp = "LN10"])) {
-           if (Zp != Math.LN10) throw Error(Bp + gp + ": " + Zp);
-           this[gp] = new this(Zp)
-         }
-         return this
-       }
-       Op = function pp(op) {
-         var gp, Zp, Tp;
+     function BD(DD) {
+       let {
+         children: JD,
+         placement: FD = "bottom"
+       } = DD;
+       const kD = GD(FD);
+       return kD ? (0, zD.createPortal)(JD, kD) : null
+     }
+     const LD = new uD.c;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L401-L428` → after: `L82-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L82-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L82-L93) · [Before (L401-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L401-L428)

```diff
-         function zp(pp) {
-           var op = this;
-           if (!(op instanceof zp)) return new zp(pp);
-           if (op.constructor = zp, pp instanceof zp) return op.s = pp.s, op.e = pp.e, void(op.d = (pp = pp.d) ? pp.slice() : pp);
-           if ("number" === typeof pp) {
-             if (0 * pp !== 0) throw Error(Bp + pp);
-             if (pp > 0) op.s = 1;
-             else {
-               if (!(pp < 0)) return op.s = 0, op.e = 0, void(op.d = [0]);
-               pp = -pp, op.s = -1
-             }
-             return pp === ~~pp && pp < 1e7 ? (op.e = 0, void(op.d = [pp])) : sp(op, pp.toString())
-           }
-           if ("string" !== typeof pp) throw Error(Bp + pp);
-           if (45 === pp.charCodeAt(0) ? (pp = pp.slice(1), op.s = -1) : op.s = 1, !jp.test(pp)) throw Error(Bp + pp);
-           sp(op, pp)
- ... (12 more removed lines; see GitHub link above)
+     function SD() {
+       const DD = (0, uD.e)(LD);
+       return (0, jD.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === DD ? void 0 : {
+           "--top-hud-floor": `${DD}px`
+         },
+         children: (0, jD.jsx)(rD, {
+           placement: "topCentre"
+         })
+       })
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L430-L435` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L95-L106) · [Before (L430-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L430-L435)

```diff
-   7865: (pp, op, gp) => {
-     var Zp = gp(7867),
-       Tp = gp(7908),
-       zp = gp(7911),
-       Op = gp(7918),
-       Dp = gp(7926);
+   38730: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => tD
+     });
+     var kD = FD(1530),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1902),
+       dD = FD(1896),
+       uD = FD(2845),
+       pD = FD(2677),
+       zD = FD(1349);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L438-L443` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L109-L116) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L438-L443)

```diff
-       var op = -1,
-         gp = null == pp ? 0 : pp.length;
-       for (this.clear(); ++op < gp;) {
-         var Zp = pp[op];
-         this.set(Zp[0], Zp[1])
-       }
+       return Array.isArray(DD) ? DD.map((DD => "object" === typeof DD && "style" in DD && DD.style ? {
+         ...DD,
+         style: {
+           ...DD.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : DD)) : DD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L455-L460` → after: `L120-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L120-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L120-L152) · [Before (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L455-L460)

```diff
-       var op = -1,
-         gp = null == pp ? 0 : pp.length;
-       for (this.clear(); ++op < gp;) {
-         var Zp = pp[op];
-         this.set(Zp[0], Zp[1])
-       }
+       var JD, FD;
+       let {
+         title: sD,
+         buttonText: tD,
+         onClick: eD,
+         analyticsClick: yD,
+         touchPressOn: hD,
+         compact: rD = !1
+       } = DD;
+       return (0, zD.jsxs)(kD.e, {
+         level: 2,
+         className: UD()("ShopHyperOffer", {
+           Compact: rD
+         }),
+         "data-pad-focusable": !0,
+         ...(0, xD.getAnalyticsClickAttributes)(yD),
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L464-L473` → after: `L155-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L155-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L155-L162) · [Before (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L464-L473)

```diff
-   7977: (pp, op, gp) => {
-     var Zp = gp(7879)(gp(7714), "Map");
-     pp.exports = Zp
-   },
-   7850: (pp, op, gp) => {
-     var Zp = gp(7858),
-       Tp = gp(7986),
-       zp = gp(8004),
-       Op = gp(8008),
-       Dp = gp(8011);
+   7663: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => dD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1349);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L476-L481` → after: `L165-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L165-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L165-L185) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L476-L481)

```diff
-       var op = -1,
-         gp = null == pp ? 0 : pp.length;
-       for (this.clear(); ++op < gp;) {
-         var Zp = pp[op];
-         this.set(Zp[0], Zp[1])
-       }
+       let {
+         columns: JD,
+         rows: FD,
+         getRowKey: sD,
+         renderRow: dD,
+         className: uD
+       } = DD;
+       return (0, xD.jsxs)("table", {
+         className: UD()("Table", uD),
+         children: [(0, xD.jsx)("thead", {
+           children: (0, xD.jsx)("tr", {
+             children: JD.map((DD => (0, xD.jsx)("th", {
+               children: DD.header
+             }, DD.key)))
+           })
+         }), (0, xD.jsx)("tbody", {
+ ... (5 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L489-L496` → after: `L188-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L188-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L188-L194) · [Before (L489-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L489-L496)

```diff
-   8428: (pp, op, gp) => {
-     var Zp = gp(7879)(gp(7714), "Set");
-     pp.exports = Zp
-   },
-   8244: (pp, op, gp) => {
-     var Zp = gp(7850),
-       Tp = gp(8253),
-       zp = gp(8255);
+   42142: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD,
+       e: () => sD,
+       f: () => UD
+     });
+     var kD = FD(66);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L499-L501` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L197) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L499-L501)

```diff
-       var op = -1,
-         gp = null == pp ? 0 : pp.length;
-       for (this.__data__ = new Zp; ++op < gp;) this.add(pp[op])
+       return dD(DD, uD)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L514-L572` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L201) · [Before (L514-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L514-L572)

```diff
-       var op = this.__data__ = new Zp(pp);
-       this.size = op.size
-     }
-     Bp.prototype.clear = Tp, Bp.prototype.delete = zp, Bp.prototype.get = Op, Bp.prototype.has = Dp, Bp.prototype.set = ap, pp.exports = Bp
-   },
-   7749: (pp, op, gp) => {
-     var Zp = gp(7714).Symbol;
-     pp.exports = Zp
-   },
-   8275: (pp, op, gp) => {
-     var Zp = gp(7714).Uint8Array;
-     pp.exports = Zp
-   },
-   8437: (pp, op, gp) => {
-     var Zp = gp(7879)(gp(7714), "WeakMap");
-     pp.exports = Zp
- ... (43 more removed lines; see GitHub link above)
+       return dD(DD, pD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L574-L592` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L203-L205) · [Before (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L574-L592)

```diff
-   },
-   8337: (pp, op, gp) => {
-     var Zp = gp(8345),
-       Tp = gp(8161),
-       zp = gp(7791),
-       Op = gp(8353),
-       Dp = gp(8129),
-       ap = gp(8364),
-       Bp = Object.prototype.hasOwnProperty;
-     pp.exports = function(pp, op) {
-       var gp = zp(pp),
-         Ip = !gp && Tp(pp),
-         lp = !gp && !Ip && Op(pp),
-         bp = !gp && !Ip && !lp && ap(pp),
-         jp = gp || Ip || lp || bp,
-         qp = jp ? Zp(pp.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+ 
+     function xD(DD) {
+       return `${Math.floor(DD/60)}:${String(DD%60).padStart(2,"0")}`
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L594-L598` → after: `L207-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L207-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L207-L222) · [Before (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L594-L598)

```diff
-   },
-   8026: pp => {
-     pp.exports = function(pp, op) {
-       for (var gp = -1, Zp = null == pp ? 0 : pp.length, Tp = Array(Zp); ++gp < Zp;) Tp[gp] = op(pp[gp], gp, pp);
-       return Tp
+ 
+     function dD(DD, JD) {
+       const [, FD] = (0, kD.useState)(null);
+       return (0, kD.useEffect)((() => {
+         if (0 === DD) return;
+         const kD = window.setInterval((() => {
+           const kD = JD(DD);
+           FD((JD => (null === JD || void 0 === JD ? void 0 : JD.endsAt) === DD && JD.value === kD ? JD : {
+             endsAt: DD,
+             value: kD
+           }))
+         }), 250);
+         return () => {
+           window.clearInterval(kD)
+         }
+       }), [DD, JD]), JD(DD)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L600-L604` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L224-L226) · [Before (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L600-L604)

```diff
-   },
-   8149: pp => {
-     pp.exports = function(pp, op) {
-       for (var gp = -1, Zp = op.length, Tp = pp.length; ++gp < Zp;) pp[Tp + gp] = op[gp];
-       return pp
+ 
+     function uD(DD) {
+       return (DD - performance.now()) / 1e3
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L606-L611` → after: `L228-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L228-L230) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L606-L611)

```diff
-   },
-   8258: pp => {
-     pp.exports = function(pp, op) {
-       for (var gp = -1, Zp = null == pp ? 0 : pp.length; ++gp < Zp;)
-         if (op(pp[gp], gp, pp)) return !0;
-       return !1
+ 
+     function pD(DD) {
+       return Math.max(0, Math.ceil(uD(DD)))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L614-L617` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L233-L251) · [Before (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L614-L617)

```diff
-   8710: pp => {
-     pp.exports = function(pp) {
-       return pp.split("")
-     }
+   11924: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => UD,
+       h: () => sD
+     });
+     let kD = null;
+     const sD = function(DD) {
+         const JD = {
+           cycle: DD,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return kD = JD, () => {
+           kD === JD && (kD = null)
+         }
+       },
+       UD = () => {
+ ... (3 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L619-L624` → after: `L253-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L253-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L253-L261) · [Before (L619-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L619-L624)

```diff
-   7955: (pp, op, gp) => {
-     var Zp = gp(7964);
-     pp.exports = function(pp, op) {
-       for (var gp = pp.length; gp--;)
-         if (Zp(pp[gp][0], op)) return gp;
-       return -1
+   66339: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => sD
+     });
+     const kD = 1e3;
+ 
+     function sD(DD, JD) {
+       const FD = performance.now() + DD;
+       return 0 !== JD && Math.abs(FD - JD) < kD ? JD : FD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L627-L635` → after: `L264-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L264-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L264-L280) · [Before (L627-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L627-L635)

```diff
-   8856: (pp, op, gp) => {
-     var Zp = gp(8565);
-     pp.exports = function(pp, op, gp) {
-       "__proto__" == op && Zp ? Zp(pp, op, {
-         configurable: !0,
-         enumerable: !0,
-         value: gp,
-         writable: !0
-       }) : pp[op] = gp
+   41912: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => zD,
+       h: () => UD,
+       i: () => tD,
+       l: () => dD,
+       p: () => uD,
+       q: () => eD,
+       s: () => pD
+     });
+     var kD = FD(22),
+       sD = FD(1725);
+     const UD = "clientGameKillfeedChanged";
+     let xD = null;
+ 
+     function dD() {
+ ... (1 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L637-L649` → after: `L282-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L282-L284) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L637-L649)

```diff
-   },
-   8499: (pp, op, gp) => {
-     var Zp = gp(8504),
-       Tp = gp(8523)(Zp);
-     pp.exports = Tp
-   },
-   8877: (pp, op, gp) => {
-     var Zp = gp(8499);
-     pp.exports = function(pp, op) {
-       var gp = !0;
-       return Zp(pp, (function(pp, Zp, Tp) {
-         return gp = !!op(pp, Zp, Tp)
-       })), gp
+ 
+     function uD() {
+       kD.h.zj(UD)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L651-L659` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L286-L289) · [Before (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L651-L659)

```diff
-   },
-   8781: (pp, op, gp) => {
-     var Zp = gp(7739);
-     pp.exports = function(pp, op, gp) {
-       for (var Tp = -1, zp = pp.length; ++Tp < zp;) {
-         var Op = pp[Tp],
-           Dp = op(Op);
-         if (null != Dp && (void 0 === ap ? Dp === Dp && !Zp(Dp) : gp(Dp, ap))) var ap = Dp,
-           Bp = Op
+ 
+     function pD(DD) {
+       return xD = DD, uD(), () => {
+         xD === DD && (xD = null, uD())
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L663-L668` → after: `L292-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L292-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L292-L296) · [Before (L663-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L663-L668)

```diff
-   },
-   8636: pp => {
-     pp.exports = function(pp, op, gp, Zp) {
-       for (var Tp = pp.length, zp = gp + (Zp ? 1 : -1); Zp ? zp-- : ++zp < Tp;)
-         if (op(pp[zp], zp, pp)) return zp;
-       return -1
+     const zD = "clientGameHeldItemLabelChanged";
+     let jD = null;
+ 
+     function tD() {
+       return (0, sD.h)() ? null : jD
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L670-L679` → after: `L298-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L298-L301) · [Before (L670-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L670-L679)

```diff
-   },
-   8145: (pp, op, gp) => {
-     var Zp = gp(8149),
-       Tp = gp(8157);
-     pp.exports = function pp(op, gp, zp, Op, Dp) {
-       var ap = -1,
-         Bp = op.length;
-       for (zp || (zp = Tp), Dp || (Dp = []); ++ap < Bp;) {
-         var Ip = op[ap];
-         gp > 0 && zp(Ip) ? gp > 1 ? pp(Ip, gp - 1, zp, Op, Dp) : Zp(Dp, Ip) : Op || (Dp[Dp.length] = Ip)
+ 
+     function eD(DD) {
+       return jD = DD, kD.h.zj(zD), () => {
+         jD === DD && (jD = null, kD.h.zj(zD))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L738-L775` → after: `L305-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L305-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L305-L314) · [Before (L738-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L738-L775)

```diff
-   8163: (pp, op, gp) => {
-     var Zp = gp(7745),
-       Tp = gp(7767);
-     pp.exports = function(pp) {
-       return Tp(pp) && "[object Arguments]" == Zp(pp)
-     }
-   },
-   8231: (pp, op, gp) => {
-     var Zp = gp(8239),
-       Tp = gp(7767);
-     pp.exports = function pp(op, gp, zp, Op, Dp) {
-       return op === gp || (null == op || null == gp || !Tp(op) && !Tp(gp) ? op !== op && gp !== gp : Zp(op, gp, zp, Op, pp, Dp))
-     }
-   },
-   8239: (pp, op, gp) => {
-     var Zp = gp(8192),
- ... (22 more removed lines; see GitHub link above)
+   66337: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => UD,
+       f: () => xD
+     });
+     var kD = FD(22),
+       sD = FD(1815);
+     class UD {
+       constructor(DD, JD) {
+         this.sliceEvent = DD, this.slices = JD, this.seq = 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L777-L785` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L316-L317) · [Before (L777-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L777-L785)

```diff
-       if (Fp && !Sp) return Up || (Up = new Zp), rp || Ip(pp) ? Tp(pp, op, gp, Cp, ip, Up) : zp(pp, op, Vp, gp, Cp, ip, Up);
-       if (!(1 & gp)) {
-         var Ap = Sp && qp.call(pp, "__wrapped__"),
-           yp = Rp && qp.call(op, "__wrapped__");
-         if (Ap || yp) {
-           var sp = Ap ? pp.value() : pp,
-             Jp = yp ? op.value() : op;
-           return Up || (Up = new Zp), ip(sp, Jp, gp, Cp, Up)
-         }
+       get(DD) {
+         return this.slices[DD]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L787-L800` → after: `L319-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L319-L320) · [Before (L787-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L787-L800)

```diff
-       return !!Fp && (Up || (Up = new Zp), Op(pp, op, gp, Cp, ip, Up))
-     }
-   },
-   8190: (pp, op, gp) => {
-     var Zp = gp(8192),
-       Tp = gp(8231);
-     pp.exports = function(pp, op, gp, zp) {
-       var Op = gp.length,
-         Dp = Op,
-         ap = !zp;
-       if (null == pp) return !Dp;
-       for (pp = Object(pp); Op--;) {
-         var Bp = gp[Op];
-         if (ap && Bp[2] ? Bp[1] !== pp[Bp[0]] : !(Bp[0] in pp)) return !1
+       set(DD, JD) {
+         this.slices[DD] = JD, kD.h.zj(this.sliceEvent(DD), JD, !0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L802-L811` → after: `L322-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L322-L326) · [Before (L802-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L802-L811)

```diff
-       for (; ++Op < Dp;) {
-         var Ip = (Bp = gp[Op])[0],
-           lp = pp[Ip],
-           bp = Bp[1];
-         if (ap && Bp[2]) {
-           if (void 0 === lp && !(Ip in pp)) return !1
-         } else {
-           var jp = new Zp;
-           if (zp) var qp = zp(lp, bp, Ip, pp, op, jp);
-           if (!(void 0 === qp ? Tp(bp, lp, 3, zp, jp) : qp)) return !1
+       entry(DD) {
+         return {
+           seq: ++this.seq,
+           at: performance.now(),
+           wire: DD
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L816-L864` → after: `L330-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L330-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L330-L332) · [Before (L816-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L816-L864)

```diff
-   },
-   8638: pp => {
-     pp.exports = function(pp) {
-       return pp !== pp
-     }
-   },
-   7885: (pp, op, gp) => {
-     var Zp = gp(7889),
-       Tp = gp(7892),
-       zp = gp(7701),
-       Op = gp(7901),
-       Dp = /^\[object .+?Constructor\]$/,
-       ap = Function.prototype,
-       Bp = Object.prototype,
-       Ip = ap.toString,
-       lp = Bp.hasOwnProperty,
- ... (33 more removed lines; see GitHub link above)
+ 
+     function xD(DD, JD) {
+       return (0, sD.b)(DD.sliceEvent(JD), (() => DD.get(JD)))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L867-L869` → after: `L335-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L335-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L335-L363) · [Before (L867-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L867-L869)

```diff
-   8795: pp => {
-     pp.exports = function(pp, op) {
-       return pp < op
+   66382: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(42121),
+       xD = FD(1349);
+ 
+     function dD(DD) {
+       let {
+         place: JD,
+         hidden: FD = !1,
+         children: kD
+       } = DD;
+       return "OverHotbar" !== JD ? (0, xD.jsx)("div", {
+ ... (13 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L872-L880` → after: `L366-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L366-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L366-L382) · [Before (L872-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L872-L880)

```diff
-   8497: (pp, op, gp) => {
-     var Zp = gp(8499),
-       Tp = gp(8115);
-     pp.exports = function(pp, op) {
-       var gp = -1,
-         zp = Tp(pp) ? Array(pp.length) : [];
-       return Zp(pp, (function(pp, Zp, Tp) {
-         zp[++gp] = op(pp, Zp, Tp)
-       })), zp
+   66346: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD
+     });
+     var kD = FD(2772),
+       sD = FD(66335),
+       UD = FD(1349);
+ 
+     function xD(DD) {
+       let {
+         status: JD,
+         cards: FD
+       } = DD;
+       const xD = (0, kD.l)("localPlayerAlive");
+       return (0, sD.k)() ? null : (0, UD.jsxs)(UD.Fragment, {
+         children: [JD, xD && FD]
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L883-L19237` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L385) · [Before (L883-L19237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L883-L19237)

```diff
-   8183: (pp, op, gp) => {
-     var Zp = gp(8190),
-       Tp = gp(8443),
-       zp = gp(8453);
-     pp.exports = function(pp) {
-       var op = Tp(pp);
-       return 1 == op.length && op[0][2] ? zp(op[0][0], op[0][1]) : function(gp) {
-         return gp === pp || Zp(gp, pp, op)
-       }
-     }
-   },
-   8458: (pp, op, gp) => {
-     var Zp = gp(8231),
-       Tp = gp(7808),
-       zp = gp(8462),
-       Op = gp(7823),
- ... (18339 more removed lines; see GitHub link above)
+   66351: (DD, JD, FD) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19240` → after: `L389-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L389-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L389-L390) · [Before (L19240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19240)

```diff
-       g: () => lp
+       h: () => GD,
+       j: () => SD
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19242` → after: `L392-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L392-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L392-L405) · [Before (L19242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19242)

```diff
-     var Zp = gp(8596);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1788),
+       dD = FD(1530),
+       uD = FD(39071),
+       pD = FD(1377),
+       zD = FD(42142),
+       jD = FD(1127),
+       tD = FD(18),
+       eD = FD(1447),
+       yD = FD(66356),
+       hD = FD(1349);
+     const rD = 10;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19245-L19249` → after: `L408-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L408-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L408-L444) · [Before (L19245-L19249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19245-L19249)

```diff
-       return Tp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
-         return typeof pp
-       } : function(pp) {
-         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
-       }, Tp(pp)
+       let {
+         waiting: JD,
+         waitingFor: FD,
+         startsAt: sD,
+         lead: UD,
+         children: xD
+       } = DD;
+       const [zD, eD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(null), {
+         isTouchScreen: LD
+       } = (0, tD.p)(["isTouchScreen"]), SD = (0, jD.n)(pD.i) && LD, {
+         top: fD,
+         belowToasts: nD
+       } = (0, uD.G)(zD, rD, !1, SD);
+       (0, yD.c)(SD ? null : zD, fD);
+       const qD = null === nD ? fD : Math.max(null !== fD && void 0 !== fD ? fD : 0, nD);
+       return (0, hD.jsx)("div", {
+ ... (21 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19252-L19260` → after: `L447-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L447-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L447-L480) · [Before (L19252-L19260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19252-L19260)

```diff
-     function zp(pp, op) {
-       var gp = Object.keys(pp);
-       if (Object.getOwnPropertySymbols) {
-         var Zp = Object.getOwnPropertySymbols(pp);
-         op && (Zp = Zp.filter((function(op) {
-           return Object.getOwnPropertyDescriptor(pp, op).enumerable
-         }))), gp.push.apply(gp, Zp)
-       }
-       return gp
+     function BD(DD) {
+       let {
+         waiting: JD,
+         waitingFor: FD,
+         startsAt: kD,
+         lead: sD
+       } = DD;
+       const {
+         t: xD
+       } = (0, eD.I)(), uD = (0, zD.f)(JD ? 0 : kD);
+       return (0, hD.jsxs)(dD.e, {
+         level: 3,
+         surface: "hud",
+         className: "LobbyCountdown",
+         children: [void 0 !== sD && (0, hD.jsx)("span", {
+           className: "LobbyCountdownLead",
+ ... (18 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19264-L19272` → after: `L484-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L484-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L484-L510) · [Before (L19264-L19272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19264-L19272)

```diff
-       for (var op = 1; op < arguments.length; op++) {
-         var gp = null != arguments[op] ? arguments[op] : {};
-         op % 2 ? zp(Object(gp), !0).forEach((function(op) {
-           Dp(pp, op, gp[op])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : zp(Object(gp)).forEach((function(op) {
-           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
-         }))
-       }
-       return pp
+       let {
+         count: JD,
+         cap: FD,
+         mine: kD,
+         style: sD,
+         label: xD,
+         className: dD,
+         title: uD
+       } = DD;
+       const {
+         t: pD
+       } = (0, eD.I)();
+       return (0, hD.jsxs)("span", {
+         className: UD()("LobbyPad", dD, {
+           Mine: kD,
+           Full: JD >= FD
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19275-L19293` → after: `L513-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L513-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L513-L544) · [Before (L19275-L19293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19275-L19293)

```diff
-     function Dp(pp, op, gp) {
-       return (op = function(pp) {
-         var op = function(pp, op) {
-           if ("object" != Tp(pp) || !pp) return pp;
-           var gp = pp[Symbol.toPrimitive];
-           if (void 0 !== gp) {
-             var Zp = gp.call(pp, op || "default");
-             if ("object" != Tp(Zp)) return Zp;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === op ? String : Number)(pp)
-         }(pp, "string");
-         return "symbol" == Tp(op) ? op : op + ""
-       }(op)) in pp ? Object.defineProperty(pp, op, {
-         value: gp,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function SD(DD) {
+       let {
+         onPad: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, eD.I)(), {
+         isTouchScreen: kD
+       } = (0, tD.p)(["isTouchScreen"]);
+       return (0, hD.jsx)("span", {
+         className: "LobbyTeamHint",
+         children: FD(kD ? "clientGameLobby:teamHintTouch" : JD ? "clientGameLobby:teamHintSwitch" : "clientGameLobby:teamHintPick")
+       })
+     }
+ 
+     function fD(DD) {
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19351` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L547) · [Before (L19351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19351)

```diff
-   7775: (pp, op, gp) => {
+   66323: (DD, JD, FD) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19353-L19365` → after: `L549-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L549-L550) · [Before (L19353-L19365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19353-L19365)

```diff
-       A: () => dp,
-       d: () => yp,
-       f: () => Fp,
-       j: () => vp,
-       k: () => Ap,
-       o: () => Vp,
-       p: () => Sp,
-       q: () => Rp,
-       r: () => ip,
-       s: () => Up,
-       u: () => Cp,
-       x: () => qp,
-       y: () => jp
+       b: () => xD,
+       f: () => uD
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19367-L19424` → after: `L552-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L552-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L552-L579) · [Before (L19367-L19424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19367-L19424)

```diff
-     var Zp = gp(7782),
-       Tp = gp.n(Zp),
-       zp = gp(7794),
-       Op = gp.n(zp),
-       Dp = gp(7808),
-       ap = gp.n(Dp),
-       Bp = gp(7800),
-       Ip = gp.n(Bp),
-       lp = gp(8038),
-       bp = gp.n(lp),
-       jp = function(pp) {
-         return 0 === pp ? 0 : pp > 0 ? 1 : -1
-       },
-       qp = function(pp) {
-         return Tp()(pp) && pp.indexOf("%") === pp.length - 1
-       },
- ... (42 more removed lines; see GitHub link above)
+     var kD = FD(66328),
+       sD = FD(46533),
+       UD = FD(22);
+     const xD = "clientGame:mapVote";
+     class dD {
+       constructor(DD, JD) {
+         this.zj = DD, this.api = JD, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = DD => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: DD
+           }), this.flush()
+         }, this.addMap = (DD, JD) => {
+           this.api.sendMessageToServer(kD.f, {
+ ... (12 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19426` → after: `L581-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L581-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L581-L621) · [Before (L19426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19426)

```diff
-       };
+       }
+       getView() {
+         return this.view
+       }
+       onCards(DD) {
+         const JD = DD.map((DD => DD[0])).join("\n");
+         if (JD !== this.cardsKey) return this.cardsKey = JD, this.unsent = !1, void this.set({
+           hidden: !1,
+           pending: null
+         });
+         const FD = this.view.pending;
+         if (null === FD) return;
+         const kD = DD.find((DD => DD[0] === FD));
+         (!kD || kD[6] && !this.unsent) && (this.unsent = !1, this.set({
+           ...this.view,
+           pending: null
+ ... (25 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19428-L19431` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L623-L626) · [Before (L19428-L19431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19428-L19431)

```diff
-     function Fp(pp, op, gp) {
-       return pp && pp.length ? pp.find((function(pp) {
-         return pp && ("function" === typeof op ? op(pp) : ap()(pp, op)) === gp
-       })) : null
+     function uD(DD) {
+       return new dD((DD => {
+         UD.h.zj(xD, DD, !0)
+       }), DD)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19448` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L629) · [Before (L19448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19448)

```diff
-   8596: (pp, op, gp) => {
+   66367: (DD, JD, FD) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19450` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L631) · [Before (L19450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19450)

```diff
-       b: () => Zp
+       e: () => yJ
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19452-L19462` → after: `L633-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L633-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L633-L758) · [Before (L19452-L19462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19452-L19462)

```diff
-     var Zp = {
-       isSsr: !("undefined" !== typeof window && window.document && window.document.createElement && window.setTimeout),
-       get: function(pp) {
-         return Zp[pp]
-       },
-       set: function(pp, op) {
-         if ("string" === typeof pp) Zp[pp] = op;
-         else {
-           var gp = Object.keys(pp);
-           gp && gp.length && gp.forEach((function(op) {
-             Zp[op] = pp[op]
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(66328),
+       dD = FD(42121),
+       uD = FD(1788),
+       pD = FD(38730),
+       zD = FD(2801),
+       jD = FD(2791),
+       tD = FD(7660),
+       eD = FD(1530),
+       yD = FD(4108),
+       hD = FD(2679),
+       rD = FD(6733),
+       GD = FD(5163),
+       BD = FD(1855),
+ ... (110 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19467-L19475` → after: `L763-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L763-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L763-L784) · [Before (L19467-L19475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19467-L19475)

```diff
-   },
-   8837: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Zp
-     });
-     var Zp = function(pp, op) {
-       var gp = pp.alwaysShow,
-         Zp = pp.ifOverflow;
-       return gp && (Zp = "extendDomain"), Zp === op
+ 
+     function lD(DD) {
+       let {
+         name: JD,
+         src: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, ID.I)();
+       return (0, RD.jsxs)("div", {
+         className: "MapAddConfirmCard",
+         children: [(0, RD.jsx)("img", {
+           alt: "",
+           src: FD
+         }), (0, RD.jsx)("div", {
+           className: "MapAddConfirmName",
+ ... (6 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19477-L19483` → after: `L786-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L786-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L786-L794) · [Before (L19477-L19483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19477-L19483)

```diff
-   },
-   8045: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Zp
-     });
-     var Zp = function(pp, op) {
-       for (var gp = arguments.length, Zp = new Array(gp > 2 ? gp - 2 : 0), Tp = 2; Tp < gp; Tp++) Zp[Tp - 2] = arguments[Tp]
+ 
+     function OD(DD) {
+       let {
+         price: JD
+       } = DD;
+       return (0, RD.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, RD.jsx)(ED.f, {}), JD]
+       })
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19495-L19499` → after: `L798-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L798-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L798-L816) · [Before (L19495-L19499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19495-L19499)

```diff
-       return Zp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
-         return typeof pp
-       } : function(pp) {
-         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
-       }, Zp(pp)
+       let {
+         adding: JD,
+         price: FD,
+         onOpen: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, ID.I)();
+       return (0, RD.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: JD,
+         ...(0, cD.g)(kD, "pointerup"),
+         children: [(0, RD.jsx)(uD.e, {
+           name: "plus"
+         }), sD(JD ? "mapPick:adding" : "mapPick:addMapShort"), !JD && (0, RD.jsx)(OD, {
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19502-L19510` → after: `L819-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L819-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L819-L857) · [Before (L19502-L19510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19502-L19510)

```diff
-     function Tp(pp, op) {
-       var gp = Object.keys(pp);
-       if (Object.getOwnPropertySymbols) {
-         var Zp = Object.getOwnPropertySymbols(pp);
-         op && (Zp = Zp.filter((function(op) {
-           return Object.getOwnPropertyDescriptor(pp, op).enumerable
-         }))), gp.push.apply(gp, Zp)
-       }
-       return gp
+     function XD(DD) {
+       let {
+         maps: JD,
+         imageDir: FD,
+         onPick: kD,
+         onBack: sD
+       } = DD;
+       const {
+         t: UD
+       } = (0, ID.I)();
+       return (0, RD.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, RD.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, RD.jsx)("span", {
+             className: "MapVoteTitle",
+ ... (23 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19514-L19522` → after: `L861-L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L861-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L861-L887) · [Before (L19514-L19522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19514-L19522)

```diff
-       for (var op = 1; op < arguments.length; op++) {
-         var gp = null != arguments[op] ? arguments[op] : {};
-         op % 2 ? Tp(Object(gp), !0).forEach((function(op) {
-           Op(pp, op, gp[op])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Tp(Object(gp)).forEach((function(op) {
-           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
-         }))
-       }
-       return pp
+       let {
+         name: JD,
+         src: FD,
+         onPick: sD
+       } = DD;
+       const [UD, xD] = (0, kD.useState)(!1);
+       return (0, RD.jsxs)(eD.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, cD.g)(sD, "pointerup"),
+         children: [(0, RD.jsx)("span", {
+           className: "MapAddPickerMapImage",
+           children: !UD && (0, RD.jsx)("img", {
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19525-L19543` → after: `L890-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L890-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L890-L908) · [Before (L19525-L19543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19525-L19543)

```diff
-     function Op(pp, op, gp) {
-       return (op = function(pp) {
-         var op = function(pp, op) {
-           if ("object" != Zp(pp) || !pp) return pp;
-           var gp = pp[Symbol.toPrimitive];
-           if (void 0 !== gp) {
-             var Tp = gp.call(pp, op || "default");
-             if ("object" != Zp(Tp)) return Tp;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === op ? String : Number)(pp)
-         }(pp, "string");
-         return "symbol" == Zp(op) ? op : op + ""
-       }(op)) in pp ? Object.defineProperty(pp, op, {
-         value: gp,
-         enumerable: !0,
- ... (3 more removed lines; see GitHub link above)
+     function WD(DD) {
+       var JD;
+       let {
+         addedBy: FD
+       } = DD;
+       const {
+         t: kD
+       } = (0, ID.I)(), sD = null === (JD = (0, qD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.name, UD = sD ? kD("mapPick:addedBy", {
+         player: (0, ND.f)(sD, YD.gameBridge.latest("hiddenPlayerNames"))
+       }) : kD("mapPick:addedTag");
+       return (0, RD.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, RD.jsx)(uD.e, {
+           name: "plus"
+         }), (0, RD.jsx)("span", {
+           className: "MapVoteCardAddedText",
+ ... (3 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19545-L19574` → after: `L910-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L910-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L910-L1015) · [Before (L19545-L19574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19545-L19574)

```diff
-     var Dp = Math.PI / 180,
-       ap = function(pp) {
-         return 180 * pp / Math.PI
-       },
-       Bp = function(pp, op, gp, Zp) {
-         return {
-           x: pp + Math.cos(-Dp * Zp) * gp,
-           y: op + Math.sin(-Dp * Zp) * gp
-         }
-       },
-       Ip = function(pp, op) {
-         var gp = pp.x,
-           Zp = pp.y,
-           Tp = op.cx,
-           zp = op.cy,
-           Op = function(pp, op) {
- ... (14 more removed lines; see GitHub link above)
+     var AD = FD(4261),
+       DJ = FD(2836),
+       JJ = FD(6152),
+       FJ = FD(1377),
+       kJ = FD(22);
+     const sJ = 4,
+       UJ = 1e3,
+       xJ = [".LobbyStatus"],
+       dJ = [...xJ, ".ChatIconWrapper", ".ChatInputWrapper"],
+       uJ = [...dJ, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       pJ = [".BottomMiddleElements > *", "#clientGameHud-bottom > *", ".MiddleTextBottom .MiddleText", ".ControlsTutorialDiv"],
+       zJ = [...pJ, ".HotBarContainer.Touch .TouchInventoryKey"];
+     const jJ = "mapVoteStrip",
+       tJ = 8;
+ 
+     function eJ() {
+ ... (90 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19576-L19625` → after: `L1017-L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1017-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1017-L1022) · [Before (L19576-L19625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19576-L19625)

```diff
-         var Dp = (gp - Tp) / Op,
-           Bp = Math.acos(Dp);
-         return Zp > zp && (Bp = 2 * Math.PI - Bp), {
-           radius: Op,
-           angle: ap(Bp),
-           angleInRadian: Bp
-         }
-       },
-       lp = function(pp, op) {
-         var gp = op.startAngle,
-           Zp = op.endAngle,
-           Tp = Math.floor(gp / 360),
-           zp = Math.floor(Zp / 360);
-         return pp + 360 * Math.min(Tp, zp)
-       },
-       bp = function(pp, op) {
- ... (34 more removed lines; see GitHub link above)
+         return window.addEventListener("pointerdown", DD, {
+           capture: !0
+         }), () => {
+           window.removeEventListener("pointerdown", DD, {
+             capture: !0
+           })
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19627-L19679` → after: `L1024-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1024-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1024-L1136) · [Before (L19627-L19679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19627-L19679)

```diff
-         return bp ? zp(zp({}, op), {}, {
-           radius: Op,
-           angle: lp(ip, op)
-         }) : null
-       }
-   },
-   8053: (pp, op, gp) => {
-     gp.d(op, {
-       B: () => cp,
-       C: () => Lp,
-       d: () => Xp,
-       h: () => sp,
-       k: () => Jp,
-       n: () => Rp,
-       q: () => Gp,
-       t: () => np,
- ... (37 more removed lines; see GitHub link above)
+       }), [nJ, VD]);
+       const qJ = aD && !WD;
+       (0, kD.useEffect)((() => {
+         qJ && (0, jD.f)()
+       }), [qJ]);
+       const IJ = null !== (JD = null !== (FD = OD.pending) && void 0 !== FD ? FD : null === (sD = LD.find((DD => DD[6]))) || void 0 === sD ? void 0 : sD[0]) && void 0 !== JD ? JD : null,
+         cJ = null !== (tD = null === (yD = LD.find((DD => DD[0] === IJ))) || void 0 === yD ? void 0 : yD[1]) && void 0 !== tD ? tD : null;
+       return WD ? null : OD.hidden ? (0, RD.jsx)(dD.c, {
+         children: (0, RD.jsxs)(eD.e, {
+           as: "button",
+           level: 3,
+           surface: "hud",
+           type: "button",
+           className: "MapVoteChip",
+           "data-over-keys": "",
+           ...(0, cD.g)((() => {
+ ... (97 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19683-L19725` → after: `L1140-L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1140-L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1140-L1223) · [Before (L19683-L19725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19683-L19725)

```diff
-       return vp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
-         return typeof pp
-       } : function(pp) {
-         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
-       }, vp(pp)
-     }
-     var Sp = {
-         click: "onClick",
-         mousedown: "onMouseDown",
-         mouseup: "onMouseUp",
-         mouseover: "onMouseOver",
-         mousemove: "onMouseMove",
-         mouseout: "onMouseOut",
-         mouseenter: "onMouseEnter",
-         mouseleave: "onMouseLeave",
-         touchcancel: "onTouchCancel",
- ... (27 more removed lines; see GitHub link above)
+       let {
+         map: JD,
+         chance: FD,
+         mine: sD,
+         onVote: xD,
+         showHeads: dD,
+         imageDir: pD,
+         mutationLabel: zD,
+         addShown: jD
+       } = DD;
+       const {
+         t: yD
+       } = (0, ID.I)(), [hD, rD, GD, , BD, , , LD, SD, fD] = JD, [nD, qD] = (0, kD.useState)(!1);
+       return (0, RD.jsxs)(eD.e, {
+         as: "button",
+         level: 2,
+ ... (68 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19728-L19751` → after: `L1226-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1226-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1226-L1233) · [Before (L19728-L19751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19728-L19751)

```diff
-     function Jp(pp, op) {
-       var gp = sp(pp, op);
-       return gp && gp[0]
-     }
-     var Lp = function(pp) {
-         if (!pp || !pp.props) return !1;
-         var op = pp.props,
-           gp = op.width,
-           Zp = op.height;
-         return !(!(0, Cp.u)(gp) || gp <= 0 || !(0, Cp.u)(Zp) || Zp <= 0)
-       },
-       kp = ["a", "altGlyph", "altGlyphDef", "altGlyphItem", "animate", "animateColor", "animateMotion", "animateTransform", "circle", "clipPath", "color-profile", "cursor", "defs", "desc", "ellipse", "feBlend", "feColormatrix", "feComponentTransfer", "feComposite", "feConvolveMat … [truncated]
-       Mp = function(pp) {
-         return pp && pp.type && ap()(pp.type) && kp.indexOf(pp.type) >= 0
-       },
-       np = function(pp) {
- ... (8 more removed lines; see GitHub link above)
+     function rJ(DD) {
+       let {
+         voters: JD
+       } = DD;
+       const FD = (0, qD.l)("players");
+       return (0, RD.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: JD.slice(0, tJ).map((DD => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19753-L19818` → after: `L1235-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1235-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1235-L1240) · [Before (L19753-L19818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19753-L19818)

```diff
-           (function(pp, op, gp, Zp) {
-             var Tp, zp = null !== (Tp = null === Up.i || void 0 === Up.i ? void 0 : Up.i[Zp]) && void 0 !== Tp ? Tp : [];
-             return op.startsWith("data-") || !Ip()(pp) && (Zp && zp.includes(op) || Up.m.includes(op)) || gp && Up.e.includes(op)
-           })(null === (zp = Zp) || void 0 === zp ? void 0 : zp[pp], pp, op, gp) && (Tp[pp] = Zp[pp])
-         })), Tp
-       },
-       mp = function pp(op, gp) {
-         if (op === gp) return !0;
-         var Zp = jp.Children.count(op);
-         if (Zp !== jp.Children.count(gp)) return !1;
-         if (0 === Zp) return !0;
-         if (1 === Zp) return Wp(Array.isArray(op) ? op[0] : op, Array.isArray(gp) ? gp[0] : gp);
-         for (var Tp = 0; Tp < Zp; Tp++) {
-           var zp = op[Tp],
-             Op = gp[Tp];
-           if (Array.isArray(zp) || Array.isArray(Op)) {
- ... (50 more removed lines; see GitHub link above)
+           const kD = null === (JD = FD.byId[DD]) || void 0 === JD ? void 0 : JD.cosmetics;
+           return kD && (0, RD.jsx)(yD.b, {
+             cosmetics: kD
+           }, DD)
+         }))
+       })
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19824` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1243) · [Before (L19824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19824)

```diff
-   8824: (pp, op, gp) => {
+   66332: (DD, JD, FD) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19826` → after: `L1245-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1245-L1247) · [Before (L19826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19826)

```diff
-       c: () => Ip
+       j: () => eD,
+       e: () => hD,
+       f: () => yD
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19828-L19830` → after: `L1249-L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1249-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1249-L1258) · [Before (L19828-L19830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19828-L19830)

```diff
-     var Zp = gp(8663),
-       Tp = gp(8758),
-       zp = gp(8053);
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1788),
+       xD = FD(1530),
+       dD = FD(1862),
+       uD = FD(6738),
+       pD = FD(7663),
+       zD = FD(4181),
+       jD = FD(66335),
+       tD = FD(1349);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19833-L19848` → after: `L1261-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1261-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1261-L1305) · [Before (L19833-L19848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19833-L19848)

```diff
-       return Op = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
-         return typeof pp
-       } : function(pp) {
-         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
-       }, Op(pp)
-     }
- 
-     function Dp(pp, op) {
-       var gp = Object.keys(pp);
-       if (Object.getOwnPropertySymbols) {
-         var Zp = Object.getOwnPropertySymbols(pp);
-         op && (Zp = Zp.filter((function(op) {
-           return Object.getOwnPropertyDescriptor(pp, op).enumerable
-         }))), gp.push.apply(gp, Zp)
-       }
-       return gp
+       let {
+         titleId: JD,
+         title: FD,
+         meta: kD,
+         leading: pD,
+         className: jD,
+         children: eD,
+         footer: yD
+       } = DD;
+       return (0, tD.jsx)(uD.d, {
+         close: zD.m,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, tD.jsxs)(xD.e, {
+           as: "section",
+           level: 3,
+ ... (29 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19852-L19860` → after: `L1309-L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1309-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1309-L1337) · [Before (L19852-L19860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19852-L19860)

```diff
-       for (var op = 1; op < arguments.length; op++) {
-         var gp = null != arguments[op] ? arguments[op] : {};
-         op % 2 ? Dp(Object(gp), !0).forEach((function(op) {
-           Bp(pp, op, gp[op])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(pp, Object.getOwnPropertyDescriptors(gp)) : Dp(Object(gp)).forEach((function(op) {
-           Object.defineProperty(pp, op, Object.getOwnPropertyDescriptor(gp, op))
-         }))
-       }
-       return pp
+       let {
+         columns: JD,
+         teamStyle: FD,
+         rows: kD,
+         getRowKey: UD,
+         renderRow: dD,
+         className: uD,
+         card: zD = !1
+       } = DD;
+       const jD = (0, tD.jsx)(pD.b, {
+         className: sD()("MatchBoardTable", {
+           Team: void 0 !== FD
+         }),
+         columns: JD,
+         rows: kD,
+         getRowKey: UD,
+ ... (13 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19863-L19921` → after: `L1340-L1372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1340-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1340-L1372) · [Before (L19863-L19921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19863-L19921)

```diff
-     function Bp(pp, op, gp) {
-       return (op = function(pp) {
-         var op = function(pp, op) {
-           if ("object" != Op(pp) || !pp) return pp;
-           var gp = pp[Symbol.toPrimitive];
-           if (void 0 !== gp) {
-             var Zp = gp.call(pp, op || "default");
-             if ("object" != Op(Zp)) return Zp;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return ("string" === op ? String : Number)(pp)
-         }(pp, "string");
-         return "symbol" == Op(op) ? op : op + ""
-       }(op)) in pp ? Object.defineProperty(pp, op, {
-         value: gp,
-         enumerable: !0,
- ... (43 more removed lines; see GitHub link above)
+     function hD(DD) {
+       let {
+         playerId: JD,
+         name: FD,
+         mine: kD,
+         dead: UD,
+         values: xD,
+         lead: dD,
+         note: uD,
+         style: pD
+       } = DD;
+       return (0, tD.jsxs)("tr", {
+         className: sD()({
+           Mine: kD,
+           Dead: UD
+         }),
+ ... (17 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19925` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1376) · [Before (L19925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19925)

```diff
-   8605: (pp, op, gp) => {
+   66411: (DD, JD, FD) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19927` → after: `L1378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1378) · [Before (L19927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19927)

```diff
-       b: () => Dp
+       d: () => pD
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19929` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1380) · [Before (L19929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19929)

```diff
-     var Zp = gp(8610),
+     var kD = FD(1319),
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19931-L19932` → after: `L1382-L1385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1382-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1382-L1385) · [Before (L19931-L19932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19931-L19932)

```diff
-       zp = gp(7889),
-       Op = gp.n(zp);
+       UD = FD(1788),
+       xD = FD(1349);
+     const dD = 19,
+       uD = 2 * Math.PI * dD;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19934-L19935` → after: `L1387-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1387-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1387-L1418) · [Before (L19934-L19935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19934-L19935)

```diff
-     function Dp(pp, op, gp) {
-       return !0 === op ? Tp()(pp, gp) : Op()(op) ? Tp()(pp, op) : pp
+     function pD(DD) {
+       let {
+         secondsLeft: JD,
+         totalSeconds: FD,
+         done: kD,
+         className: pD
+       } = DD;
+       const zD = FD > 0 ? Math.min(1, JD / FD) : 0;
+       return (0, xD.jsxs)("div", {
+         className: sD()("MatchCountdownRing", pD),
+         children: [(0, xD.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, xD.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+ ... (16 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19938` → after: `L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1421) · [Before (L19938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19938)

```diff
-   8082: (pp, op, gp) => {
+   66403: (DD, JD, FD) => {
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19940-L19944` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1423) · [Before (L19940-L19944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19940-L19944)

```diff
-       e: () => Ip,
-       i: () => Bp,
-       m: () => Dp,
-       n: () => lp,
-       q: () => bp
+       b: () => uD
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19946-L19948` → after: `L1425-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1425-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1425-L1429) · [Before (L19946-L19948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19946-L19948)

```diff
-     var Zp = gp(64),
-       Tp = gp(7701),
-       zp = gp.n(Tp);
+     var kD = FD(1788),
+       sD = FD(1530),
+       UD = FD(66411),
+       xD = FD(66335),
+       dD = FD(1349);
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19951-L19972` → after: `L1432-L1446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1432-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1432-L1446) · [Before (L19951-L19972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19951-L19972)

```diff
-       return Op = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
-         return typeof pp
-       } : function(pp) {
-         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
-       }, Op(pp)
-     }
-     var Dp = ["aria-activedescendant", "aria-atomic", "aria-autocomplete", "aria-busy", "aria-checked", "aria-colcount", "aria-colindex", "aria-colspan", "aria-controls", "aria-current", "aria-describedby", "aria-details", "aria-disabled", "aria-errormessage", "aria-expanded", "a … [truncated]
-       ap = ["points", "pathLength"],
-       Bp = {
-         svg: ["viewBox", "children"],
-         polygon: ap,
-         polyline: ap
-       },
-       Ip = ["dangerouslySetInnerHTML", "onCopy", "onCopyCapture", "onCut", "onCutCapture", "onPaste", "onPasteCapture", "onCompositionEnd", "onCompositionEndCapture", "onCompositionStart", "onCompositionStartCapture", "onCompositionUpdate", "onCompositionUpdateCapture", "onFocus" … [truncated]
-       lp = function(pp, op) {
-         if (!pp || "function" === typeof pp || "boolean" === typeof pp) return null;
- ... (6 more removed lines; see GitHub link above)
+       let {
+         killerId: JD,
+         eyebrow: FD,
+         title: uD,
+         detail: pD,
+         state: zD
+       } = DD;
+       return (0, dD.jsxs)(sD.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== JD && (0, dD.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, dD.jsx)(xD.c, {
+             playerId: JD
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L19974-L20059` → after: `L1448-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1448-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1448-L1470) · [Before (L19974-L20059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L19974-L20059)

```diff
-         })), Tp
-       },
-       bp = function(pp, op, gp) {
-         if (!zp()(pp) || "object" !== Op(pp)) return null;
-         var Zp = null;
-         return Object.keys(pp).forEach((function(Tp) {
-           var zp = pp[Tp];
-           Ip.includes(Tp) && "function" === typeof zp && (Zp || (Zp = {}), Zp[Tp] = function(pp, op, gp) {
-             return function(Zp) {
-               return pp(op, gp, Zp), null
-             }
-           }(zp, op, gp))
-         })), Zp
-       }
-   },
-   8067: (pp, op) => {
- ... (70 more removed lines; see GitHub link above)
+         }), null === JD && (0, dD.jsx)("div", {
+           className: "MatchDeathHead MatchDeathSkull",
+           children: (0, dD.jsx)(kD.e, {
+             name: "skull"
+           })
+         }), (0, dD.jsxs)("div", {
+           className: "MatchDeathWho",
+           children: [FD && (0, dD.jsx)("div", {
+             className: "MatchDeathEyebrow SmallTextBold",
+             children: FD
+           }), (0, dD.jsx)("div", {
+             className: "MatchDeathName FullyFancyText",
+             children: uD
+           }), pD && (0, dD.jsx)("div", {
+             className: "MatchDeathDetail SmallTextBold",
+             children: pD
+ ... (7 more added lines; see GitHub link above)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20062` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1473) · [Before (L20062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20062)

```diff
-   8761: (pp, op, gp) => {
+   66335: (DD, JD, FD) => {
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20064-L20065` → after: `L1475-L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1475-L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1475-L1480) · [Before (L20064-L20065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20064-L20065)

```diff
-       b: () => zp,
-       f: () => Dp
+       c: () => tD,
+       d: () => rD,
+       h: () => hD,
+       i: () => eD,
+       k: () => yD,
+       n: () => jD
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20067-L20068` → after: `L1482-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1482-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1482-L1489) · [Before (L20067-L20068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20067-L20068)

```diff
-     var Zp = gp(8770),
-       Tp = gp(8774);
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(2772),
+       dD = FD(4108),
+       uD = FD(1530),
+       pD = FD(1508),
+       zD = FD(1349);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20071-L20118` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1492-L1493) · [Before (L20071-L20118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20071-L20118)

```diff
-       var pp, op, gp = (0, Tp.b)().unknown(void 0),
-         Op = gp.domain,
-         Dp = gp.range,
-         ap = 0,
-         Bp = 1,
-         Ip = !1,
-         lp = 0,
-         bp = 0,
-         jp = .5;
- 
-       function qp() {
-         var gp = Op().length,
-           Zp = Bp < ap,
-           Tp = Zp ? Bp : ap,
-           zp = Zp ? ap : Bp;
-         pp = (zp - Tp) / Math.max(1, gp - lp + 2 * bp), Ip && (pp = Math.floor(pp)), Tp += (zp - Tp - pp * (gp - lp)) * jp, op = pp * (1 - lp), Ip && (Tp = Math.round(Tp), op = Math.round(op));
- ... (32 more removed lines; see GitHub link above)
+       const DD = (0, xD.l)("hiddenPlayerNames");
+       return (0, kD.useCallback)((JD => "" === JD ? "" : (0, pD.f)(JD, DD)), [DD])
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20122-L20125` → after: `L1497-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1497-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1497-L1504) · [Before (L20122-L20125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20122-L20125)

```diff
-       var op = pp.copy;
-       return pp.padding = pp.paddingOuter, delete pp.paddingInner, delete pp.paddingOuter, pp.copy = function() {
-         return Op(op())
-       }, pp
+       var JD;
+       let {
+         playerId: FD
+       } = DD;
+       const kD = null === (JD = (0, xD.l)("players").byId[FD]) || void 0 === JD ? void 0 : JD.cosmetics;
+       return (0, zD.jsx)(dD.b, {
+         cosmetics: null !== kD && void 0 !== kD ? kD : {}
+       })
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20129` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1508) · [Before (L20129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20129)

```diff
-       return Op(zp.apply(null, arguments).paddingInner(1))
+       return (0, xD.h)("players", (DD => DD.localId))
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20131-L20143` → after: `L1510-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1510-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1510-L1512) · [Before (L20131-L20143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20131-L20143)

```diff
-   },
-   8770: (pp, op, gp) => {
-     function Zp(pp, op) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           this.range(pp);
-           break;
-         default:
-           this.range(op).domain(pp)
-       }
-       return this
+ 
+     function yD() {
+       return (0, xD.h)("connectedGame", (DD => DD.replay))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20146-L20156` → after: `L1515-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1515-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1515-L1546) · [Before (L20146-L20156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20146-L20156)

```diff
-     function Tp(pp, op) {
-       switch (arguments.length) {
-         case 0:
-           break;
-         case 1:
-           "function" === typeof pp ? this.interpolator(pp) : this.range(pp);
-           break;
-         default:
-           this.domain(pp), "function" === typeof op ? this.interpolator(op) : this.range(op)
-       }
-       return this
+     function hD(DD) {
+       let {
+         icon: JD,
+         value: FD,
+         label: kD,
+         gold: sD = !1,
+         surface: xD
+       } = DD;
+       return (0, zD.jsxs)(uD.e, {
+         level: 2,
+         surface: xD,
+         className: "MatchStat",
+         children: [(0, zD.jsxs)("b", {
+           className: UD()("FullyFancyText", {
+             Gold: sD
+           }),
+ ... (16 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20159-L20161` → after: `L1551-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1551-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1551-L1564) · [Before (L20159-L20161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20159-L20161)

```diff
-       c: () => Tp,
-       d: () => Zp
-     })
+       e: () => UD
+     });
+     var kD = FD(66),
+       sD = FD(4181);
+ 
+     function UD(DD) {
+       (0, kD.useEffect)((() => {
+         if (!DD) return;
+         const JD = (0, sD.E)(sD.B);
+         return () => {
+           JD(), (0, sD.k)()
+         }
+       }), [DD])
+     }
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20163` → after: `L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1566) · [Before (L20163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20163)

```diff
-   8774: (pp, op, gp) => {
+   66392: (DD, JD, FD) => {
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20166` → after: `L1569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1569) · [Before (L20166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20166)

```diff
-       f: () => Bp
+       d: () => xD
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20168-L20194` → after: `L1571-L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1571-L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1571-L1572) · [Before (L20168-L20194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20168-L20194)

```diff
-     class Zp extends Map {
-       constructor(pp) {
-         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp;
-         if (super(), Object.defineProperties(this, {
-             _intern: {
-               value: new Map
-             },
-             _key: {
-               value: op
-             }
-           }), null != pp)
-           for (const [gp, Zp] of pp) this.set(gp, Zp)
-       }
-       get(pp) {
-         return super.get(Tp(this, pp))
-       }
- ... (11 more removed lines; see GitHub link above)
+     var kD = FD(66);
+     const sD = 3e3;
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20197-L20202` → after: `L1575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1575) · [Before (L20197-L20202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20197-L20202)

```diff
-       let {
-         _intern: gp,
-         _key: Zp
-       } = pp;
-       const Tp = Zp(op);
-       return gp.has(Tp) ? gp.get(Tp) : op
+       return DD >= JD - sD
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20206-L20211` → after: `L1579-L1587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1579-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1579-L1587) · [Before (L20206-L20211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20206-L20211)

```diff
-       let {
-         _intern: gp,
-         _key: Zp
-       } = pp;
-       const Tp = Zp(op);
-       return gp.has(Tp) ? gp.get(Tp) : (gp.set(Tp, op), op)
+       var FD;
+       const sD = (0, kD.useRef)(performance.now()),
+         xD = (0, kD.useRef)(JD);
+       !JD && xD.current && (sD.current = performance.now()), xD.current = JD;
+       const dD = (0, kD.useRef)(null);
+       return DD && UD(DD.at, sD.current) && (dD.current = {
+         diedAt: sD.current,
+         wire: DD.wire
+       }), (null === (FD = dD.current) || void 0 === FD ? void 0 : FD.diedAt) === sD.current ? dD.current.wire : null
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20215-L20224` → after: `L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1602) · [Before (L20215-L20224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20215-L20224)

```diff
-       let {
-         _intern: gp,
-         _key: Zp
-       } = pp;
-       const Tp = Zp(op);
-       return gp.has(Tp) && (op = gp.get(Tp), gp.delete(Tp)), op
-     }
- 
-     function Dp(pp) {
-       return null !== pp && "object" === typeof pp ? pp.valueOf() : pp
+       (0, kD.e)(null === JD ? null : DD, JD, sD)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20226-L20233` → after: `L1604-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1604-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1604-L1612) · [Before (L20226-L20233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20226-L20233)

```diff
-     var ap = gp(8770);
-     const Bp = Symbol("implicit");
- 
-     function Ip() {
-       var pp = new Zp,
-         op = [],
-         gp = [],
-         Tp = Bp;
+   },
+   66364: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => dD
+     });
+     var kD = FD(66),
+       sD = FD(39071),
+       UD = FD(22),
+       xD = FD(2481);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20235-L20239` → after: `L1614-L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1614-L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1614-L1651) · [Before (L20235-L20239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20235-L20239)

```diff
-       function zp(Zp) {
-         let zp = pp.get(Zp);
-         if (void 0 === zp) {
-           if (Tp !== Bp) return Tp;
-           pp.set(Zp, zp = op.push(Zp) - 1)
+     function dD(DD, JD, FD, dD) {
+       const uD = (0, kD.useRef)(dD);
+       uD.current = dD, (0, kD.useLayoutEffect)((() => {
+         if (!DD) return;
+         const {
+           offsetVar: JD,
+           gapRem: kD,
+           find: dD,
+           watch: pD
+         } = FD, zD = DD => {
+           const FD = null === DD ? "" : `${DD}px`;
+           document.body.style.getPropertyValue(JD) !== FD && (document.body.style.setProperty(JD, FD), UD.h.zj(sD.e))
+         }, jD = new ResizeObserver((() => {
+           eD()
+         }));
+         jD.observe(DD);
+ ... (22 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20241-L20254` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1653) · [Before (L20241-L20254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20241-L20254)

```diff
-         return gp[zp % gp.length]
-       }
-       return zp.domain = function(gp) {
-         if (!arguments.length) return op.slice();
-         op = [], pp = new Zp;
-         for (const Zp of gp) pp.has(Zp) || pp.set(Zp, op.push(Zp) - 1);
-         return zp
-       }, zp.range = function(pp) {
-         return arguments.length ? (gp = Array.from(pp), zp) : gp.slice()
-       }, zp.unknown = function(pp) {
-         return arguments.length ? (Tp = pp, zp) : Tp
-       }, zp.copy = function() {
-         return Ip(op, gp).unknown(Tp)
-       }, ap.d.apply(zp, arguments), zp
+       }), [DD, JD, FD])
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20257` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1656) · [Before (L20257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20257)

```diff
-   8828: (pp, op, gp) => {
+   66389: (DD, JD, FD) => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20259` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1658) · [Before (L20259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20259)

```diff
-       b: () => Zp
+       d: () => sD
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20261` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1660) · [Before (L20261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20261)

```diff
-     Array.prototype.slice;
+     var kD = FD(66);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20264-L20271` → after: `L1663-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1663-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1663-L1671) · [Before (L20264-L20271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20264-L20271)

```diff
-       return "object" === typeof pp && "length" in pp ? pp : Array.from(pp)
-     }
-   },
-   8722: (pp, op, gp) => {
-     function Zp(pp) {
-       return function() {
-         return pp
-       }
+       const [JD, FD] = (0, kD.useReducer)((DD => DD + 1), 0);
+       (0, kD.useEffect)((() => {
+         const JD = DD - performance.now();
+         if (0 === DD || JD <= 0) return;
+         const kD = window.setTimeout(FD, Math.ceil(JD));
+         return () => {
+           window.clearTimeout(kD)
+         }
+       }), [DD, JD])
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20277` → after: `L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1674) · [Before (L20277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20277)

```diff
-   8725: (pp, op, gp) => {
+   66356: (DD, JD, FD) => {
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20281-L20284` → after: `L1678-L1688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1678-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1678-L1688) · [Before (L20281-L20284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20281-L20284)

```diff
-     const Zp = Math.PI,
-       Tp = 2 * Zp,
-       zp = 1e-6,
-       Op = Tp - zp;
+     var kD = FD(39071),
+       sD = FD(66364);
+     const UD = {
+       offsetVar: "--clientGameToastsOffset",
+       gapRem: .6,
+       find: DD => {
+         const JD = document.querySelector(kD.h);
+         return JD && (0, kD.z)(JD, DD) ? JD : null
+       },
+       watch: kD.h
+     };
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20286-L20288` → after: `L1690-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1690-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1690-L1693) · [Before (L20286-L20288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20286-L20288)

```diff
-     function Dp(pp) {
-       this._ += pp[0];
-       for (let op = 1, gp = pp.length; op < gp; ++op) this._ += arguments[op] + pp[op]
+     function xD(DD, JD, FD) {
+       (0, sD.e)(DD, JD, UD, FD && (DD => {
+         FD(null !== DD && (0, kD.C)(DD.part, DD.rect))
+       }))
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20291-L20301` → after: `L1703-L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1703-L1704) · [Before (L20291-L20301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20291-L20301)

```diff
-       constructor(pp) {
-         this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = null == pp ? Dp : function(pp) {
-           let op = Math.floor(pp);
-           if (!(op >= 0)) throw new Error(`invalid digits: ${pp}`);
-           if (op > 15) return Dp;
-           const gp = 10 ** op;
-           return function(pp) {
-             this._ += pp[0];
-             for (let op = 1, Zp = pp.length; op < Zp; ++op) this._ += Math.round(arguments[op] * gp) / gp + pp[op]
-           }
-         }(pp)
+       constructor() {
+         this.value = null, this.listeners = new Set
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20303-L20341` → after: `L1706-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1706-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1706-L1710) · [Before (L20303-L20341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20303-L20341)

```diff
-       moveTo(pp, op) {
-         this._append`M${this._x0=this._x1=+pp},${this._y0=this._y1=+op}`
-       }
-       closePath() {
-         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
-       }
-       lineTo(pp, op) {
-         this._append`L${this._x1=+pp},${this._y1=+op}`
-       }
-       quadraticCurveTo(pp, op, gp, Zp) {
-         this._append`Q${+pp},${+op},${this._x1=+gp},${this._y1=+Zp}`
-       }
-       bezierCurveTo(pp, op, gp, Zp, Tp, zp) {
-         this._append`C${+pp},${+op},${+gp},${+Zp},${this._x1=+Tp},${this._y1=+zp}`
-       }
-       arcTo(pp, op, gp, Tp, Op) {
- ... (23 more removed lines; see GitHub link above)
+       set(DD) {
+         if (DD !== this.value) {
+           this.value = DD;
+           for (const DD of this.listeners) DD()
+         }
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20343-L20351` → after: `L1712-L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1712-L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1712-L1715) · [Before (L20343-L20351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20343-L20351)

```diff
-       arc(pp, op, gp, Dp, ap, Bp) {
-         if (pp = +pp, op = +op, Bp = !!Bp, (gp = +gp) < 0) throw new Error(`negative radius: ${gp}`);
-         let Ip = gp * Math.cos(Dp),
-           lp = gp * Math.sin(Dp),
-           bp = pp + Ip,
-           jp = op + lp,
-           qp = 1 ^ Bp,
-           Cp = Bp ? Dp - ap : ap - Dp;
-         null === this._x1 ? this._append`M${bp},${jp}` : (Math.abs(this._x1 - bp) > zp || Math.abs(this._y1 - jp) > zp) && this._append`L${bp},${jp}`, gp && (Cp < 0 && (Cp = Cp % Tp + Tp), Cp > Op ? this._append`A${gp},${gp},0,1,${qp},${pp-Ip},${op-lp}A${gp},${gp},0,1,${qp},${thi … [truncated]
+       claim(DD) {
+         return this.set(DD), () => {
+           this.value === DD && this.set(null)
+         }
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20353-L20354` → after: `L1717-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1717-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1717-L1718) · [Before (L20353-L20354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20353-L20354)

```diff
-       rect(pp, op, gp, Zp) {
-         this._append`M${this._x0=this._x1=+pp},${this._y0=this._y1=+op}h${gp=+gp}v${+Zp}h${-gp}Z`
+       get() {
+         return this.value
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20356-L20357` → after: `L1720-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1720-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1720-L1723) · [Before (L20356-L20357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20356-L20357)

```diff
-       toString() {
-         return this._
+       subscribe(DD) {
+         return this.listeners.add(DD), () => {
+           this.listeners.delete(DD)
+         }
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20362-L20372` → after: `L1728-L1731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1728-L1731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1728-L1731) · [Before (L20362-L20372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20362-L20372)

```diff
-       let op = 3;
-       return pp.digits = function(gp) {
-         if (!arguments.length) return op;
-         if (null == gp) op = null;
-         else {
-           const pp = Math.floor(gp);
-           if (!(pp >= 0)) throw new RangeError(`invalid digits: ${gp}`);
-           op = pp
-         }
-         return pp
-       }, () => new ap(op)
+       const [JD, FD] = (0, kD.useState)((() => DD.get()));
+       return (0, kD.useEffect)((() => (FD(DD.get()), DD.subscribe((() => {
+         FD(DD.get())
+       })))), [DD]), JD
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20376` → after: `L1734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1734) · [Before (L20376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20376)

```diff
-   8574: (pp, op, gp) => {
+   66328: (DD, JD, FD) => {
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20378` → after: `L1736-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1736-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1736-L1740) · [Before (L20378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20378)

```diff
-       c: () => zp
+       c: () => dD,
+       f: () => UD,
+       i: () => xD,
+       l: () => kD,
+       n: () => sD
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20380-L20381` → after: `L1742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1742) · [Before (L20380-L20381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20380-L20381)

```diff
-     var Zp = !0,
-       Tp = "Invariant failed";
+     const kD = "lobbyMapVote";
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L20384-L20389` → after: `L1745-L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L1745-L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/146.js#L1745-L1746) · [Before (L20384-L20389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/146.js#L20384-L20389)

```diff
-       if (!pp) {
-         if (Zp) throw new Error(Tp);
-         var gp = "function" === typeof op ? op() : op,
-           zp = gp ? "".concat(Tp, ": ").concat(gp) : Tp;
-         throw new Error(zp)
-       }
+       const FD = DD.reduce(((DD, JD) => DD + JD[5]), 0);
+       return 0 === FD ? 0 === DD.length ? 0 : Math.round(100 / DD.length) : Math.round(DD[JD][5] / FD * 100)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L2)

```diff
- export const ids = [147, 711];
+ export const ids = [90, 147];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L5` → after: `L4-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L27) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L5)

```diff
-   7603: (pp, op, gp) => {
-     var Zp = gp(7610);
+   42408: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => BD,
+       d: () => qD,
+       e: () => nD,
+       f: () => GD,
+       j: () => fD
+     });
+     var kD = FD(66),
+       sD = FD(84),
+       UD = FD(3945),
+       xD = FD(41990),
+       dD = FD(12054),
+       uD = FD(2711),
+       pD = FD(4764),
+       zD = FD(1633),
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L7` → after: `L29-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L29-L31) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L7)

```diff
-     function Tp() {}
+     function LD() {
+       return null === uD.gameBridge.untilState("players") ? uD.gameBridge.latest("players") : null
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L9-L14` → after: `L33-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L33-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L33-L478) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L9-L14)

```diff
-     function zp() {}
-     zp.resetWarningCache = Tp, pp.exports = function() {
-       function pp(pp, op, gp, Tp, zp, Op) {
-         if (Op !== Zp) {
-           var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Dp.name = "Invariant Violation", Dp
+     function SD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LD();
+       if ("all" === DD || uD.gameBridge.latest("connectedGame").replay) return GD.map((DD => {
+         let [JD] = DD;
+         return JD
+       }));
+       if (null === JD) return [];
+       const FD = new Set;
+       for (const UD of JD.ids) {
+         var kD, sD;
+         FD.add(null === (kD = JD.byId[UD]) || void 0 === kD || null === (sD = kD.cosmetics) || void 0 === sD ? void 0 : sD.profileEffect)
+       }
+       return GD.flatMap((DD => {
+         let [JD] = DD;
+         return FD.has(JD) ? [JD] : []
+       }))
+ ... (430 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L18-L19` → after: `L626-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L626-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L626-L1010) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L18-L19)

```diff
-       function op() {
-         return pp
+     function cD() {
+       return (0, zD.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, zD.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
+     }
+     const CD = (0, sD.memo)((function() {
+       const {
+         t: DD
+       } = (0, qD.I)(), JD = (0, LD.l)(), [FD, kD] = (0, sD.useState)((() => !nD.h.getItem(ID))), UD = (0, sD.useRef)(0);
+ ... (369 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L21-L74` → after: `L1012-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1012-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L1012-L1555) · [Before (L21-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L21-L74)

```diff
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
-         elementType: pp,
-         instanceOf: op,
-         node: pp,
- ... (38 more removed lines; see GitHub link above)
+       const TD = null === (JD = VD) || void 0 === JD || null === (FD = JD.customAttributes) || void 0 === FD ? void 0 : FD.enchantmentTier,
+         iD = (0, OD.f)(VD),
+         {
+           displayedAmt: mD,
+           shown: ED
+         } = DJ(ZD, [pD, jD, tD]),
+         YD = cD && ED,
+         MD = void 0 !== BD && function(DD, JD) {
+           const {
+             enchantable: FD,
+             salvageable: kD
+           } = yD.gameBridge.latest("stationItems");
+           return "Enchanting Table" === DD ? !0 === FD[JD] : "Salvaging Table" === DD && !0 === kD[JD]
+         }(BD, cD);
+       return (0, zD.jsxs)("div", {
+         className: xD()("InvenItem", {
+ ... (528 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L76` → after: `L1557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L1557) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L76)

```diff
-               op(ap.Q)
+               sD || (null !== pD ? eD.h.zj(bJ.k, pD) : UD && jJ.d.openPage(lD.n.SHOP))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L78` → after: `L1559-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1559-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L1559-L1776) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L78)

```diff
-             children: pp("shaderPackListing:backToPacks")
+             showTouchTutorialPubSubId: "showShopTouchTutorial",
+             showRedDotPubSubId: "showShopIconRedDot",
+             goldDot: null !== (FD = null === uD || void 0 === uD ? void 0 : uD.goldDot) && void 0 !== FD ? FD : null,
+             touchIconPosition: "topleft"
+           })
+         })
+       }));
+ 
+     function lJ(DD) {
+       let {
+         player: JD
+       } = DD;
+       return JD.some((DD => null !== DD && PD.ed.includes(DD.name)))
+     }
+ 
+     function OJ(DD) {
+ ... (202 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L80-L87` → after: `L1778-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1778-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L1778-L1852) · [Before (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L80-L87)

```diff
-         }), (0, Bp.jsx)("h1", {
-           className: "ShaderPackPublishTitle",
-           children: pp("shaderPackListing:publishTitle")
-         }), (0, Bp.jsx)(Op.ShaderPackPublishForm, {
-           existing: null,
-           onPublished: pp => {
-             op((0, ap.T)(pp.packId), {
-               replace: !0
+         }
+       }), [JD]), (0, sD.useEffect)((() => {
+         const DD = kD - performance.now();
+         if (!JD || DD <= 0) return;
+         const FD = setTimeout((() => {
+           UD(0)
+         }), DD);
+         return () => {
+           clearTimeout(FD)
+         }
+       }), [JD, kD]), (0, sD.useLayoutEffect)((() => {
+         var DD;
+         const FD = jD.current,
+           kD = pD.current;
+         if (!JD || !FD || !kD) return void uD(null);
+         const sD = () => {
+ ... (59 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L89` → after: `L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/147.js#L1854) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/147.js#L89)

```diff
-           }
+           }, CF.g[JD])))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L4-L22) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   9348: (pp, op, gp) => {
+   41935: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => GD
+     });
+     var kD = FD(1530),
+       sD = FD(66),
+       UD = FD(84),
+       xD = FD(1447),
+       dD = FD(1319),
+       uD = FD.n(dD),
+       pD = FD(2481),
+       zD = FD(1788),
+       jD = FD(1536),
+       tD = FD(1902),
+       eD = FD(2192),
+       yD = FD(1896),
+ ... (3 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L6-L10` → after: `L24-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L24-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L24-L111) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L6-L10)

```diff
-       return Zp = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(pp) {
-         return typeof pp
-       } : function(pp) {
-         return pp && "function" == typeof Symbol && pp.constructor === Symbol && pp !== Symbol.prototype ? "symbol" : typeof pp
-       }, Zp(pp)
+       let {
+         className: JD,
+         triggerElementRef: FD,
+         options: dD
+       } = DD;
+       const {
+         t: GD
+       } = (0, xD.I)(), [BD, LD] = (0, sD.useState)(!1), [SD, fD] = (0, sD.useState)({
+         x: 0,
+         y: 0
+       }), nD = (0, sD.useRef)(null);
+       (0, sD.useEffect)((() => {
+         let DD = null;
+         const JD = JD => {
+             DD = {
+               x: JD.clientX,
+ ... (72 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L12-L35` → after: `L113-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L113-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L113-L126) · [Before (L12-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L12-L35)

```diff
-     Object.defineProperty(op, "__esModule", {
-       value: !0
-     }), op.default = void 0;
-     var Tp = lp(gp(1396)),
-       zp = function(pp, op) {
-         if (!op && pp && pp.__esModule) return pp;
-         if (null === pp || "object" !== Zp(pp) && "function" !== typeof pp) return {
-           default: pp
-         };
-         var gp = Ip(op);
-         if (gp && gp.has(pp)) return gp.get(pp);
-         var Tp = {},
-           zp = Object.defineProperty && Object.getOwnPropertyDescriptor;
-         for (var Op in pp)
-           if ("default" !== Op && Object.prototype.hasOwnProperty.call(pp, Op)) {
-             var Dp = zp ? Object.getOwnPropertyDescriptor(pp, Op) : null;
- ... (8 more removed lines; see GitHub link above)
+   },
+   41944: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => jD
+     });
+     var kD = FD(2742),
+       sD = FD(4173),
+       UD = FD(41951),
+       xD = FD(41959);
+     const dD = {
+       kick: "lobbyManageEntry:kicked",
+       ban: "lobbyManageEntry:banned",
+       unban: "lobbyManageEntry:unbanned"
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L37-L43` → after: `L128-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L128-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L128-L146) · [Before (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L37-L43)

```diff
-     function Ip(pp) {
-       if ("function" !== typeof WeakMap) return null;
-       var op = new WeakMap,
-         gp = new WeakMap;
-       return (Ip = function(pp) {
-         return pp ? gp : op
-       })(pp)
+     function uD(DD, JD) {
+       return async () => function(DD, JD, FD) {
+         return null === JD ? {
+           message: {
+             key: "lobbyManageEntry:noAnswer"
+           },
+           next: null
+         } : JD.ok ? {
+           message: {
+             key: dD[DD.type]
+           },
+           next: FD
+         } : {
+           message: {
+             fromServer: JD.message
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L47-L48` → after: `L150-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L150-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L150-L179) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L47-L48)

```diff
-       return pp && pp.__esModule ? pp : {
-         default: pp
+       return {
+         kind: "act",
+         icon: "gavel",
+         text: "lobbyManageEntry:ban",
+         destructive: !0,
+         confirm: "lobbyManageEntry:banConfirm",
+         analyticsClick: {
+           id: "lobby_manage.ban",
+           value: "profile_card"
+         },
+         run: uD({
+           type: "ban",
+           name: DD
+         }, (() => function(DD) {
+           return {
+             kind: "act",
+ ... (14 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L53-L77` → after: `L184-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L184-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L184-L279) · [Before (L53-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L53-L77)

```diff
-       var gp = "undefined" !== typeof Symbol && pp[Symbol.iterator] || pp["@@iterator"];
-       if (!gp) {
-         if (Array.isArray(pp) || (gp = function(pp, op) {
-             if (!pp) return;
-             if ("string" === typeof pp) return jp(pp, op);
-             var gp = Object.prototype.toString.call(pp).slice(8, -1);
-             "Object" === gp && pp.constructor && (gp = pp.constructor.name);
-             if ("Map" === gp || "Set" === gp) return Array.from(pp);
-             if ("Arguments" === gp || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(gp)) return jp(pp, op)
-           }(pp)) || op && pp && "number" === typeof pp.length) {
-           gp && (pp = gp);
-           var Zp = 0,
-             Tp = function() {};
-           return {
-             s: Tp,
-             n: function() {
- ... (9 more removed lines; see GitHub link above)
+       if (null === DD) return [];
+       const FD = [],
+         kD = function(DD, JD) {
+           var FD, kD;
+           return null !== (FD = null !== (kD = DD.here.find((DD => DD.name === JD))) && void 0 !== kD ? kD : DD.away.find((DD => DD.name === JD))) && void 0 !== FD ? FD : null
+         }(DD, JD);
+       var UD, dD;
+       null !== kD && void 0 !== kD && kD.can.kick && FD.push((UD = JD, dD = kD.can.ban, {
+         kind: "act",
+         icon: "person-falling-burst",
+         text: "lobbyManageEntry:kick",
+         destructive: !1,
+         confirm: null,
+         analyticsClick: {
+           id: "lobby_manage.kick",
+           value: "profile_card"
+ ... (80 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L79-L80` → after: `L281-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L281-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L281-L304) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L79-L80)

```diff
-             f: Tp
-           }
+             UD = (null !== (kD = this.pending.get(JD)) && void 0 !== kD ? kD : 1) - 1;
+           UD > 0 ? this.pending.set(JD, UD) : this.pending.delete(JD);
+           const xD = !sD.ok || sD.message.length > 0 ? sD.message : null === FD ? null : [FD];
+           return null !== xD && this.statuses.set(JD, {
+             ok: sD.ok,
+             text: xD,
+             until: Date.now() + 4e3
+           }), this.onChange(), sD
+         }))
+       }
+       show(DD, JD) {
+         this.statuses.set(DD, {
+           ...JD,
+           until: Date.now() + 4e3
+         }), this.onChange()
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L82` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L306) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L82)

```diff
-         throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+         return DD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L84-L102` → after: `L308-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L308-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L308-L312) · [Before (L84-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L84-L102)

```diff
-       var zp, Op = !0,
-         Dp = !1;
-       return {
-         s: function() {
-           gp = gp.call(pp)
-         },
-         n: function() {
-           var pp = gp.next();
-           return Op = pp.done, pp
-         },
-         e: function(pp) {
-           Dp = !0, zp = pp
-         },
-         f: function() {
-           try {
-             Op || null == gp.return || gp.return()
- ... (3 more removed lines; see GitHub link above)
+       statusOf(DD, JD) {
+         const FD = this.statuses.get(DD);
+         return !FD || FD.until <= JD ? null : {
+           ok: FD.ok,
+           text: FD.text
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L107-L110` → after: `L332-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L332-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L332-L336) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L107-L110)

```diff
-     function jp(pp, op) {
-       (null == op || op > pp.length) && (op = pp.length);
-       for (var gp = 0, Zp = new Array(op); gp < op; gp++) Zp[gp] = pp[gp];
-       return Zp
+     function sD(DD, JD, FD) {
+       const kD = DD.filter((DD => DD.name !== JD)),
+         sD = kD.filter((DD => "none" === DD.role)).sort(((DD, JD) => JD.at - DD.at)),
+         UD = kD.filter((DD => "none" !== DD.role)).sort(((DD, JD) => FD.indexOf(DD.role) - FD.indexOf(JD.role) || JD.at - DD.at));
+       return [...DD.some((DD => DD.name === JD)) && null !== JD ? [JD] : [], ...[...sD, ...UD].map((DD => DD.name))]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L114-L116` → after: `L340-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L340-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L340-L345) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L114-L116)

```diff
-       for (var gp = 0; gp < op.length; gp++) {
-         var Zp = op[gp];
-         Zp.enumerable = Zp.enumerable || !1, Zp.configurable = !0, "value" in Zp && (Zp.writable = !0), Object.defineProperty(pp, Zp.key, Zp)
+       const FD = DD.banned.map((DD => DD.name)),
+         kD = new Set(FD);
+       return {
+         here: sD(DD.here, JD, DD.roles.map((DD => DD.role))),
+         away: DD.away.filter((DD => !kD.has(DD.name))).map((DD => DD.name)),
+         banned: FD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L120-L123` → after: `L349-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L349-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L349-L361) · [Before (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L120-L123)

```diff
-     function Cp(pp, op) {
-       return Cp = Object.setPrototypeOf || function(pp, op) {
-         return pp.__proto__ = op, pp
-       }, Cp(pp, op)
+     function xD(DD, JD, FD) {
+       const kD = new Set([...DD.here, ...DD.away, ...DD.banned]),
+         sD = UD(JD, FD),
+         xD = JD => {
+           const FD = sD[JD].filter((DD => !kD.has(DD)));
+           for (const DD of FD) kD.add(DD);
+           return [...DD[JD], ...FD]
+         };
+       return {
+         here: xD("here"),
+         away: xD("away"),
+         banned: xD("banned")
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L126-L147` → after: `L364-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L364-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L364-L380) · [Before (L126-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L126-L147)

```diff
-     function ip(pp) {
-       var op = function() {
-         if ("undefined" === typeof Reflect || !Reflect.construct) return !1;
-         if (Reflect.construct.sham) return !1;
-         if ("function" === typeof Proxy) return !0;
-         try {
-           return Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], (function() {}))), !0
-         } catch (pp) {
-           return !1
-         }
-       }();
-       return function() {
-         var gp, Tp = rp(pp);
-         if (op) {
-           var zp = rp(this).constructor;
-           gp = Reflect.construct(Tp, arguments, zp)
- ... (6 more removed lines; see GitHub link above)
+     function dD(DD, JD) {
+       const FD = DD.here.find((DD => DD.name === JD));
+       if (FD) return {
+         section: "here",
+         player: FD
+       };
+       const kD = DD.banned.find((DD => DD.name === JD));
+       if (kD) return {
+         section: "banned",
+         bannedAt: kD.at
+       };
+       const sD = DD.away.find((DD => DD.name === JD));
+       return sD ? {
+         section: "away",
+         player: sD
+       } : {
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L152-L153` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L393-L394) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L152-L153)

```diff
-       if (void 0 === pp) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
-       return pp
+       const JD = DD.can.roles.filter((JD => "none" !== JD || "none" !== DD.role));
+       return JD.some((JD => JD !== DD.role)) ? JD : []
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L156-L159` → after: `L397-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L397-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L397-L413) · [Before (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L156-L159)

```diff
-     function rp(pp) {
-       return rp = Object.setPrototypeOf ? Object.getPrototypeOf : function(pp) {
-         return pp.__proto__ || Object.getPrototypeOf(pp)
-       }, rp(pp)
+     function zD(DD, JD) {
+       if ("banned" === DD.section) return {
+         ...uD,
+         unban: !0
+       };
+       if ("gone" === DD.section) return uD;
+       const {
+         player: FD
+       } = DD, kD = "here" === DD.section, sD = pD(FD), UD = kD && JD && null !== FD.gamemode && FD.can.gamemode;
+       return {
+         gamemode: UD,
+         roles: sD,
+         fixedRole: 0 !== sD.length || "none" === FD.role && !UD ? null : FD.role,
+         kick: kD && FD.can.kick,
+         ban: FD.can.ban,
+         unban: !1
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L162-L168` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L416-L417) · [Before (L162-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L162-L168)

```diff
-     function dp(pp, op, gp) {
-       return op in pp ? Object.defineProperty(pp, op, {
-         value: gp,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : pp[op] = gp, pp
+     function jD(DD, JD) {
+       return DD.here.filter((DD => DD.name !== JD && "none" === DD.role && DD.can.kick)).length
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L459-L465` → after: `L420-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L420-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L420-L450) · [Before (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L459-L465)

```diff
-   9359: (pp, op) => {
-     Object.defineProperty(op, "__esModule", {
-       value: !0
-     }), op.capitalize = function(pp) {
-       return pp.charAt(0).toUpperCase() + pp.substr(1)
-     }, op.clamp = function(pp, op, gp) {
-       return Math.min(Math.max(pp, op), gp)
+   7663: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => dD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(1349);
+ 
+     function dD(DD) {
+       let {
+         columns: JD,
+         rows: FD,
+         getRowKey: sD,
+         renderRow: dD,
+         className: uD
+ ... (15 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L468-L480` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L453-L458) · [Before (L468-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L468-L480)

```diff
-   7603: (pp, op, gp) => {
-     var Zp = gp(7610);
- 
-     function Tp() {}
- 
-     function zp() {}
-     zp.resetWarningCache = Tp, pp.exports = function() {
-       function pp(pp, op, gp, Tp, zp, Op) {
-         if (Op !== Zp) {
-           var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Dp.name = "Invariant Violation", Dp
-         }
-       }
+   42447: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => UD
+     });
+     var kD = FD(66),
+       sD = FD(4150);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L482-L509` → after: `L460-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L460-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L460-L473) · [Before (L482-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L482-L509)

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
+     function UD() {
+       const DD = (0, sD.n)("lobbyLeaderboardInfo");
+       return (0, kD.useMemo)((() => function(DD) {
+         if (null === DD) return null;
+         const JD = Object.entries(DD),
+           FD = JD.filter((DD => {
+             let [, JD] = DD;
+             return void 0 !== JD
+           }));
+         if (FD.length === JD.length) return DD;
+         const kD = Object.fromEntries(FD),
+           sD = Object.keys(DD).filter((DD => !Object.hasOwn(kD, DD)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sD.join(", ")}`), kD
+       }(DD)), [DD])
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L512-L518` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L476) · [Before (L512-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L512-L518)

```diff
-   7600: (pp, op, gp) => {
-     pp.exports = gp(7603)()
-   },
-   7610: pp => {
-     pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
-   },
-   9357: (pp, op, gp) => {
+   45798: (DD, JD, FD) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L520` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L478) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L520)

```diff
-       default: () => Fp
+       LegacyLobbyLeaderboard: () => cD
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L522-L582` → after: `L480-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L480-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L480-L526) · [Before (L522-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L522-L582)

```diff
-     var Zp = function() {
-         if ("undefined" !== typeof Map) return Map;
- 
-         function pp(pp, op) {
-           var gp = -1;
-           return pp.some((function(pp, Zp) {
-             return pp[0] === op && (gp = Zp, !0)
-           })), gp
-         }
-         return function() {
-           function op() {
-             this.__entries__ = []
-           }
-           return Object.defineProperty(op.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
- ... (45 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(42447),
+       UD = FD(2677),
+       xD = FD(702),
+       dD = FD(22),
+       uD = FD(1319),
+       pD = FD.n(uD),
+       zD = FD(41935),
+       jD = FD(4731),
+       tD = FD(5348),
+       eD = FD(4754),
+       yD = FD(4738),
+       hD = FD(6373),
+       rD = FD(41944),
+       GD = FD(18),
+       BD = FD(2779),
+ ... (31 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L584-L586` → after: `L528-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L528-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L528-L546) · [Before (L584-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L584-L586)

```diff
- 
-             function Dp() {
-               Op(zp)
+             const eD = Object.keys(DD);
+             eD.sort(((JD, FD) => DD[JD].sortPriority - DD[FD].sortPriority)), kD.sort(((JD, FD) => {
+               if (!pD[JD] || !pD[FD]) return 0;
+               for (const kD of eD) {
+                 const sD = pD[JD][kD],
+                   UD = pD[FD][kD];
+                 let xD = 0;
+                 if ("string" == typeof sD && "string" == typeof UD ? xD = sD.localeCompare(UD) : "number" == typeof sD && "number" == typeof UD ? xD = sD - UD : "number" == typeof sD && "string" == typeof UD ? xD = 1 : "string" == typeof sD && "number" == typeof UD && (xD = -1),  … [truncated]
+               }
+               return 0
+             }));
+             for (const DD of kD) {
+               var yD, hD, rD;
+               const {
+                 name: kD,
+                 ranks: sD,
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L589-L595` → after: `L549-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L549-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L549-L570) · [Before (L589-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L589-L595)

```diff
-             function ap() {
-               var pp = Date.now();
-               if (gp) {
-                 if (pp - Tp < 2) return;
-                 Zp = !0
-               } else gp = !0, Zp = !1, setTimeout(Dp, op);
-               Tp = pp
+             function GD(DD, FD) {
+               if (pD[DD] && void 0 !== pD[DD][FD]) {
+                 if ("name" === FD) {
+                   const {
+                     name: kD,
+                     cosmetics: sD
+                   } = JD.byId[DD];
+                   return (0, ID.jsxs)("div", {
+                     className: "PlayerPfpAndName",
+                     children: [sD && (0, ID.jsx)(LD.b, {
+                       cosmetics: sD
+                     }), " ", (0, ID.jsx)(UD.d, {
+                       text: pD[DD][FD],
+                       friendBadgeFor: (0, BD.g)(kD, dD) ? kD : void 0
+                     })]
+                   })
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L597-L660` → after: `L572-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L572-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L572-L608) · [Before (L597-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L597-L660)

```diff
-             return ap
-           }(this.refresh.bind(this), 20)
-         }
-         return pp.prototype.addObserver = function(pp) {
-           ~this.observers_.indexOf(pp) || this.observers_.push(pp), this.connected_ || this.connect_()
-         }, pp.prototype.removeObserver = function(pp) {
-           var op = this.observers_,
-             gp = op.indexOf(pp);
-           ~gp && op.splice(gp, 1), !op.length && this.connected_ && this.disconnect_()
-         }, pp.prototype.refresh = function() {
-           this.updateObservers_() && this.refresh()
-         }, pp.prototype.updateObservers_ = function() {
-           var pp = this.observers_.filter((function(pp) {
-             return pp.gatherActive(), pp.hasActive()
-           }));
-           return pp.forEach((function(pp) {
- ... (48 more removed lines; see GitHub link above)
+             const nD = Object.keys(DD).filter((JD => !0 !== DD[JD].hidden)).map((JD => {
+               var FD;
+               return {
+                 key: JD,
+                 header: (0, ID.jsx)("div", {
+                   className: "LobbyLeaderboardHeaderText",
+                   children: (0, ID.jsx)(UD.d, {
+                     text: null !== (FD = DD[JD].displayName) && void 0 !== FD ? FD : ""
+                   })
+                 })
+               }
+             }));
+             return (0, ID.jsx)("div", {
+               ref: uD,
+               className: "LegacyLobbyLeaderboard",
+               children: (0, ID.jsx)(fD.b, {
+ ... (21 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L663-L671` → after: `L611-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L611-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L611-L633) · [Before (L663-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L663-L671)

```diff
-       var op = pp.clientWidth,
-         gp = pp.clientHeight;
-       if (!op && !gp) return bp;
-       var Zp = lp(pp).getComputedStyle(pp),
-         Tp = function(pp) {
-           for (var op = {}, gp = 0, Zp = ["top", "right", "bottom", "left"]; gp < Zp.length; gp++) {
-             var Tp = Zp[gp],
-               zp = pp["padding-" + Tp];
-             op[Tp] = jp(zp)
+       let {
+         playerId: JD,
+         playerName: FD,
+         isOtherPlayer: sD,
+         opensProfileCard: UD,
+         lobbyLeaderboardInfo: xD,
+         getPlayerValue: uD,
+         playerColors: BD
+       } = DD;
+       const LD = (0, kD.useRef)(null);
+       (0, kD.useEffect)((() => () => {
+         jD.c.closeIfOwner(LD)
+       }), []);
+       const SD = {
+           icon: "flag",
+           text: "Report",
+ ... (7 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L673-L707` → after: `L635-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L635-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/148.js#L635-L683) · [Before (L673-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/148.js#L673-L707)

```diff
-           return op
-         }(Zp),
-         zp = Tp.left + Tp.right,
-         Op = Tp.top + Tp.bottom,
-         Dp = jp(Zp.width),
-         ap = jp(Zp.height);
-       if ("border-box" === Zp.boxSizing && (Math.round(Dp + zp) !== op && (Dp -= qp(Zp, "left", "right") + zp), Math.round(ap + Op) !== gp && (ap -= qp(Zp, "top", "bottom") + Op)), ! function(pp) {
-           return pp === lp(pp).document.documentElement
-         }(pp)) {
-         var Bp = Math.round(Dp + zp) - op,
-           Ip = Math.round(ap + Op) - gp;
-         1 !== Math.abs(Bp) && (Dp -= Bp), 1 !== Math.abs(Ip) && (ap -= Ip)
-       }
-       return rp(Tp.left, Tp.top, Dp, ap)
-     }
-     var ip = "undefined" !== typeof SVGGraphicsElement ? function(pp) {
- ... (19 more removed lines; see GitHub link above)
+         },
+         fD = () => ({
+           ...(0, tD.f)(JD, FD),
+           showLocation: !1,
+           status: null,
+           extraActions: [SD],
+           moderationActions: null === FD ? [] : (0, rD.b)(FD),
+           friendRequestSource: "leaderboard"
+         });
+       return (0, ID.jsxs)("tr", {
+         ref: LD,
+         "data-pad-focusable": UD || void 0,
+         [jD.f]: UD || void 0,
+         onClick: UD ? () => {
+           var DD;
+           jD.c.toggle(LD, {
+ ... (33 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L5-L18` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L4-L8) · [Before (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L5-L18)

```diff
-   40681: (pp, op) => {
-     var gp = "anchor",
-       Zp = [9875],
-       Tp = "f13d",
-       zp = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     op.d = {
-       prefix: "fas",
-       iconName: gp,
-       icon: [576, 512, Zp, Tp, zp]
-     }, op.h = op.d
-   },
-   9667: (pp, op) => {
-     Object.defineProperty(op, "__esModule", {
-       value: !0
+   7679: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => tD,
+       g: () => jD,
+       j: () => eD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L20-L116` → after: `L10-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L10-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L10-L104) · [Before (L20-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L20-L116)

```diff
-     var gp = "bolt",
-       Zp = [9889, "zap"],
-       Tp = "f0e7",
-       zp = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     op.definition = {
-       prefix: "fas",
-       iconName: gp,
-       icon: [448, 512, Zp, Tp, zp]
-     }, op.faBolt = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 448, op.height = 512, op.ligatures = Zp, op.unicode = Tp, op.svgPathData = zp, op.aliases = Zp
-   },
-   9765: (pp, op) => {
-     var gp = "circle",
-       Zp = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       Tp = "f111",
-       zp = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     op.c = {
- ... (81 more removed lines; see GitHub link above)
+     var kD = FD(1530),
+       sD = (FD(7683), FD(1447)),
+       UD = FD(1319),
+       xD = FD.n(UD),
+       dD = FD(1761),
+       uD = (FD(66), FD(6565)),
+       pD = FD(1788),
+       zD = FD(1349);
+ 
+     function jD(DD) {
+       let {
+         children: JD,
+         label: FD,
+         className: UD,
+         circleInfoText: uD,
+         disabled: jD,
+ ... (79 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L118-L120` → after: `L106-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L106-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L106-L108) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L118-L120)

```diff
-   9503: (pp, op) => {
-     Object.defineProperty(op, "__esModule", {
-       value: !0
+   7691: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => zD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L122-L173` → after: `L110-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L110-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L110-L209) · [Before (L122-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L122-L173)

```diff
-     var gp = "plus",
-       Zp = [10133, 61543, "add"],
-       Tp = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     op.definition = {
-       prefix: "fas",
-       iconName: gp,
-       icon: [448, 512, Zp, "2b", Tp]
-     }, op.faPlus = op.definition, op.prefix = "fas", op.iconName = gp, op.width = 448, op.height = 512, op.ligatures = Zp, op.unicode = "2b", op.svgPathData = Tp, op.aliases = Zp
-   },
-   10651: (pp, op) => {
-     var gp = "snowflake",
-       Zp = [10052, 10054],
-       Tp = "f2dc",
-       zp = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     op.b = {
-       prefix: "fas",
- ... (36 more removed lines; see GitHub link above)
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(6837),
+       xD = FD(1447),
+       dD = FD(1530),
+       uD = FD(1349);
+     const pD = [...UD.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];
+ 
+     function zD(DD) {
+       const {
+         disabled: JD,
+         hideWrapper: FD
+       } = DD, {
+         t: kD
+       } = (0, xD.I)(), sD = (DD.advancedMode ? pD.map((JD => [JD, DD.callbacks[JD]])) : UD.i.map((JD => [JD, DD.callbacks[JD]]))).map((DD => {
+         let [FD, kD] = DD;
+ ... (84 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L175-L183` → after: `L211-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L211-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L211-L254) · [Before (L175-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L175-L183)

```diff
-   40719: (pp, op) => {
-     var gp = [9728],
-       Zp = "f185",
-       Tp = "M288-32c8.4 0 16.3 4.4 20.6 11.7L364.1 72.3 468.9 46c8.2-2 16.9 .4 22.8 6.3S500 67 498 75.1l-26.3 104.7 92.7 55.5c7.2 4.3 11.7 12.2 11.7 20.6s-4.4 16.3-11.7 20.6L471.7 332.1 498 436.8c2 8.2-.4 16.9-6.3 22.8S477 468 468.9 466l-104.7-26.3-55.5 92.7c-4.3 7.2-12.2 11.7-20 … [truncated]
-     op.d = {
-       prefix: "fas",
-       iconName: "sun",
-       icon: [576, 512, gp, Zp, Tp]
-     }, op.h = op.d
+   7708: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => pD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(1447),
+       xD = FD(1788),
+       dD = FD(1349);
+ 
+     function uD(DD) {
+       let {
+         textKey: JD,
+         allowed: FD
+       } = DD;
+       const {
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L185-L194` → after: `L256-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L256-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L256-L379) · [Before (L185-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L185-L194)

```diff
-   40721: (pp, op) => {
-     var gp = "triangle",
-       Zp = [9650],
-       Tp = "f2ec",
-       zp = "M291.2 21C284.2 8.1 270.7 0 256 0s-28.2 8.1-35.2 21L4.8 421c-6.7 12.4-6.4 27.4 .8 39.5S25.9 480 40 480l432 0c14.1 0 27.1-7.4 34.4-19.5s7.5-27.1 .8-39.5L291.2 21z";
-     op.d = {
-       prefix: "fas",
-       iconName: gp,
-       icon: [512, 512, Zp, Tp, zp]
-     }, op.e = op.d
+   7699: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => SD,
+       c: () => fD
+     });
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(84),
+       dD = FD(3864),
+       uD = FD(1447),
+       pD = FD(7679),
+       zD = FD(1788),
+       jD = FD(1755),
+       tD = FD(1862),
+       eD = FD(6797),
+ ... (108 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L196` → after: `L381-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L381-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L381-L487) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L196)

```diff
-   41297: (pp, op) => {
+   7673: (DD, JD, FD) => {
+     FD.d(JD, {
+       j: () => nJ,
+       e: () => fJ,
+       h: () => SJ,
+       l: () => qJ
+     });
+     var kD = FD(66),
+       sD = FD(1748),
+       UD = FD(1862),
+       xD = FD(2204),
+       dD = FD(1447),
+       uD = FD(1875),
+       pD = FD(1761),
+       zD = FD(1788),
+       jD = FD(409),
+ ... (91 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L198-L200` → after: `L489-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L489-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L489-L715) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L198-L200)

```diff
-       if (pp && "object" === typeof pp) {
-         var op = pp.which || pp.keyCode || pp.charCode;
-         op && (pp = op)
+       var JD, FD;
+       let {
+         schematicData: kD,
+         updateSchematicData: sD,
+         publishFormEnabled: UD,
+         formEnabled: xD
+       } = DD;
+       const {
+         t: uD
+       } = (0, dD.I)(), pD = !UD, zD = {
+         tpRequests: {
+           isEnabled: () => !kD.disableTpRequests,
+           pI: DD => sD("disableTpRequests", !DD)
+         },
+         spawnProtection: {
+           isEnabled: () => !kD.disableSpawnProtection,
+ ... (211 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L202-L215` → after: `L717-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L717-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L717-L745) · [Before (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L202-L215)

```diff
-       if ("number" === typeof pp) return Op[pp];
-       var gp, zp = String(pp);
-       return (gp = Zp[zp.toLowerCase()]) ? gp : (gp = Tp[zp.toLowerCase()]) || (1 === zp.length ? zp.charCodeAt(0) : void 0)
-     }
-     gp.isEventKey = function(pp, op) {
-       if (pp && "object" === typeof pp) {
-         var gp = pp.which || pp.keyCode || pp.charCode;
-         if (null === gp || void 0 === gp) return !1;
-         if ("string" === typeof op) {
-           var zp;
-           if (zp = Zp[op.toLowerCase()]) return zp === gp;
-           if (zp = Tp[op.toLowerCase()]) return zp === gp
-         } else if ("number" === typeof op) return op === gp;
-         return !1
+     }
+     async function WD(DD) {
+       const JD = await
+       function(DD) {
+         return new Promise(((JD, FD) => {
+           const kD = new FileReader;
+           kD.onload = () => JD(kD.result), kD.onerror = () => {
+             var DD;
+             return FD(null !== (DD = kD.error) && void 0 !== DD ? DD : new Error("Couldn't read the file"))
+           }, kD.readAsDataURL(DD)
+         }))
+       }(DD), FD = await
+       function(DD) {
+         return new Promise(((JD, FD) => {
+           const kD = new Image;
+           kD.onload = () => JD(kD), kD.onerror = () => FD(new OD("Failed to load image")), kD.src = DD
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L217-L283` → after: `L747-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L747-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L747-L1139) · [Before (L217-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L217-L283)

```diff
-     };
-     var Zp = (op = pp.exports = gp).code = op.codes = {
-         backspace: 8,
-         tab: 9,
-         enter: 13,
-         shift: 16,
-         ctrl: 17,
-         alt: 18,
-         "pause/break": 19,
-         "caps lock": 20,
-         esc: 27,
-         space: 32,
-         "page up": 33,
-         "page down": 34,
-         end: 35,
-         home: 36,
- ... (51 more removed lines; see GitHub link above)
+     }
+ 
+     function AD(DD) {
+       var JD;
+       let {
+         schematicId: FD,
+         hasReadUploadPolicy: sD,
+         onPolicyValidationError: uD,
+         onThumbnailReady: pD
+       } = DD;
+       const {
+         t: tD
+       } = (0, dD.I)(), [yD, hD] = (0, kD.useState)(null), [rD, GD] = (0, kD.useState)(""), [BD, LD] = (0, kD.useState)(""), [SD, nD] = (0, kD.useState)(!0), [qD, ID] = (0, kD.useState)(!1), cD = (0, kD.useRef)(!1), [CD, ZD] = (0, kD.useState)(null), [VD, bD] = (0, kD.useState)(!1 … [truncated]
+         getRootProps: MD,
+         getInputProps: ND,
+         isDragActive: oD
+ ... (377 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L296` → after: `L1142-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1142-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1142-L1165) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L296)

```diff
-     function Tp() {}
+     function xJ(DD) {
+       let {
+         rejectedThumbnails: JD,
+         isAcknowledging: FD,
+         onAcknowledge: kD
+       } = DD;
+       const {
+         t: sD
+       } = (0, dD.I)();
+       return (0, fD.jsxs)("div", {
+         className: "ManageWarningBanner ThumbnailRejectionNotice",
+         children: [(0, fD.jsx)("div", {
+           className: "ThumbnailRejectionNoticeTitle",
+           children: sD("thumbnail:rejectedByModerators")
+         }), JD.map((DD => (0, fD.jsx)(dJ, {
+           rejected: DD
+ ... (8 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L298-L303` → after: `L1167-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1167-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1167-L1172) · [Before (L298-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L298-L303)

```diff
-     function zp() {}
-     zp.resetWarningCache = Tp, pp.exports = function() {
-       function pp(pp, op, gp, Tp, zp, Op) {
-         if (Op !== Zp) {
-           var Dp = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
-           throw Dp.name = "Invariant Violation", Dp
+     function dJ(DD) {
+       var JD;
+       let {
+         rejected: {
+           thumbnail: FD,
+           rejection: kD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L308` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1699) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L308)

```diff
-         return pp
+         null === sD || void 0 === sD || sD()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L310-L332` → after: `L1701-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1701-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1701-L1786) · [Before (L310-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L310-L332)

```diff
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
-         elementType: pp,
-         instanceOf: op,
-         node: pp,
- ... (7 more removed lines; see GitHub link above)
+       const jD = (0, GJ.b)(JD, {
+         onNavigateAway: zD,
+         inSourceWorld: xD,
+         presetGameCategory: uD
+       });
+       return (0, kD.useEffect)((() => {
+         null === FD || void 0 === FD || FD(jD.schematicData)
+       }), [jD.schematicData, FD]), (0, fD.jsxs)("div", {
+         className: "SchematicPage SchematicPagePopupVariant",
+         children: [(0, fD.jsxs)("div", {
+           className: "SchematicPageBody",
+           children: [(0, fD.jsx)(UD.e, {
+             onClick: zD,
+             children: pD("worldBuilder:back")
+           }), (0, fD.jsx)(nD, {
+             icon: "rocket-launch",
+ ... (70 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L334` → after: `L1788-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1788-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1788-L1853) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L334)

```diff
-       return gp.PropTypes = gp, gp
+       return (0, hD.jsxs)("div", {
+         className: xD()("PublishButtonContainer", FD),
+         children: [JD.canEditSourceWorld && (0, hD.jsxs)(pD.h, {
+           onClick: JD.editSourceWorld,
+           disabled: !BD,
+           children: [(0, hD.jsx)(uD.e, {
+             name: "edit"
+           }), " ", rD("worldBuilder:editSourceWorld")]
+         }), !GD.gamePublished && (0, hD.jsx)(zD.f, {
+           tooltipInner: (0, hD.jsx)("div", {
+             className: "PublishButtonTooltip",
+             children: null !== UD && void 0 !== UD ? UD : rD("worldBuilder:publishAsGameDescription")
+           }),
+           children: (0, hD.jsxs)(pD.q, {
+             onClick: () => {
+               if (!0 !== GD.isStarterAutoExport) return JD.saveSchematic(!0);
+ ... (50 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L337-L338` → after: `L1856-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1856-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1856-L1880) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L337-L338)

```diff
-   7600: (pp, op, gp) => {
-     pp.exports = gp(7603)()
+   7748: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => xD,
+       d: () => UD
+     });
+     var kD = FD(1455),
+       sD = FD(1927);
+     async function UD(DD, JD) {
+       try {
+         return await sD.b.getGame(DD, JD, !0)
+       } catch (FD) {
+         if ((0, sD.e)(FD)) throw FD;
+         return console.error("Failed to get game, asking again", FD), await sD.b.getGame(DD, JD, !0)
+       }
+     }
+     async function xD(DD) {
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L340-L341` → after: `L1882-L1963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1882-L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1882-L1963) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L340-L341)

```diff
-   7610: pp => {
-     pp.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
+   7714: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => dD,
+       f: () => uD,
+       i: () => pD
+     });
+     var kD = FD(66),
+       sD = FD(1927),
+       UD = FD(1447),
+       xD = FD(1385);
+ 
+     function dD() {
+       let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       const {
+         userContext: JD
+       } = (0, xD.b)(), [FD, UD] = (0, kD.useState)((() => ({
+ ... (66 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L343` → after: `L1965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1965) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L343)

```diff
-   41561: (pp, op, gp) => {
+   7795: (DD, JD, FD) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L345` → after: `L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1967) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L345)

```diff
-       d: () => Op
+       b: () => LD
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L347-L358` → after: `L1969-L2052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R1969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L1969-L2052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L1969-L2052) · [Before (L347-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L347-L358)

```diff
-     var Zp = gp(64);
-     const Tp = Zp.useLayoutEffect;
-     const zp = function(pp) {
-       var op = (0, Zp.useRef)(pp);
-       return Tp((function() {
-         op.current = pp
-       })), op
-     };
-     var Op = function(pp) {
-       var op = zp(pp);
-       (0, Zp.useEffect)((function() {
-         var pp = function(pp) {
+     var kD = FD(66),
+       sD = FD(123),
+       UD = FD(734),
+       xD = FD(708),
+       dD = FD(3864),
+       uD = FD(1972),
+       pD = FD(18),
+       zD = FD(2711),
+       jD = FD(1927),
+       tD = FD(3095),
+       eD = FD(1748),
+       yD = FD(2114),
+       hD = FD(1385),
+       rD = FD(1942),
+       GD = FD(7714);
+ 
+ ... (68 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L360-L366` → after: `L2054-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2054-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L2054-L2112) · [Before (L360-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L360-L366)

```diff
-           if (null != op.current && (gp = op.current(pp)), pp.defaultPrevented && (pp.returnValue = ""), "string" === typeof gp) return pp.returnValue = gp, gp
-         };
-         return window.addEventListener("beforeunload", pp),
-           function() {
-             window.removeEventListener("beforeunload", pp)
-           }
-       }), [])
+           (console.error("Failed to save schematic:", DD), VD("Error"), DD instanceof xD.c && DD.errorMessageForUser) && eD.NotificationProvider.showAlertPopup({
+             title: "worldBuilder:changesNotSaved",
+             subtitle: DD.errorMessageForUser,
+             textOpts: {
+               subtitle: null !== (FD = DD.errorMessageTranslationParams) && void 0 !== FD ? FD : void 0
+             },
+             confirmText: "general:ok"
+           });
+           setTimeout((() => {
+             VD("Enter")
+           }), 1e3)
+         }))
+       }
+       return {
+         schematicData: cD,
+         updateSchematicData: RD,
+ ... (43 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L369-L483` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/149.js#L2115) · [Before (L369-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/149.js#L369-L483)

```diff
-   41470: pp => {
-     var op, gp = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       Zp = /OS X/.test(gp),
-       Tp = /Opera/.test(gp),
-       zp = !/like Gecko/.test(gp) && !Tp,
-       Op = pp.exports = {
-         0: Zp ? "<menu>" : "<UNK>",
-         1: "<mouse 1>",
-         2: "<mouse 2>",
-         3: "<break>",
-         4: "<mouse 3>",
-         5: "<mouse 4>",
-         6: "<mouse 5>",
-         8: "<backspace>",
-         9: "<tab>",
-         12: "<clear>",
- ... (99 more removed lines; see GitHub link above)
+   7683: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L2)

```diff
- export const ids = [150, 151];
+ export const ids = [150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L4-L794) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   7621: (pp, op, gp) => {
+   7679: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => tD,
+       g: () => jD,
+       j: () => eD
+     });
+     var kD = FD(1530),
+       sD = (FD(7683), FD(1447)),
+       UD = FD(1319),
+       xD = FD.n(UD),
+       dD = FD(1761),
+       uD = (FD(66), FD(6565)),
+       pD = FD(1788),
+       zD = FD(1349);
+ 
+     function jD(DD) {
+ ... (775 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L9-L16` → after: `L800-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L800-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L800-L836) · [Before (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L9-L16)

```diff
-     var Zp = gp(1531),
-       Tp = gp(2011);
-     async function zp(pp, op) {
-       try {
-         return await Tp.d.getGame(pp, op, !0)
-       } catch (gp) {
-         if ((0, Tp.f)(gp)) throw gp;
-         return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
+     var kD = FD(38432);
+ 
+     function sD(DD) {
+       return new Date(DD).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
+     }
+ 
+     function UD(DD) {
+       const JD = new Date(DD);
+       return JD.toDateString() === (new Date).toDateString() ? JD.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : sD(DD)
+     }
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L19-L22` → after: `L839-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L839-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L839-L915) · [Before (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L19-L22)

```diff
-     async function Op(pp) {
-       const op = await fetch(`${Zp.clientSideServerUrls.s3Url}/${pp}`, {
-         headers: {
-           Accept: "application/json"
+ 
+     function dD(DD) {
+       return "invalid" === DD.reason || "notYetRedeemable" === DD.reason
+     }
+   },
+   38879: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => sD
+     });
+     var kD = FD(1349);
+ 
+     function sD(DD) {
+       let {
+         title: JD
+       } = DD;
+       return (0, kD.jsx)("h2", {
+ ... (61 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L24-L27` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L917) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L24-L27)

```diff
-       });
-       if (404 === op.status || 403 === op.status) return null;
-       if (!op.ok) throw new Error(`Failed to download the texture pack (${op.status})`);
-       return await op.json()
+       }), [DD, JD])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L30` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L920) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L30)

```diff
-   12023: (pp, op, gp) => {
+   38432: (DD, JD, FD) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L38-L128` → after: `L945-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L945-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L945-L960) · [Before (L38-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L38-L128)

```diff
-     var Zp = gp(762),
-       Tp = gp(1571),
-       zp = gp(2389);
-     const Op = 5e3;
- 
-     function Dp(pp) {
-       return pp.code !== Zp.o.REQUEST_TO_MATCHMAKING || !0 === pp.debugResult.Qo ? null : void 0 !== pp.debugResult.error ? (0, zp.f)(pp.debugResult.error) ? "unreachable" : null : pp.message === Zp.s || pp.message === Zp.k ? "noServer" : null
-     }
- 
-     function ap(pp, op) {
-       return Tp.b.errorWithCode(pp, Zp.o.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== op && Number.isFinite(op) ? {
-           retryAfterMs: op
-         } : {}
-       })
- ... (75 more removed lines; see GitHub link above)
+     const kD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ",
+       sD = 16,
+       UD = 4;
+ 
+     function xD(DD) {
+       const JD = DD.toUpperCase().replace(/[\s-]/g, "").replace(/O/g, "0").replace(/[IL]/g, "1");
+       if (JD.length !== sD) return null;
+       for (const FD of JD)
+         if (!kD.includes(FD)) return null;
+       return JD
+     }
+ 
+     function dD(DD) {
+       const JD = [];
+       for (let FD = 0; FD < DD.length; FD += UD) JD.push(DD.slice(FD, FD + UD));
+       return JD.join("-")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L131-L249` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/150.js#L963-L964) · [Before (L131-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/150.js#L131-L249)

```diff
-   43279: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       gamePackSource: () => Tp
-     });
-     var Zp = gp(7621);
- 
-     function Tp(pp) {
-       return {
-         packKey: async op => (await (0, Zp.d)(pp, op)).customTexturePackKey,
-         fetchPack: Zp.b
-       }
-     }
-   },
-   55559: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       fetchGuestContext: () => qp,
- ... (103 more removed lines; see GitHub link above)
+   7683: () => {},
+   42475: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L4` → after: `L4-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L272) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/151.js#L4)

```diff
-   7621: (pp, op, gp) => {
+   38004: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => uD
+     });
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(6797),
+       dD = FD(1349);
+ 
+     function uD(DD) {
+       let {
+         locked: JD,
+         children: FD
+       } = DD;
+       const kD = (0, UD.useRef)(null),
+ ... (253 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L7` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/151.js#L275) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/151.js#L7)

```diff
-       d: () => zp
+       f: () => jD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L9-L27` → after: `L277-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L277-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/151.js#L277-L360) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/151.js#L9-L27)

```diff
-     var Zp = gp(1531),
-       Tp = gp(2011);
-     async function zp(pp, op) {
-       try {
-         return await Tp.d.getGame(pp, op, !0)
-       } catch (gp) {
-         if ((0, Tp.f)(gp)) throw gp;
-         return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
-       }
-     }
-     async function Op(pp) {
-       const op = await fetch(`${Zp.clientSideServerUrls.s3Url}/${pp}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (3 more removed lines; see GitHub link above)
+     var kD = FD(1530),
+       sD = (FD(66), FD(1319)),
+       UD = FD.n(sD),
+       xD = FD(6837),
+       dD = FD(414),
+       uD = FD(1447),
+       pD = FD(1349);
+ 
+     function zD(DD) {
+       let {
+         value: JD,
+         onChange: FD,
+         showAll: sD,
+         disabled: zD = !1
+       } = DD;
+       const {
+ ... (68 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L30-L42` → after: `L363-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/151.js#L363-L364) · [Before (L30-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/151.js#L30-L42)

```diff
-   43279: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       gamePackSource: () => Tp
-     });
-     var Zp = gp(7621);
- 
-     function Tp(pp) {
-       return {
-         packKey: async op => (await (0, Zp.d)(pp, op)).customTexturePackKey,
-         fetchPack: Zp.b
-       }
-     }
-   }
+   7683: () => {},
+   37986: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L4)

```diff
-   7642: (pp, op, gp) => {
+   38004: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L6-L7)

```diff
-       b: () => Ip,
-       d: () => Bp
+       e: () => uD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L9-L18` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L8-L12) · [Before (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L9-L18)

```diff
-     var Zp = gp(64),
-       Tp = gp(1954),
-       zp = gp(1521),
-       Op = gp(106),
-       Dp = gp(5889),
-       ap = gp(1620);
- 
-     function Bp() {
-       return !(0, Op.isMobile)()
-     }
+     var kD = FD(1319),
+       sD = FD.n(kD),
+       UD = FD(66),
+       xD = FD(6797),
+       dD = FD(1349);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L22-L24` → after: `L16-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L16-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L16-L85) · [Before (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L22-L24)

```diff
-         disabled: op,
-         openFolderPicker: gp,
-         onFiles: Op
+         locked: JD,
+         children: FD
+       } = DD;
+       const kD = (0, UD.useRef)(null),
+         uD = (0, xD.f)(kD, "y");
+       return (0, dD.jsx)("div", {
+         ref: kD,
+         className: sD()("CreateCustomLobbyBody", {
+           CreateCustomLobbyBodyMoreAbove: uD.before,
+           CreateCustomLobbyBodyMoreBelow: uD.after
+         }),
+         "data-pad-ignore": JD || void 0,
+         children: FD
+       })
+     }
+   },
+ ... (54 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L28` → after: `L89-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L89-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L89-L125) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L28)

```diff
-       } = (0, zp.D)(), lp = (0, Zp.useRef)(null);
+       } = (0, xD.I)(), [fD, nD] = (0, sD.useState)(kD.v), [qD, ID] = (0, sD.useState)(!1), [cD, CD] = (0, sD.useState)(!1), [ZD, VD] = (0, sD.useState)(""), bD = (0, sD.useRef)(performance.now()), TD = (0, eD.b)();
+       (0, sD.useEffect)((() => {
+         (0, hD.y)()
+       }), []);
+       const iD = () => (performance.now() - bD.current) / 1e3,
+         mD = DD => ({
+           isEnabled: () => fD.plugins[DD],
+           pI: JD => {
+             (0, hD.s)({
+               plugin: DD,
+               enabled: JD
+             }), nD({
+               ...fD,
+               plugins: {
+                 ...fD.plugins,
+                 [DD]: JD
+ ... (21 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L30-L95` → after: `L127-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L127-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L127-L155) · [Before (L30-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L30-L95)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, ap.jsx)("input", {
-           ref: lp,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(pp) {
-             const op = Array.from(pp.target.files);
-             pp.target.value = "", Op(op)
-           }
-         }), Bp() && (0, ap.jsx)(Tp.d, {
-           disabled: op,
-           onClick: gp,
-           children: Ip("general:chooseFolder")
-         }), (0, ap.jsx)(Tp.d, {
- ... (50 more removed lines; see GitHub link above)
+         className: "CreateCustomLobby FirstWorldSetup",
+         children: [(0, rD.jsx)(tD.c, {
+           children: SD("homePage:myWorld")
+         }), (0, rD.jsxs)("div", {
+           className: "FirstWorldSetupLead",
+           children: [(0, rD.jsx)("div", {
+             className: "FirstWorldSetupSummary",
+             children: ED
+           }), (0, rD.jsx)(jD.q, {
+             className: "FirstWorldSetupPlay",
+             padDefaultFocus: !0,
+             loading: cD,
+             onClick: () => {
+               KD("play")
+             },
+             children: SD("general:play")
+ ... (13 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L97-L100` → after: `L157-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L157-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L157-L195) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L97-L100)

```diff
-           }, op)
-         })), gp > 0 && (0, zp.jsx)("li", {
-           children: Zp("shaderPack:moreErrors", {
-             count: String(gp)
+           })]
+         }), qD && (0, rD.jsx)(uD.e, {
+           locked: cD,
+           children: (0, rD.jsxs)("div", {
+             className: "CreateCustomLobbyFields",
+             children: [(0, rD.jsx)(yD.b, {
+               value: fD.defaultGamemode,
+               onChange: DD => {
+                 (0, kD.z)(DD) && DD !== fD.defaultGamemode && ((0, hD.s)({
+                   defaultGamemode: DD
+                 }), nD({
+                   ...fD,
+                   defaultGamemode: DD
+                 }))
+               },
+               showAll: !1,
+ ... (23 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L108-L148` → after: `L245-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L245-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L245-L250) · [Before (L108-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L108-L148)

```diff
-         className: op,
-         label: gp,
-         diagnostics: Tp,
-         t: Op
-       } = pp;
-       return 0 === Tp.length ? null : (0, zp.jsxs)(zp.Fragment, {
-         children: [(0, zp.jsxs)("div", {
-           className: op,
-           children: [(0, zp.jsx)(Zp.e, {
-             name: "triangle-exclamation"
-           }), " ", Op(gp)]
-         }), (0, zp.jsx)(Dp, {
-           diagnostics: Tp,
-           t: Op
-         })]
-       })
- ... (25 more removed lines; see GitHub link above)
+         plugin: JD,
+         callbacks: {
+           isEnabled: FD,
+           pI: kD
+         },
+         disabled: UD
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L152-L168` → after: `L254-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L254-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L254-L270) · [Before (L152-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L152-L168)

```diff
-       } = (0, Bp.D)(), {
-         getRootProps: Ip,
-         getInputProps: lp,
-         isDragActive: bp,
-         open: Cp
-       } = (0, Op.d)({
-         onDrop: Zp,
-         noClick: !0,
-         noKeyboard: !0,
-         useFsAccessApi: !1,
-         disabled: gp
-       });
-       return (0, qp.jsxs)("div", {
-         ...Ip({
-           className: zp()("ShaderPackDropZone", {
-             ActiveDrag: bp,
- ... (1 more removed lines; see GitHub link above)
+       } = (0, xD.I)(), zD = FD();
+       return (0, uD.jsxs)(dD.e, {
+         level: 2,
+         className: sD()("PluginCard", {
+           PluginCardEnabled: zD,
+           PluginCardDisabledForm: UD
+         }),
+         "data-pad-focusable": !0,
+         "aria-disabled": UD || void 0,
+         onClick: () => {
+           UD || kD(!zD)
+         },
+         children: [(0, uD.jsx)("div", {
+           className: "PluginCardIcon",
+           children: (0, uD.jsx)("img", {
+             src: `/textures/games/classic/customGames/${JD}.png`,
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L170-L175` → after: `L272-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L272-L273) · [Before (L170-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L170-L175)

```diff
-         }),
-         children: [(0, qp.jsx)("input", {
-           ...lp({
-             webkitdirectory: "true"
-           })
-         }), op && (0, qp.jsx)(Dp.d, {}), !op && (0, qp.jsxs)(qp.Fragment, {
+         }), (0, uD.jsxs)("div", {
+           className: "PluginCardBody",
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L177-L180` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L275-L276) · [Before (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L177-L180)

```diff
-             className: "ShaderPackDropZoneIcon",
-             children: (0, qp.jsx)(ap.e, {
-               name: "up-from-bracket"
-             })
+             className: "PluginCardTitle",
+             children: pD(tD[JD])
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L182-L187` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L278-L279) · [Before (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L182-L187)

```diff
-             className: "ShaderPackDropZoneInstructions",
-             children: Tp((0, jp.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
-           }), (0, qp.jsx)(jp.b, {
-             disabled: gp,
-             openFolderPicker: Cp,
-             onFiles: Zp
+             className: "PluginCardDescription",
+             children: pD(eD[JD])
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L192-L212` → after: `L287-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L287-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L287-L303) · [Before (L192-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L192-L212)

```diff
- 
-     function ip(pp) {
-       const {
-         t: op
-       } = (0, Bp.D)(), [gp, Tp] = (0, Zp.useState)(!1), [zp, Op] = (0, Zp.useState)(null), Dp = (0, Zp.useRef)(!1);
-       return {
-         loading: gp,
-         error: zp,
-         setError: Op,
-         onFiles: async function(gp) {
-           if (!Dp.current) {
-             Dp.current = !0, Tp(!0), Op(null);
-             try {
-               await pp(await (0, Ip.e)(gp))
-             } catch (Zp) {
-               Zp instanceof lp.d ? Op((0, bp.m)(op, Zp.translationKey, Zp.params)) : (console.error("Failed to load the shader pack", Zp), Op(op("shaderPack:unexpectedError")))
- ... (5 more removed lines; see GitHub link above)
+     const tD = {
+         fallDamage: "classic:enableFallDamage",
+         tpRequests: "classic:enableTpRequests",
+         spawnProtection: "classic:enableSpawnProtection",
+         spawnReset: "classic:enableSpawnReset",
+         smpMarketplace: "classic:enableSmpMarketplace",
+         survivalGuns: "classic:enableSurvivalGuns",
+         dayNight: "classic:enableDayNight"
+       },
+       eD = {
+         fallDamage: "classic:enableFallDamageDescription",
+         tpRequests: "classic:enableTpRequestsDescription",
+         spawnProtection: "classic:enableSpawnProtectionDescription",
+         spawnReset: "classic:enableSpawnResetDescription",
+         smpMarketplace: "classic:enableSmpMarketplaceDescription",
+         survivalGuns: "classic:enableSurvivalGunsDescription",
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L216` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L306) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L216)

```diff
-   7634: (pp, op, gp) => {
+   37998: (DD, JD, FD) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L218-L220` → after: `L308-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L308-L309) · [Before (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L218-L220)

```diff
-       e: () => Dp,
-       i: () => Op,
-       m: () => zp
+       b: () => zD,
+       f: () => jD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L222-L295` → after: `L311-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L311-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L311-L319) · [Before (L222-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L222-L295)

```diff
-     var Zp = gp(5607);
-     const Tp = [pp => pp.strict ? "strict" : "nonStrict", pp => pp.program];
- 
-     function zp(pp, op) {
-       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const Zp = {};
-       for (const Tp in gp) Zp[Tp] = `\0${Tp}\0`;
-       return pp(op, Zp).replace(/\0(\w+)\0/g, ((pp, op) => gp[op]))
-     }
- 
-     function Op(pp) {
-       return null === pp.file ? null : pp.line > 0 ? `${pp.file}:${pp.line}` : pp.file
-     }
- 
-     function Dp(pp) {
-       const op = new Map(pp.map((pp => [ap(pp).join("."), pp])));
- ... (58 more removed lines; see GitHub link above)
+     var kD = FD(1530),
+       sD = (FD(66), FD(1319)),
+       UD = FD.n(sD),
+       xD = FD(6837),
+       dD = FD(414),
+       uD = FD(1447),
+       pD = FD(1349);
+ 
+     function zD(DD) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L297-L298` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L321-L324) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L297-L298)

```diff
-         existing: Cp,
-         onPublished: Vp
+         value: JD,
+         onChange: FD,
+         showAll: sD,
+         disabled: zD = !1
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L302-L327` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L328) · [Before (L302-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L302-L327)

```diff
-       } = (0, qp.D)(), {
-         userContext: Fp,
-         isUserContextUpdating: Ap
-       } = (0, Ip.d)(), [yp, sp] = (0, Zp.useState)(null), [Jp, Lp] = (0, Zp.useState)(0), [kp, Mp] = (0, Zp.useState)(null !== (op = null === Cp || void 0 === Cp ? void 0 : Cp.name) && void 0 !== op ? op : ""), np = (0, Zp.useRef)(kp), Xp = (0, Zp.useRef)(""), mp = pp => {
-         np.current = pp, Mp(pp)
-       }, [Wp, cp] = (0, Zp.useState)(null !== (gp = null === Cp || void 0 === Cp ? void 0 : Cp.description) && void 0 !== gp ? gp : ""), Gp = (0, Zp.useRef)(Wp), wp = (0, Zp.useRef)(""), Pp = pp => {
-         Gp.current = pp, cp(pp)
-       }, [Hp, Yp] = (0, Zp.useState)(!1), {
-         loading: xp,
-         error: Qp,
-         setError: Ep,
-         onFiles: hp
-       } = (0, bp.f)((async pp => {
-         const op = await (0, ip.loadPageShaderPackCompiler)();
-         if (!op) return void Ep(Rp("shaderPack:compilerUnavailable"));
-         const gp = await (0, Up.f)(op, pp.files);
- ... (10 more removed lines; see GitHub link above)
+       } = (0, uD.I)();
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L329-L429` → after: `L330-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L330-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L330-L352) · [Before (L329-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L329-L429)

```diff
-         className: "ShaderPackPublishForm",
-         children: [(0, dp.jsx)("p", {
-           className: "ShaderPackPublishIntro",
-           children: Cp ? Rp("shaderPackListing:uploadIntro", {
-             minutes: String(Tp.I / 6e4)
-           }) : Rp("shaderPackListing:publishIntro")
-         }), (0, dp.jsx)(Sp, {}), tp && (0, dp.jsx)("div", {
-           className: "ShaderPackPublishNote Warning",
-           children: Rp("shaderPackListing:publishNeedsLogin")
-         }), (0, dp.jsx)(bp.d, {
-           busy: xp,
-           disabled: xp || Hp,
-           onFiles: pp => {
-             sp(null), hp(pp)
-           }
-         }), yp && (0, dp.jsxs)("div", {
- ... (85 more removed lines; see GitHub link above)
+         className: UD()("BloxdForm GamemodeForm", {
+           BasicOptions: !sD
+         }),
+         children: [(0, pD.jsx)("div", {
+           className: "SectionTitle",
+           children: jD("classic:defaultGamemode")
+         }), (0, pD.jsx)(kD.e, {
+           level: 2,
+           className: "SectionBody",
+           children: xD.D.map((DD => sD || (0, xD.z)(DD) ? (0, pD.jsx)("button", {
+             type: "button",
+             className: UD()("WorldGamemode", {
+               Selected: JD === DD
+             }),
+             disabled: zD,
+             onClick: () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L437` → after: `L359-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L359-L364) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L437)

```diff
-         picked: gp
+         mapTypes: JD,
+         value: FD,
+         onChange: sD,
+         showAll: zD,
+         disabled: jD = !1,
+         children: tD
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L441-L503` → after: `L368-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L368-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L368-L392) · [Before (L441-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L441-L503)

```diff
-       } = (0, qp.D)(), {
-         validation: Tp
-       } = gp;
-       if (null === Tp) return (0, dp.jsx)("div", {
-         className: "ShaderPackPublishNote",
-         children: Zp("shaderPackListing:publishUnchecked")
-       });
-       if (!Tp.ok) {
-         const {
-           forWarnings: pp,
-           errors: op,
-           warnings: gp
-         } = (0, Up.d)(Tp);
-         return (0, dp.jsxs)(dp.Fragment, {
-           children: [(0, dp.jsxs)("div", {
-             className: "ShaderPackPublishNote Error",
- ... (47 more removed lines; see GitHub link above)
+       } = (0, uD.I)();
+       return (0, pD.jsxs)("div", {
+         className: UD()("BloxdForm MapTypeForm", {
+           BasicOptions: !zD
+         }),
+         children: [(0, pD.jsx)("div", {
+           className: "SectionTitle",
+           children: eD("customLobby:mapType")
+         }), (0, pD.jsx)(kD.e, {
+           level: 2,
+           className: "SectionBody",
+           children: JD.map((DD => zD || (0, xD.A)(DD) ? (0, pD.jsx)("button", {
+             type: "button",
+             className: UD()("MapType", {
+               Selected: FD === DD
+             }),
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L508-L615` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/152.js#L397-L398) · [Before (L508-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/152.js#L508-L615)

```diff
-   9303: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Ip,
-       e: () => jp,
-       f: () => lp
-     });
-     var Zp = gp(5583),
-       Tp = gp(9309),
-       zp = gp(9314),
-       Op = gp(5635),
-       Dp = gp(834);
-     const ap = 100,
-       Bp = ["Not implemented as constant expression", "invalid `switch` case selector value"];
- 
-     function Ip(pp) {
-       var op;
- ... (92 more removed lines; see GitHub link above)
+   7683: () => {},
+   37986: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L5-L30` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L4-L21) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L5-L30)

```diff
-   9039: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       Graph: () => Pp,
-       debug: () => ng,
-       default: () => mg,
-       graphlib: () => zp,
-       layout: () => ig,
-       util: () => Xg,
-       version: () => Oo
-     });
-     var Zp = Object.defineProperty,
-       Tp = (pp, op, gp) => ((pp, op, gp) => op in pp ? Zp(pp, op, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: gp
- ... (10 more removed lines; see GitHub link above)
+   7742: (DD, JD) => {
+     JD.c = function(DD, JD) {
+       if (DD && JD) {
+         var FD = Array.isArray(JD) ? JD : JD.split(","),
+           kD = DD.name || "",
+           sD = (DD.type || "").toLowerCase(),
+           UD = sD.replace(/\/.*$/, "");
+         return FD.some((function(DD) {
+           var JD = DD.trim().toLowerCase();
+           return "." === JD.charAt(0) ? kD.toLowerCase().endsWith(JD) : JD.endsWith("/*") ? UD === JD.replace(/\/.*$/, "") : sD === JD
+         }))
+       }
+       return !0
+     }
+   },
+   7723: (DD, JD, FD) => {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L32-L119` → after: `L23-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L23-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L23-L33) · [Before (L32-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L32-L119)

```diff
-     var Op = Object.defineProperty,
-       Dp = (pp, op) => {
-         for (var gp in op) Op(pp, gp, {
-           get: op[gp],
-           enumerable: !0
-         })
-       },
-       ap = class {
-         constructor(pp) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (72 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(7727),
+       UD = FD.n(sD);
+ 
+     function xD(DD, JD, FD, kD) {
+       return new(FD || (FD = Promise))((function(sD, UD) {
+         function xD(DD) {
+           try {
+             uD(kD.next(DD))
+           } catch (JD) {
+             UD(JD)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L123-L138` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L36-L41) · [Before (L123-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L123-L138)

```diff
-         predecessors(pp) {
-           let op = this._preds[pp];
-           if (op) return Object.keys(op)
-         }
-         successors(pp) {
-           let op = this._sucs[pp];
-           if (op) return Object.keys(op)
-         }
-         neighbors(pp) {
-           let op = this.predecessors(pp);
-           if (op) {
-             let gp = new Set(op),
-               Zp = this.successors(pp);
-             if (Zp)
-               for (let pp of Zp) gp.add(pp);
-             return Array.from(gp.values())
+ 
+         function dD(DD) {
+           try {
+             uD(kD.throw(DD))
+           } catch (JD) {
+             UD(JD)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L141` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L44-L45) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L141)

```diff
-         isLeaf(pp) {
+ 
+         function uD(DD) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L143-L172` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L47-L49) · [Before (L143-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L143-L172)

```diff
-           let gp;
-           return gp = this.isDirected() ? this.successors(pp) : this.neighbors(pp), 0 === (null != (op = null == gp ? void 0 : gp.length) ? op : 0)
-         }
-         filterNodes(pp) {
-           let op = new this.constructor({
-             directed: this._isDirected,
-             multigraph: this._isMultigraph,
-             compound: this._isCompound
-           });
-           op.setGraph(this.graph()), Object.entries(this._nodes).forEach((gp => {
-             let [Zp, Tp] = gp;
-             pp(Zp) && op.setNode(Zp, Tp)
-           })), Object.values(this._edgeObjs).forEach((pp => {
-             op.hasNode(pp.v) && op.hasNode(pp.w) && op.setEdge(pp, this.edge(pp))
-           }));
-           let gp = {},
- ... (14 more removed lines; see GitHub link above)
+           DD.done ? sD(DD.value) : (JD = DD.value, JD instanceof FD ? JD : new FD((function(DD) {
+             DD(JD)
+           }))).then(xD, dD)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L174-L245` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L51-L52) · [Before (L174-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L174-L245)

```diff
-         setPath(pp, op) {
-           return pp.reduce(((pp, gp) => (void 0 !== op ? this.setEdge(pp, gp, op) : this.setEdge(pp, gp), gp))), this
-         }
-         setEdge(pp, op, gp, Zp) {
-           let Tp, zp, Op, Dp, ap = !1;
-           "object" == typeof pp && null !== pp && "v" in pp ? (Tp = pp.v, zp = pp.w, Op = pp.name, 2 === arguments.length && (Dp = op, ap = !0)) : (Tp = pp, zp = op, Op = Zp, arguments.length > 2 && (Dp = gp, ap = !0)), Tp = "" + Tp, zp = "" + zp, void 0 !== Op && (Op = "" + Op);
-           let Ip = lp(this._isDirected, Tp, zp, Op);
-           if (Ip in this._edgeLabels) return ap && (this._edgeLabels[Ip] = Dp), this;
-           if (void 0 !== Op && !this._isMultigraph) throw new Error("Cannot set a named edge when isMultigraph = false");
-           this.setNode(Tp), this.setNode(zp), this._edgeLabels[Ip] = ap ? Dp : this._defaultEdgeLabelFn(Tp, zp, Op);
-           let bp = function(pp, op, gp, Zp) {
-             let Tp = "" + op,
-               zp = "" + gp;
-             if (!pp && Tp > zp) {
-               let pp = Tp;
-               Tp = zp, zp = pp
- ... (56 more removed lines; see GitHub link above)
+         uD((kD = kD.apply(DD, JD || [])).next())
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L249-L250` → after: `L56-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L56-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L56-L71) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L249-L250)

```diff
-       void 0 !== pp[op] && !--pp[op] && delete pp[op]
-     }
+       var FD, kD, sD, UD, xD = {
+         label: 0,
+         sent: function() {
+           if (1 & sD[0]) throw sD[1];
+           return sD[1]
+         },
+         trys: [],
+         ops: []
+       };
+       return UD = {
+         next: dD(0),
+         throw: dD(1),
+         return: dD(2)
+       }, "function" === typeof Symbol && (UD[Symbol.iterator] = function() {
+         return this
+       }), UD;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L252-L257` → after: `L73-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L73-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L73-L127) · [Before (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L252-L257)

```diff
-     function lp(pp, op, gp, Zp) {
-       let Tp = "" + op,
-         zp = "" + gp;
-       if (!pp && Tp > zp) {
-         let pp = Tp;
-         Tp = zp, zp = pp
+       function dD(dD) {
+         return function(uD) {
+           return function(dD) {
+             if (FD) throw new TypeError("Generator is already executing.");
+             for (; UD && (UD = 0, dD[0] && (xD = 0)), xD;) try {
+               if (FD = 1, kD && (sD = 2 & dD[0] ? kD.return : dD[0] ? kD.throw || ((sD = kD.return) && sD.call(kD), 0) : kD.next) && !(sD = sD.call(kD, dD[1])).done) return sD;
+               switch (kD = 0, sD && (dD = [2 & dD[0], sD.value]), dD[0]) {
+                 case 0:
+                 case 1:
+                   sD = dD;
+                   break;
+                 case 4:
+                   return xD.label++, {
+                     value: dD[1],
+                     done: !1
+                   };
+ ... (39 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L263` → after: `L133-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L133-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L133-L151) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L263)

```diff
-       return lp(pp, op.v, op.w, op.name)
+       var FD = "function" === typeof Symbol && DD[Symbol.iterator];
+       if (!FD) return DD;
+       var kD, sD, UD = FD.call(DD),
+         xD = [];
+       try {
+         for (;
+           (void 0 === JD || JD-- > 0) && !(kD = UD.next()).done;) xD.push(kD.value)
+       } catch (dD) {
+         sD = {
+           error: dD
+         }
+       } finally {
+         try {
+           kD && !kD.done && (FD = UD.return) && FD.call(UD)
+         } finally {
+           if (sD) throw sD.error
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L266-L277` → after: `L154-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L154-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L154-L268) · [Before (L266-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L266-L277)

```diff
-     function jp(pp) {
-       let op = {
-           options: {
-             directed: pp.isDirected(),
-             multigraph: pp.isMultigraph(),
-             compound: pp.isCompound()
-           },
-           nodes: qp(pp),
-           edges: Cp(pp)
-         },
-         gp = pp.graph();
-       return void 0 !== gp && (op.value = structuredClone(gp)), op
+     function pD(DD, JD, FD) {
+       if (FD || 2 === arguments.length)
+         for (var kD, sD = 0, UD = JD.length; sD < UD; sD++) !kD && sD in JD || (kD || (kD = Array.prototype.slice.call(JD, 0, sD)), kD[sD] = JD[sD]);
+       return DD.concat(kD || Array.prototype.slice.call(JD))
+     }
+     Object.create;
+     "function" === typeof SuppressedError && SuppressedError;
+     var zD = new Map([
+       ["aac", "audio/aac"],
+       ["abw", "application/x-abiword"],
+       ["arc", "application/x-freearc"],
+       ["avif", "image/avif"],
+       ["avi", "video/x-msvideo"],
+       ["azw", "application/vnd.amazon.ebook"],
+       ["bin", "application/octet-stream"],
+       ["bmp", "image/bmp"],
+ ... (99 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L281-L288` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L273) · [Before (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L281-L288)

```diff
-       return pp.nodes().map((op => {
-         let gp = pp.node(op),
-           Zp = pp.parent(op),
-           Tp = {
-             v: op
-           };
-         return void 0 !== gp && (Tp.value = gp), void 0 !== Zp && (Tp.parent = Zp), Tp
-       }))
+       return "object" === typeof DD && null !== DD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L292-L298` → after: `L277-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L277-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L277-L278) · [Before (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L292-L298)

```diff
-       return pp.edges().map((op => {
-         let gp = pp.edge(op),
-           Zp = {
-             v: op.v,
-             w: op.w
-           };
-         return void 0 !== op.name && (Zp.name = op.name), void 0 !== gp && (Zp.value = gp), Zp
+       return BD(DD.target.files).map((function(DD) {
+         return jD(DD)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L303-L312` → after: `L283-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L283-L296) · [Before (L303-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L303-L312)

```diff
-       let op = new ap(pp.options);
-       return void 0 !== pp.value && op.setGraph(pp.value), pp.nodes.forEach((pp => {
-         op.setNode(pp.v, pp.value), pp.parent && op.setParent(pp.v, pp.parent)
-       })), pp.edges.forEach((pp => {
-         op.setEdge({
-           v: pp.v,
-           w: pp.w,
-           name: pp.name
-         }, pp.value)
-       })), op
+       return xD(this, void 0, void 0, (function() {
+         return dD(this, (function(JD) {
+           switch (JD.label) {
+             case 0:
+               return [4, Promise.all(DD.map((function(DD) {
+                 return DD.getFile()
+               })))];
+             case 1:
+               return [2, JD.sent().map((function(DD) {
+                 return jD(DD)
+               }))]
+           }
+         }))
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L337-L375` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L299-L300) · [Before (L337-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L337-L375)

```diff
-     function dp(pp, op, gp, Zp) {
-       return function(pp, op, gp, Zp) {
-         let Tp, zp = {},
-           Op = 0,
-           Dp = pp.nodes(),
-           ap = function(pp) {
-             let op = zp[pp.v],
-               Zp = zp[pp.w];
-             if (!op || !Zp) return;
-             let Op = gp(pp);
-             op.distance + Op < Zp.distance && (zp[pp.w] = {
-               distance: op.distance + Op,
-               predecessor: pp.v
-             }, Tp = !0)
-           },
-           Bp = function() {
- ... (23 more removed lines; see GitHub link above)
+     function rD(DD, JD) {
+       return xD(this, void 0, void 0, (function() {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L377-L378` → after: `L302-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L302-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L302-L316) · [Before (L377-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L377-L378)

```diff
-         return null != (gp = pp.outEdges(op)) ? gp : []
-       })
+         return dD(this, (function(kD) {
+           switch (kD.label) {
+             case 0:
+               return DD.items ? (FD = BD(DD.items).filter((function(DD) {
+                 return "file" === DD.kind
+               })), "drop" !== JD ? [2, FD] : [4, Promise.all(FD.map(LD))]) : [3, 2];
+             case 1:
+               return [2, GD(SD(kD.sent()))];
+             case 2:
+               return [2, GD(BD(DD.files).map((function(DD) {
+                 return jD(DD)
+               })))]
+           }
+         }))
+       }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L382-L383` → after: `L320-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L320-L323) · [Before (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L382-L383)

```diff
-       let op, gp = {},
-         Zp = [];
+       return DD.filter((function(DD) {
+         return -1 === tD.indexOf(DD.name)
+       }))
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L385-L387` → after: `L325-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L325-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L325-L329) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L385-L387)

```diff
-       function Tp(Zp) {
-         var zp, Op;
-         Zp in gp || (gp[Zp] = !0, op.push(Zp), null == (zp = pp.successors(Zp)) || zp.forEach(Tp), null == (Op = pp.predecessors(Zp)) || Op.forEach(Tp))
+     function BD(DD) {
+       if (null === DD) return [];
+       for (var JD = [], FD = 0; FD < DD.length; FD++) {
+         var kD = DD[FD];
+         JD.push(kD)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L389-L391` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L331) · [Before (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L389-L391)

```diff
-       return pp.nodes().forEach((function(pp) {
-         op = [], Tp(pp), op.length && Zp.push(op)
-       })), Zp
+       return JD
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L462-L491` → after: `L334-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L334-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L334-L337) · [Before (L462-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L462-L491)

```diff
-     function Rp(pp, op, gp, Zp) {
-       return function(pp, op, gp, Zp) {
-         let Tp, zp, Op = {},
-           Dp = new vp,
-           ap = function(pp) {
-             let op = pp.v !== Tp ? pp.v : pp.w,
-               Zp = Op[op];
-             if (!Zp) return;
-             let ap = gp(pp),
-               Bp = zp.distance + ap;
-             if (ap < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + pp + " Weight: " + ap);
-             Bp < Zp.distance && (Zp.distance = Bp, Zp.predecessor = Tp, Dp.decrease(op, Bp))
-           };
-         for (pp.nodes().forEach((function(pp) {
-             let gp = pp === op ? 0 : Number.POSITIVE_INFINITY;
-             Op[pp] = {
- ... (14 more removed lines; see GitHub link above)
+     function LD(DD) {
+       if ("function" !== typeof DD.webkitGetAsEntry) return fD(DD);
+       var JD = DD.webkitGetAsEntry();
+       return JD && JD.isDirectory ? qD(JD) : fD(DD)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L494-L497` → after: `L340-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L340-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L340-L343) · [Before (L494-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L494-L497)

```diff
-     function Fp(pp, op, gp) {
-       return pp.nodes().reduce((function(Zp, Tp) {
-         return Zp[Tp] = Rp(pp, Tp, op, gp), Zp
-       }), {})
+     function SD(DD) {
+       return DD.reduce((function(DD, JD) {
+         return pD(pD([], uD(DD), !1), uD(Array.isArray(JD) ? SD(JD) : [JD]), !1)
+       }), [])
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L501-L534` → after: `L347-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L347-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L347-L350) · [Before (L501-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L501-L534)

```diff
-       let op = 0,
-         gp = [],
-         Zp = {},
-         Tp = [];
- 
-       function zp(Op) {
-         var Dp;
-         let ap = Zp[Op] = {
-           onStack: !0,
-           lowlink: op,
-           index: op++
-         };
-         if (gp.push(Op), null == (Dp = pp.successors(Op)) || Dp.forEach((function(pp) {
-             if (pp in Zp) {
-               let op = Zp[pp];
-               null != op && op.onStack && (ap.lowlink = Math.min(ap.lowlink, op.index))
- ... (18 more removed lines; see GitHub link above)
+       var JD = DD.getAsFile();
+       if (!JD) return Promise.reject("".concat(DD, " is not a File"));
+       var FD = jD(JD);
+       return Promise.resolve(FD)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L538-L541` → after: `L354-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L354-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L354-L357) · [Before (L538-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L538-L541)

```diff
-       return Ap(pp).filter((function(op) {
-         var gp;
-         let Zp = op[0];
-         return !!Zp && (op.length > 1 || 1 === op.length && (null != (gp = pp.outEdges(Zp, Zp)) ? gp : []).length > 0)
+       return xD(this, void 0, void 0, (function() {
+         return dD(this, (function(JD) {
+           return [2, DD.isDirectory ? qD(DD) : ID(DD)]
+         }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L546-L579` → after: `L361-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L361-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L361-L388) · [Before (L546-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L546-L579)

```diff
-     function Jp(pp, op, gp) {
-       return function(pp, op, gp) {
-         let Zp = {},
-           Tp = pp.nodes();
-         return Tp.forEach((function(pp) {
-           let zp = {};
-           Zp[pp] = zp, zp[pp] = {
-             distance: 0,
-             predecessor: ""
-           }, Tp.forEach((function(op) {
-             pp !== op && (zp[op] = {
-               distance: Number.POSITIVE_INFINITY,
-               predecessor: ""
-             })
-           })), gp(pp).forEach((function(gp) {
-             let Zp = gp.v === pp ? gp.w : gp.v,
- ... (18 more removed lines; see GitHub link above)
+     function qD(DD) {
+       var JD = DD.createReader();
+       return new Promise((function(DD, FD) {
+         var kD = [];
+         ! function sD() {
+           var UD = this;
+           JD.readEntries((function(JD) {
+             return xD(UD, void 0, void 0, (function() {
+               var UD, xD, uD;
+               return dD(this, (function(dD) {
+                 switch (dD.label) {
+                   case 0:
+                     if (JD.length) return [3, 5];
+                     dD.label = 1;
+                   case 1:
+                     return dD.trys.push([1, 3, , 4]), [4, Promise.all(kD)];
+ ... (12 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L582-L586` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L393-L394) · [Before (L582-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L582-L586)

```diff
-         })), Zp
-       }(pp, op || sp, gp || function(op) {
-         var gp;
-         return null != (gp = pp.outEdges(op)) ? gp : []
-       })
+         }()
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L595-L603` → after: `L398-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L398-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L398-L409) · [Before (L595-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L595-L603)

```diff
-       let op = {},
-         gp = {},
-         Zp = [];
-       if (pp.sinks().forEach((function Tp(zp) {
-           var Op;
-           if (zp in gp) throw new Lp;
-           zp in op || (gp[zp] = !0, op[zp] = !0, null == (Op = pp.predecessors(zp)) || Op.forEach(Tp), delete gp[zp], Zp.push(zp))
-         })), Object.keys(op).length !== pp.nodeCount()) throw new Lp;
-       return Zp
+       return xD(this, void 0, void 0, (function() {
+         return dD(this, (function(JD) {
+           return [2, new Promise((function(JD, FD) {
+             DD.file((function(FD) {
+               var kD = jD(FD, DD.fullPath);
+               JD(kD)
+             }), (function(DD) {
+               FD(DD)
+             }))
+           }))]
+         }))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L607-L613` → after: `L414-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L414-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L414-L420) · [Before (L607-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L607-L613)

```diff
-       try {
-         kp(pp)
-       } catch (op) {
-         if (op instanceof Lp) return !1;
-         throw op
-       }
-       return !0
+       return function(DD) {
+         if (Array.isArray(DD)) return mD(DD)
+       }(DD) || function(DD) {
+         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
+       }(DD) || iD(DD) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L616-L626` → after: `L423-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L423-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L423-L431) · [Before (L616-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L616-L626)

```diff
-     function np(pp, op, gp, Zp, Tp) {
-       Array.isArray(op) || (op = [op]);
-       let zp = op => {
-           var gp;
-           return null != (gp = pp.isDirected() ? pp.successors(op) : pp.neighbors(op)) ? gp : []
-         },
-         Op = {};
-       return op.forEach((function(op) {
-         if (!pp.hasNode(op)) throw new Error("Graph does not have node: " + op);
-         Tp = Xp(pp, op, "post" === gp, Op, zp, Zp, Tp)
-       })), Tp
+     function ZD(DD, JD) {
+       var FD = Object.keys(DD);
+       if (Object.getOwnPropertySymbols) {
+         var kD = Object.getOwnPropertySymbols(DD);
+         JD && (kD = kD.filter((function(JD) {
+           return Object.getOwnPropertyDescriptor(DD, JD).enumerable
+         }))), FD.push.apply(FD, kD)
+       }
+       return FD
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L629-L632` → after: `L434-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L434-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L434-L443) · [Before (L629-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L629-L632)

```diff
-     function Xp(pp, op, gp, Zp, Tp, zp, Op) {
-       return op in Zp || (Zp[op] = !0, gp || (Op = zp(Op, op)), Tp(op).forEach((function(op) {
-         Op = Xp(pp, op, gp, Zp, Tp, zp, Op)
-       })), gp && (Op = zp(Op, op))), Op
+     function VD(DD) {
+       for (var JD = 1; JD < arguments.length; JD++) {
+         var FD = null != arguments[JD] ? arguments[JD] : {};
+         JD % 2 ? ZD(Object(FD), !0).forEach((function(JD) {
+           bD(DD, JD, FD[JD])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(DD, Object.getOwnPropertyDescriptors(FD)) : ZD(Object(FD)).forEach((function(JD) {
+           Object.defineProperty(DD, JD, Object.getOwnPropertyDescriptor(FD, JD))
+         }))
+       }
+       return DD
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L636-L638` → after: `L447-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L447-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L447-L452) · [Before (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L636-L638)

```diff
-       return np(pp, op, gp, (function(pp, op) {
-         return pp.push(op), pp
-       }), [])
+       return JD in DD ? Object.defineProperty(DD, JD, {
+         value: FD,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : DD[JD] = FD, DD
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L642` → after: `L456-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L456-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L456-L478) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L642)

```diff
-       return mp(pp, op, "post")
+       return function(DD) {
+         if (Array.isArray(DD)) return DD
+       }(DD) || function(DD, JD) {
+         var FD = null == DD ? null : "undefined" !== typeof Symbol && DD[Symbol.iterator] || DD["@@iterator"];
+         if (null == FD) return;
+         var kD, sD, UD = [],
+           xD = !0,
+           dD = !1;
+         try {
+           for (FD = FD.call(DD); !(xD = (kD = FD.next()).done) && (UD.push(kD.value), !JD || UD.length !== JD); xD = !0);
+         } catch (uD) {
+           dD = !0, sD = uD
+         } finally {
+           try {
+             xD || null == FD.return || FD.return()
+           } finally {
+ ... (7 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L646` → after: `L482-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L482-L486) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L646)

```diff
-       return mp(pp, op, "pre")
+       if (DD) {
+         if ("string" === typeof DD) return mD(DD, JD);
+         var FD = Object.prototype.toString.call(DD).slice(8, -1);
+         return "Object" === FD && DD.constructor && (FD = DD.constructor.name), "Map" === FD || "Set" === FD ? Array.from(DD) : "Arguments" === FD || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(FD) ? mD(DD, JD) : void 0
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L650-L677` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L490-L491) · [Before (L650-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L650-L677)

```diff
-       var gp;
-       let Zp, Tp = new ap,
-         zp = {},
-         Op = new vp;
- 
-       function Dp(pp) {
-         let gp = pp.v === Zp ? pp.w : pp.v,
-           Tp = Op.priority(gp);
-         if (void 0 !== Tp) {
-           let Dp = op(pp);
-           Dp < Tp && (zp[gp] = Zp, Op.decrease(gp, Dp))
-         }
-       }
-       if (0 === pp.nodeCount()) return Tp;
-       pp.nodes().forEach((function(pp) {
-         Op.add(pp, Number.POSITIVE_INFINITY), Tp.setNode(pp)
- ... (12 more removed lines; see GitHub link above)
+       (null == JD || JD > DD.length) && (JD = DD.length);
+       for (var FD = 0, kD = new Array(JD); FD < JD; FD++) kD[FD] = DD[FD];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L680-L699` → after: `L494-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L494-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L494-L503) · [Before (L680-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L680-L699)

```diff
- 
-     function wp(pp, op, gp, Zp) {
-       return function(pp, op, gp, Zp) {
-         if (void 0 === gp) return Rp(pp, op, gp, Zp);
-         let Tp = !1,
-           zp = pp.nodes();
-         for (let Op = 0; Op < zp.length; Op++) {
-           let Dp = zp[Op];
-           if (void 0 === Dp) continue;
-           let ap = Zp(Dp);
-           for (let pp = 0; pp < ap.length; pp++) {
-             let op = ap[pp];
-             if (!op) continue;
-             let Zp = op.v === Dp ? op.v : op.w;
-             gp({
-               v: Zp,
- ... (4 more removed lines; see GitHub link above)
+     var KD = "file-invalid-type",
+       ED = "file-too-large",
+       YD = "file-too-small",
+       MD = "too-many-files",
+       ND = function(DD) {
+         DD = Array.isArray(DD) && 1 === DD.length ? DD[0] : DD;
+         var JD = Array.isArray(DD) ? "one of ".concat(DD.join(", ")) : DD;
+         return {
+           code: KD,
+           message: "File type must be ".concat(JD)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L701-L705` → after: `L505-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L505-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L505-L525) · [Before (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L701-L705)

```diff
-         return Rp(pp, op, gp, Zp)
-       }(pp, op, gp, null != Zp ? Zp : op => {
-         var gp;
-         return null != (gp = pp.outEdges(op)) ? gp : []
-       })
+       },
+       aD = function(DD) {
+         return {
+           code: ED,
+           message: "File is larger than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
+         }
+       },
+       RD = function(DD) {
+         return {
+           code: YD,
+           message: "File is smaller than ".concat(DD, " ").concat(1 === DD ? "byte" : "bytes")
+         }
+       },
+       HD = {
+         code: MD,
+         message: "Too many files"
+ ... (5 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L709-L712` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L528-L536) · [Before (L709-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L709-L712)

```diff
-     function Hp(pp, op, gp, Zp) {
-       let Tp = Zp;
-       for (; pp.hasNode(Tp);) Tp = po(Zp);
-       return gp.dummy = op, pp.setNode(Tp, gp), Tp
+     function gD(DD, JD, FD) {
+       if (vD(DD.size))
+         if (vD(JD) && vD(FD)) {
+           if (DD.size > FD) return [!1, aD(FD)];
+           if (DD.size < JD) return [!1, RD(JD)]
+         } else {
+           if (vD(JD) && DD.size < JD) return [!1, RD(JD)];
+           if (vD(FD) && DD.size > FD) return [!1, aD(FD)]
+         } return [!0, null]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L716-L723` → after: `L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L540) · [Before (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L716-L723)

```diff
-       let op = new Pp({
-         multigraph: pp.isMultigraph()
-       }).setGraph(pp.graph());
-       return pp.nodes().forEach((gp => {
-         pp.children(gp).length || op.setNode(gp, pp.node(gp))
-       })), pp.edges().forEach((gp => {
-         op.setEdge(gp, pp.edge(gp))
-       })), op
+       return void 0 !== DD && null !== DD
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L726-L737` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L543-L544) · [Before (L726-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L726-L737)

```diff
-     function xp(pp, op) {
-       let gp, Zp, Tp = pp.x,
-         zp = pp.y,
-         Op = op.x - Tp,
-         Dp = op.y - zp,
-         ap = pp.width / 2,
-         Bp = pp.height / 2;
-       if (!Op && !Dp) throw new Error("Not possible to find intersection inside of the rectangle");
-       return Math.abs(Dp) * ap > Math.abs(Op) * Bp ? (Dp < 0 && (Bp = -Bp), gp = Bp * Op / Dp, Zp = Bp) : (Op < 0 && (ap = -ap), gp = ap, Zp = ap * Dp / Op), {
-         x: Tp + gp,
-         y: zp + Zp
-       }
+     function PD(DD) {
+       return "function" === typeof DD.isPropagationStopped ? DD.isPropagationStopped() : "undefined" !== typeof DD.cancelBubble && DD.cancelBubble
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L741-L746` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L548-L550) · [Before (L741-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L741-L746)

```diff
-       let op = oo(ep(pp) + 1).map((() => []));
-       return pp.nodes().forEach((gp => {
-         let Zp = pp.node(gp),
-           Tp = Zp.rank;
-         void 0 !== Tp && (op[Tp] || (op[Tp] = []), op[Tp][Zp.order] = gp)
-       })), op
+       return DD.dataTransfer ? Array.prototype.some.call(DD.dataTransfer.types, (function(DD) {
+         return "Files" === DD || "application/x-moz-file" === DD
+       })) : !!DD.target && !!DD.target.files
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L749-L754` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L553-L554) · [Before (L749-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L749-L754)

```diff
-     function Ep(pp, op, gp, Zp) {
-       let Tp = {
-         width: 0,
-         height: 0
-       };
-       return arguments.length >= 4 && (Tp.rank = gp, Tp.order = Zp), Hp(pp, "border", Tp, op)
+     function OD(DD) {
+       DD.preventDefault()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L758-L769` → after: `L557-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L557-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L557-L563) · [Before (L758-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L758-L769)

```diff
-     function tp(pp, op) {
-       if (op.length > hp) {
-         let gp = function(pp) {
-           let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hp,
-             gp = [];
-           for (let Zp = 0; Zp < pp.length; Zp += op) {
-             let Tp = pp.slice(Zp, Zp + op);
-             gp.push(Tp)
-           }
-           return gp
-         }(op);
-         return pp(...gp.map((op => pp(...op))))
+     function QD() {
+       for (var DD = arguments.length, JD = new Array(DD), FD = 0; FD < DD; FD++) JD[FD] = arguments[FD];
+       return function(DD) {
+         for (var FD = arguments.length, kD = new Array(FD > 1 ? FD - 1 : 0), sD = 1; sD < FD; sD++) kD[sD - 1] = arguments[sD];
+         return JD.some((function(JD) {
+           return !PD(DD) && JD && JD.apply(void 0, [DD].concat(kD)), PD(DD)
+         }))
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L775-L788` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L568) · [Before (L775-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L775-L788)

```diff
-       let op = pp.nodes().map((op => {
-         let gp = pp.node(op).rank;
-         return void 0 === gp ? Number.MIN_VALUE : gp
-       }));
-       return tp(Math.max, op)
-     }
- 
-     function fp(pp, op) {
-       let gp = Date.now();
-       try {
-         return op()
-       } finally {
-         console.log(pp + " time: " + (Date.now() - gp) + "ms")
-       }
+       return "audio/*" === DD || "video/*" === DD || "image/*" === DD || "text/*" === DD || /\w+\/[-+.\w]+/g.test(DD)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L791-L792` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L571-L572) · [Before (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L791-L792)

```diff
-     function Kp(pp, op) {
-       return op()
+     function wD(DD) {
+       return /^.*\.[\w]+$/.test(DD)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L794` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L574-L577) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L794)

```diff
-     var Np = 0;
+     var WD = ["children"],
+       AD = ["open"],
+       DJ = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       JJ = ["refKey", "onChange", "onClick"];
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L797` → after: `L580-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L580-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/153.js#L580-L586) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/153.js#L797)

```diff
-       return pp + "" + ++Np
+       return function(DD) {
+         if (Array.isArray(DD)) return UJ(DD)
+       }(DD) || function(DD) {
+         if ("undefined" !== typeof Symbol && null != DD[Symbol.iterator] || null != DD["@@iterator"]) return Array.from(DD)
+       }(DD) || sJ(DD) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
```
