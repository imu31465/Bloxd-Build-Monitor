# Changed — Bundle Modifications Report (Part 078 / 144)

- **Updated at**: `2026-12-05T01:45 JST`
- **Part**: `78 / 144` (**367** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 077](part-077.md) · [Part 079 →](part-079.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/706.js` (d74n7s.47e0d8cb → tjvbl.ddc90569 · continued)

- **File**: `bundles/bloxd.io/chunks/js/706.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50)

#### 1. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/706.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/706.js#L4)

```diff
-   67190: (ss, ds, xs) => {
+   67073: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/706.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/706.js#L6)

```diff
-       postprocessVertexShader: () => Ys
+       WorldCodeAiOutOfUsage: () => fF
```

#### 3. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L8-L11` → after: `L8-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L8-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/706.js#L8-L73) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/706.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "postprocessVertexShader",
-       Gs = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(83),
+       sF = IF(1294),
+       AF = IF.n(sF),
+       uF = IF(1393),
+       iF = IF(1714),
+       bF = IF(2460),
+       oF = IF(1307),
+       rF = IF(1625),
+       GF = IF(56261),
+       kF = IF(56258),
+       QF = IF(1756),
+       YF = IF(1322),
+       zF = IF(4029);
+     const BF = new class {
+       constructor() {
+         this.unanswered = new Map
+ ... (50 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L13-L14` → after: `L75-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L75-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/706.js#L75-L185) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/706.js#L13-L14)

```diff
-       name: Bs,
-       shader: Gs
+       rateChanged: "superBotXdTopUp:rateChanged",
+       failed: "superBotXdTopUp:failed",
+       unreachable: "superBotXdTopUp:unreachable"
+     };
+ 
+     function pF(FF) {
+       let {
+         title: cF,
+         typedGems: IF,
+         usagePointsPerGem: sF,
+         topUp: bF,
+         extraButton: oF,
+         onToppedUp: rF,
+         onNotEnoughGems: GF
+       } = FF;
+       const {
+ ... (95 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/706.js` (Changed code · before: `L16` → after: `L187-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-743fdb7251f359a1a2cc49ca9e4b0b2ff6c06cf564aaee689e455c5a441aaa50) · [After (L187-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/706.js#L187-L321) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/706.js#L16)

```diff
-   }
+     IF(67079);
+ 
+     function fF(FF) {
+       var cF;
+       let {
+         kind: IF,
+         typedGems: sF,
+         onGetHyperRank: kF,
+         onNotEnoughGems: QF,
+         onUseBotXd: YF,
+         onAsk: zF
+       } = FF;
+       const {
+         t: SF
+       } = (0, uF.F)(), VF = (0, GF.J)(), {
+         status: RF,
+ ... (119 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/707.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/707.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203)

#### 1. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L4)

```diff
-   67219: (ss, ds, xs) => {
+   67082: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L6)

```diff
-       WorldCodeAiOutOfUsage: () => Rs
+       WorldCodeAiNotEnoughGems: () => kF
```

#### 3. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L8-L9` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L8) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L8-L9)

```diff
-     var fs = xs(66),
-       Bs = xs(1311),
+     var KF = IF(1294),
```

#### 4. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L11-L78` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L10-L16) · [Before (L11-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L11-L78)

```diff
-       Ys = xs(1418),
-       Xs = xs(1774),
-       rs = xs(2515),
-       Es = xs(1325),
-       qs = xs(1676),
-       Ns = xs(56349),
-       Ks = xs(56347),
-       ws = xs(1831),
-       Ls = xs(1339),
-       Vs = xs(4095);
-     const Fs = new class {
-       constructor() {
-         this.unanswered = new Map
-       }
-       async buy(ss, ds) {
-         const xs = await Ls.userContextManager.getCurrentUserContext(),
- ... (52 more removed lines; see GitHub link above)
+       AF = IF(1393),
+       uF = IF(4029),
+       iF = IF(1714),
+       bF = IF(1598),
+       oF = IF(3722),
+       rF = (IF(67079), IF(1490));
+     const GF = "\0";
```

#### 5. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L82-L88` → after: `L20-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L20-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L20-L22) · [Before (L82-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L82-L88)

```diff
-         title: ds,
-         typedGems: xs,
-         usagePointsPerGem: Bs,
-         topUp: rs,
-         extraButton: Es,
-         onToppedUp: qs,
-         onNotEnoughGems: Ns
+         gems: cF,
+         onCancel: IF,
+         onGetGems: KF
```

#### 6. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L92-L124` → after: `L26-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L26-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L26-L60) · [Before (L92-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L92-L124)

```diff
-       } = (0, Ys.I)(), Ls = (0, Vs.usePremiumCurrencyBalance)(), Fs = (0, fs.useRef)(null), [is, es] = (0, fs.useState)(null === xs ? null : String(xs)), Rs = null !== is && void 0 !== is ? is : String(function(ss) {
-         return Math.max(Ks.i, Math.min(100, null !== ss && void 0 !== ss ? ss : 100))
-       }(Ls));
-       (0, fs.useEffect)((() => {
-         null === is && null !== Ls && null !== Fs.current && (Fs.current.value = Rs, es(Rs))
-       }), [is, Ls, Rs]);
-       const [Ss, bs] = (0, fs.useState)(!1), [Ws, cs] = (0, fs.useState)(null), Hs = function(ss) {
-         return /^\d+$/.test(ss.trim()) ? Number(ss.trim()) : 0
-       }(Rs), vs = Hs < Ks.i, Us = async () => {
-         if (vs || null === Bs || Ss) return;
-         bs(!0), cs(null), es(Rs);
-         const ss = await rs.buy(Hs, Bs);
-         switch (bs(!1), ss.outcome) {
-           case "toppedUp":
-             return void qs(ss.usageLeft);
-           case "notEnoughGems":
- ... (17 more removed lines; see GitHub link above)
+       } = (0, AF.F)(), QF = (0, uF.usePremiumCurrencyBalance)(), YF = kF("superBotXdTopUp:notEnoughCost", {
+         cost: `${GF}cost${GF}`,
+         balance: `${GF}balance${GF}`
+       });
+       return (0, rF.jsx)(bF.f, {
+         className: "WorldCodeAiNotEnoughGems",
+         title: "homePage:premiumCurrencyNotEnough",
+         subtitle: (0, rF.jsx)(rF.Fragment, {
+           children: YF.split(GF).map(((FF, IF) => IF % 2 === 0 ? FF : (0, rF.jsx)(oF.e, {
+             className: "WorldCodeAiGemAmount",
+             amount: "cost" === FF ? cF : QF
+           }, FF)))
+         }),
+         footer: (0, rF.jsxs)("div", {
+           className: sF()("WorldCodeAiNotEnoughGemsButtons", null === KF && "WorldCodeAiNotEnoughGemsButtons-single"),
+           children: [null === KF && (0, rF.jsx)(iF.e, {
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L127-L317` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L63) · [Before (L127-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L127-L317)

```diff
-         }), (0, us.jsxs)("div", {
-           className: "WorldCodeAiTopUpEntry",
-           children: [(0, us.jsx)(ps.e, {
-             className: "WorldCodeAiTopUpGem"
-           }), (0, us.jsx)(Os.e, {
-             domRef: Fs,
-             className: "WorldCodeAiTopUpInput",
-             inputMode: "numeric",
-             maxLength: 9,
-             defaultValue: Rs,
-             ariaLabel: ws("superBotXdTopUp:gemsToSpend"),
-             onValueChange: ss => {
-               es(ss), cs(null)
-             },
-             onEnter: () => {
-               Us()
- ... (175 more removed lines; see GitHub link above)
+         })
```

#### 8. `bundles/bloxd.io/chunks/js/707.js` (Changed code · before: `L321` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-e4868ba33b912b828300fc4e4fe3f23627625fd6d27fdef6bc97e0ee7bc84203) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/707.js#L67) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/707.js#L321)

```diff
-   67224: () => {}
+   67079: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/708.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/708.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692)

#### 1. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/708.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/708.js#L4)

```diff
-   67226: (ss, ds, xs) => {
+   67109: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/708.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/708.js#L6)

```diff
-       WorldCodeAiNotEnoughGems: () => Ks
+       particlesPixelShader: () => RF
```

#### 3. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L8-L64` → after: `L8-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/708.js#L8-L34) · [Before (L8-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/708.js#L8-L64)

```diff
-     var fs = xs(1311),
-       Bs = xs.n(fs),
-       Gs = xs(1418),
-       Ys = xs(4095),
-       Xs = xs(1774),
-       rs = xs(1644),
-       Es = xs(3808),
-       qs = (xs(67224), xs(1518));
-     const Ns = "\0";
- 
-     function Ks(ss) {
-       let {
-         gems: ds,
-         onCancel: xs,
-         onGetGems: fs
-       } = ss;
- ... (41 more removed lines; see GitHub link above)
+     var KF = IF(43316),
+       sF = IF(56914),
+       AF = IF(56920),
+       uF = IF(57014),
+       iF = IF(56984),
+       bF = IF(56812),
+       oF = IF(56738),
+       rF = IF(56990),
+       GF = IF(57022),
+       kF = IF(57028),
+       QF = IF(57053),
+       YF = IF(57058);
+     const zF = "geometryRenderingFragment",
+       BF = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
+     KF.e.IncludesShadersStore[zF] || (KF.e.IncludesShadersStore[zF] = BF);
+     const JF = {
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/708.js` (Changed code · before: `L66-L67` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0a7bb5e152886d4e640d0177f01dc98af177514b5ff82818e85c93244f010692) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/708.js#L36) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/708.js#L66-L67)

```diff
-   },
-   67224: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/709.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/709.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9)

#### 1. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/709.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/709.js#L4-L6)

```diff
-   67239: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       particlesPixelShader: () => gs
+   67132: (FF, cF, IF) => {
+     IF.d(cF, {
+       allocateF64Mat4: () => sF
```

#### 2. `bundles/bloxd.io/chunks/js/709.js` (Changed code · before: `L8-L34` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3e2975e7f5b8daca6a5da925a300bdf6d3af5b8f969725c7966bb64cdb05a1a9) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/709.js#L8-L11) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/709.js#L8-L34)

```diff
-     var fs = xs(43583),
-       Bs = xs(56953),
-       Gs = xs(56958),
-       Ys = xs(57037),
-       Xs = xs(57006),
-       rs = xs(56856),
-       Es = xs(56798),
-       qs = xs(57015),
-       Ns = xs(57045),
-       Ks = xs(57051),
-       ws = xs(57074),
-       Ls = xs(57081);
-     const Vs = "geometryRenderingFragment",
-       Fs = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nfloat geometryCoverage=geometryColor.a>0.4 ? 1.0 : 0.0;\n#ifdef PREPASS_COLOR\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_COLOR_INDEX,geometryColor);\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_I … [truncated]
-     fs.d.IncludesShadersStore[Vs] || (fs.d.IncludesShadersStore[Vs] = Fs);
-     const is = {
- ... (11 more removed lines; see GitHub link above)
+     var KF = IF(56562);
+ 
+     function sF() {
+       return new KF.h(16)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/710.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/710.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f)

#### 1. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/710.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/710.js#L4-L6)

```diff
-   67265: (ss, ds, xs) => {
-     xs.d(ds, {
-       allocateF64Mat4: () => Bs
+   67140: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       applyLightFoOffset: () => uF,
+       getFloatingOriginOffset: () => sF,
+       lightFoVersion: () => AF,
+       wrapRenderableForFO: () => iF
```

#### 2. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L8` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/710.js#L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/710.js#L8)

```diff
-     var fs = xs(56648);
+     var KF = IF(56570);
```

#### 3. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L10-L11` → after: `L13-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L13-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/710.js#L13-L25) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/710.js#L10-L11)

```diff
-     function Bs() {
-       return new fs.e(16)
+     function sF(FF) {
+       const cF = FF.camera;
+       if (!cF) return {
+         x: 0,
+         y: 0,
+         z: 0
+       };
+       const IF = cF.worldMatrix;
+       return {
+         x: IF[12],
+         y: IF[13],
+         z: IF[14]
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/710.js` (Changed code · before: `L13` → after: `L27-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-98dbfc87750b43dc9efb02aa93edcfffab37fb4011c4bc2ac2df4f66766de55f) · [After (L27-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/710.js#L27-L58) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/710.js#L13)

```diff
-     Bs["@@MAT4_STORAGE_F64@@"] = !0
+ 
+     function AF(FF) {
+       return FF.camera ? FF.camera.worldMatrixVersion : 0
+     }
+ 
+     function uF(FF, cF) {
+       const IF = cF.camera?.worldMatrix;
+       if (!IF) return;
+       const sF = IF[12],
+         AF = IF[13],
+         uF = IF[14];
+       let iF = 0;
+       for (const bF of cF.lights) {
+         if (iF >= KF.c) break;
+         if (!bF._writeLightUbo) continue;
+         const cF = 4 + 16 * iF,
+ ... (16 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/711.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/711.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2)

#### 1. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L4-L25` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/711.js#L4-L9) · [Before (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/711.js#L4-L25)

```diff
-   67273: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       applyLightFoOffset: () => Ys,
-       getFloatingOriginOffset: () => Bs,
-       lightFoVersion: () => Gs,
-       wrapRenderableForFO: () => Xs
-     });
-     var fs = xs(56655);
- 
-     function Bs(ss) {
-       const ds = ss.camera;
-       if (!ds) return {
-         x: 0,
-         y: 0,
-         z: 0
-       };
- ... (6 more removed lines; see GitHub link above)
+   67145: (FF, cF, IF) => {
+     function KF(FF, cF, IF, KF, sF, AF, uF) {
+       const iF = cF,
+         bF = KF,
+         oF = IF;
+       FF[oF + 0] = iF[bF + 0], FF[oF + 1] = iF[bF + 1], FF[oF + 2] = iF[bF + 2], FF[oF + 3] = iF[bF + 3], FF[oF + 4] = iF[bF + 4], FF[oF + 5] = iF[bF + 5], FF[oF + 6] = iF[bF + 6], FF[oF + 7] = iF[bF + 7], FF[oF + 8] = iF[bF + 8], FF[oF + 9] = iF[bF + 9], FF[oF + 10] = iF[bF + 10 … [truncated]
```

#### 2. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L29-L48` → after: `L13-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/711.js#L13-L17) · [Before (L29-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/711.js#L29-L48)

```diff
-       return ss.camera ? ss.camera.worldMatrixVersion : 0
-     }
- 
-     function Ys(ss, ds) {
-       const xs = ds.camera?.worldMatrix;
-       if (!xs) return;
-       const Bs = xs[12],
-         Gs = xs[13],
-         Ys = xs[14];
-       let Xs = 0;
-       for (const rs of ds.lights) {
-         if (Xs >= fs.b) break;
-         if (!rs._writeLightUbo) continue;
-         const ds = 4 + 16 * Xs,
-           xs = ss[ds + 3];
-         if (0 === xs || 2 === xs) {
- ... (4 more removed lines; see GitHub link above)
+       return (cF, IF, sF, AF) => {
+         const uF = FF.camera;
+         if (!uF) return void KF(cF, IF, sF, AF, 0, 0, 0);
+         const iF = uF.worldMatrix;
+         KF(cF, IF, sF, AF, iF[12], iF[13], iF[14])
```

#### 3. `bundles/bloxd.io/chunks/js/711.js` (Changed code · before: `L51-L58` → after: `L20-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-d71462465a8d321393f68d1e241cbda92ff8f294a0d8e27b7e4329f69a3f3ab2) · [After (L20-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/711.js#L20-L23) · [Before (L51-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/711.js#L51-L58)

```diff
- 
-     function Xs(ss, ds, xs) {
-       let fs = -1;
-       return () => {
-         const Bs = ds.camera ? ds.camera.worldMatrixVersion : -1;
-         Bs !== fs && (xs(), fs = Bs), ss()
-       }
-     }
+     IF.r(cF), IF.d(cF, {
+       makePackMeshWorld: () => sF,
+       packMat4IntoF32WithOffset: () => KF
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/712.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/712.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a)

#### 1. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/712.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/712.js#L4-L9)

```diff
-   67278: (ss, ds, xs) => {
-     function fs(ss, ds, xs, fs, Bs, Gs, Ys) {
-       const Xs = ds,
-         rs = fs,
-         Es = xs;
-       ss[Es + 0] = Xs[rs + 0], ss[Es + 1] = Xs[rs + 1], ss[Es + 2] = Xs[rs + 2], ss[Es + 3] = Xs[rs + 3], ss[Es + 4] = Xs[rs + 4], ss[Es + 5] = Xs[rs + 5], ss[Es + 6] = Xs[rs + 6], ss[Es + 7] = Xs[rs + 7], ss[Es + 8] = Xs[rs + 8], ss[Es + 9] = Xs[rs + 9], ss[Es + 10] = Xs[rs + 10 … [truncated]
+   67147: (FF, cF, IF) => {
+     function KF(FF) {
+       return FF.features.has("timestamp-query")
```

#### 2. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L13-L18` → after: `L10-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L10-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/712.js#L10-L75) · [Before (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/712.js#L13-L18)

```diff
-       return (ds, xs, Bs, Gs) => {
-         const Ys = ss.camera;
-         if (!Ys) return void fs(ds, xs, Bs, Gs, 0, 0, 0);
-         const Xs = Ys.worldMatrix;
-         fs(ds, xs, Bs, Gs, Xs[12], Xs[13], Xs[14])
-       }
+       return KF(FF) ? {
+         device: FF,
+         markerPipeline: FF.createComputePipeline({
+           layout: "auto",
+           compute: {
+             module: FF.createShaderModule({
+               code: "@compute @workgroup_size(1) fn main() {}"
+             }),
+             entryPoint: "main"
+           }
+         }),
+         querySet: FF.createQuerySet({
+           type: "timestamp",
+           count: 2
+         }),
+         resolveBuf: FF.createBuffer({
+ ... (50 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/712.js` (Changed code · before: `L21-L22` → after: `L78-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1aR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-f84ff92a97dcfd2e07ddd7745eafe333f20f6637e82dd1daf55d3e4ea0b0ba1a) · [After (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/712.js#L78-L83) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/712.js#L21-L22)

```diff
-       makePackMeshWorld: () => Bs,
-       packMat4IntoF32WithOffset: () => fs
+       createGpuFrameTimer: () => sF,
+       destroyGpuFrameTimer: () => bF,
+       gpuFrameTimerBegin: () => AF,
+       gpuFrameTimerEnd: () => uF,
+       gpuFrameTimerResolve: () => iF,
+       gpuTimingSupportedFor: () => KF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/713.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/713.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d)

#### 1. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L4-L32` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/713.js#L4-L7) · [Before (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/713.js#L4-L32)

```diff
-   67285: (ss, ds, xs) => {
-     function fs(ss) {
-       return ss.features.has("timestamp-query")
-     }
- 
-     function Bs(ss) {
-       return fs(ss) ? {
-         device: ss,
-         markerPipeline: ss.createComputePipeline({
-           layout: "auto",
-           compute: {
-             module: ss.createShaderModule({
-               code: "@compute @workgroup_size(1) fn main() {}"
-             }),
-             entryPoint: "main"
-           }
- ... (13 more removed lines; see GitHub link above)
+   67156: (FF, cF, IF) => {
+     function KF(FF, cF) {
+       for (const IF of FF._frameGraph._tasks)
+         if (IF?._config && IF._colorAttachment && (IF._config.rt === cF.scRT || IF._config.rst === cF.scRT)) return IF
```

#### 2. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L36-L68` → after: `L11-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/713.js#L11-L20) · [Before (L36-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/713.js#L36-L68)

```diff
-       const xs = ds.beginComputePass({
-         timestampWrites: {
-           querySet: ss.querySet,
-           beginningOfPassWriteIndex: 0
-         }
-       });
-       xs.setPipeline(ss.markerPipeline), xs.dispatchWorkgroups(1), xs.end()
-     }
- 
-     function Ys(ss, ds) {
-       const xs = ds.beginComputePass({
-         timestampWrites: {
-           querySet: ss.querySet,
-           endOfPassWriteIndex: 1
-         }
-       });
- ... (17 more removed lines; see GitHub link above)
+       const IF = FF._renderingContexts[FF._renderingContexts.length - 1];
+       if (!IF?._frameGraph) return;
+       const sF = KF(cF, FF);
+       if (!sF) return;
+       if (1 === FF.msaaSamples) return void(sF._config.clr = !1);
+       const AF = sF.enabled;
+       sF._config.clr = !0, sF.enabled = !1, cF._beforeRender.unshift((() => {
+         const cF = KF(IF, FF),
+           uF = cF?._config.rst === FF.scRT && cF._config.rt._colorView;
+         sF.enabled = !!uF && AF, sF._config.clr = !uF, uF && (sF._colorAttachment.view = uF)
```

#### 3. `bundles/bloxd.io/chunks/js/713.js` (Changed code · before: `L78-L83` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-9f9e9311b8b85a3dc23004891a3c154ce5578cc5a208ded1d7dd286b5e8e4a4d) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/713.js#L24) · [Before (L78-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/713.js#L78-L83)

```diff
-       createGpuFrameTimer: () => Bs,
-       destroyGpuFrameTimer: () => rs,
-       gpuFrameTimerBegin: () => Gs,
-       gpuFrameTimerEnd: () => Ys,
-       gpuFrameTimerResolve: () => Xs,
-       gpuTimingSupportedFor: () => fs
+       configureSwapchainOverlayScene: () => sF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/714.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/714.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a)

#### 1. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L4-L7` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/714.js#L4-L11) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/714.js#L4-L7)

```diff
-   67289: (ss, ds, xs) => {
-     function fs(ss, ds) {
-       for (const xs of ss._frameGraph._tasks)
-         if (xs?._config && xs._colorAttachment && (xs._config.rt === ds.scRT || xs._config.rst === ds.scRT)) return xs
+   67162: (FF, cF, IF) => {
+     IF.d(cF, {
+       createShadowTask: () => AF
+     });
+     var KF = null;
+ 
+     function sF(FF) {
+       return KF?.get(FF)
```

#### 2. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L11-L21` → after: `L15-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L15-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/714.js#L15-L71) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/714.js#L11-L21)

```diff
-       const xs = ss._renderingContexts[ss._renderingContexts.length - 1];
-       if (!xs?._frameGraph) return;
-       const Bs = fs(ds, ss);
-       if (!Bs) return;
-       if (1 === ss.msaaSamples) return void(Bs._config.clr = !1);
-       const Gs = Bs.enabled;
-       Bs._config.clr = !0, Bs.enabled = !1, ds._beforeRender.unshift((() => {
-         const ds = fs(xs, ss),
-           Ys = ds?._config.rst === ss.scRT && ds._config.rt._colorView;
-         Bs.enabled = !!Ys && Gs, Bs._config.clr = !Ys, Ys && (Bs._colorAttachment.view = Ys)
-       }))
+       const IF = new Set;
+       0;
+       const KF = {
+         name: "ZG",
+         engine: FF,
+         bB: cF,
+         _passes: [],
+         async _preload() {
+           const FF = [];
+           for (const IF of cF.lights) {
+             const cF = IF.shadowGenerator,
+               KF = cF ? sF(cF) : null;
+             cF?._preloadShadowTask && KF && FF.push(uF(cF, KF))
+           }
+           await Promise.all(FF)
+         },
+ ... (41 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/714.js` (Changed code · before: `L23-L25` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c6026260399429826c363714f6905882bae15bc8e22e9d40de110120b134787a) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/714.js#L73-L75) · [Before (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/714.js#L23-L25)

```diff
-     xs.r(ds), xs.d(ds, {
-       configureSwapchainOverlayScene: () => Bs
-     })
+     async function uF(FF, cF) {
+       FF._preloadPending = cF, await (FF._preloadShadowTask?.(cF)), FF._preloadPending === cF && (FF._preloadPending = void 0)
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/715.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/715.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3)

#### 1. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/715.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/715.js#L4-L6)

```diff
-   67292: (ss, ds, xs) => {
-     xs.d(ds, {
-       createShadowTask: () => Gs
+   67167: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       A: () => oF,
+       B: () => GF,
+       C: () => rF,
+       X: () => kF
```

#### 2. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L8` → after: `L11-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L11-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/715.js#L11-L69) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/715.js#L8)

```diff
-     var fs = null;
+     var KF = IF(56551),
+       sF = (FF, cF) => FF.order - cF.order;
+ 
+     function AF(FF, cF, IF) {
+       FF.pendingDisposers.set(cF, IF)
+     }
+ 
+     function uF(FF, cF, IF) {
+       IF && FF.pendingDisposers.get(cF) === IF && FF.pendingDisposers.delete(cF)
+     }
+     var iF = null,
+       bF = null;
+ 
+     function oF(FF, cF, IF, KF) {
+       if (!cF || IF.material !== cF) return KF ?? Promise.resolve();
+       const sF = GF(FF, cF._buildGroup, IF);
+ ... (43 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L11` → after: `L72-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L72-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/715.js#L72-L282) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/715.js#L11)

```diff
-       return fs?.get(ss)
+       const cF = {
+           lY: !1,
+           error: null,
+           active: new Set,
+           chains: new WeakMap,
+           generations: new WeakMap,
+           installed: new WeakMap,
+           installedMeshes: new Set,
+           pendingDisposers: new WeakMap,
+           tail: null
+         },
+         IF = FF,
+         oF = {
+           queue: (IF, rF) => {
+             const GF = (cF.generations.get(rF) ?? 0) + 1,
+               kF = rF.material;
+ ... (195 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/715.js` (Changed code · before: `L15-L74` → after: `L286-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3640bc0070b2fcd1fc8cd5beb2496483eb5a558f40c91bf5a371e6f8765fd8c3) · [After (L286-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/715.js#L286-L288) · [Before (L15-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/715.js#L15-L74)

```diff
-       const xs = new Set;
-       0;
-       const fs = {
-         name: "lE",
-         engine: ss,
-         Dw: ds,
-         _passes: [],
-         async _preload() {
-           const ss = [];
-           for (const xs of ds.lights) {
-             const ds = xs.shadowGenerator,
-               fs = ds ? Bs(ds) : null;
-             ds?._preloadShadowTask && fs && ss.push(Ys(ds, fs))
-           }
-           await Promise.all(ss)
-         },
- ... (44 more removed lines; see GitHub link above)
+       if (!cF.lY) return;
+       const IF = FF._disposables.splice(0);
+       for (const KF of IF) KF()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/716.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/716.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711)

#### 1. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/716.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/716.js#L4)

```diff
-   67296: (ss, ds, xs) => {
+   67192: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/716.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/716.js#L6-L9)

```diff
-       A: () => Es,
-       B: () => Ns,
-       C: () => qs,
-       X: () => Ks
+       postprocessVertexShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/716.js` (Changed code · before: `L11-L288` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a86b409639122fc9fb33ecc7c72a09005328bb90332af218e23a1a01c98d3711) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/716.js#L8-L14) · [Before (L11-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/716.js#L11-L288)

```diff
-     var fs = xs(56637),
-       Bs = (ss, ds) => ss.order - ds.order;
- 
-     function Gs(ss, ds, xs) {
-       ss.pendingDisposers.set(ds, xs)
-     }
- 
-     function Ys(ss, ds, xs) {
-       xs && ss.pendingDisposers.get(ds) === xs && ss.pendingDisposers.delete(ds)
-     }
-     var Xs = null,
-       rs = null;
- 
-     function Es(ss, ds, xs, fs) {
-       if (!ds || xs.material !== ds) return fs ?? Promise.resolve();
-       const Bs = Ns(ss, ds._buildGroup, xs);
- ... (262 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     const sF = "postprocessVertexShader",
+       AF = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/717.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/717.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4)

#### 1. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/717.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/717.js#L4)

```diff
-   67318: (ss, ds, xs) => {
+   67212: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/717.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/717.js#L6)

```diff
-       postprocessVertexShaderWGSL: () => Ys
+       lod3DPixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/717.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-0279c5e12c7e7202e41d95bb71e97f8b40c56684031db5906c3cc438047dcaf4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/717.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/717.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "postprocessVertexShader",
-       Gs = "attribute position: vec2<f32>;uniform scale: vec2<f32>;varying vUV: vec2<f32>;const madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vUV=(vertexInputs.posi … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "lod3DPixelShader",
+       AF = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/718.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/718.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce)

#### 1. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/718.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/718.js#L4)

```diff
-   67327: (ss, ds, xs) => {
+   67220: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/718.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/718.js#L6)

```diff
-       lod3DPixelShader: () => Ys
+       lodCubePixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/718.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bceR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-ae55d4c07338a6cde22786d60fa7832c084a638111c0bc8a15860a2a97e19bce) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/718.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/718.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "lod3DPixelShader",
-       Gs = "precision highp float;precision highp sampler3D;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler3D textureSampler;uniform float lod;uniform float slice;uniform int gamma;void main(void)\n{ivec3 textureCoordinates=ivec3(vUV*vec2(textureSize(t … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "lodCubePixelShader",
+       AF = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/719.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/719.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523)

#### 1. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/719.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/719.js#L4)

```diff
-   67331: (ss, ds, xs) => {
+   67229: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/719.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/719.js#L6)

```diff
-       lodCubePixelShader: () => Ys
+       lodPixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/719.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-1112f5950b43f5f11ebb33a8dcb7acae5d69cbfc4876c5f13f92dbe61dff9523) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/719.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/719.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "lodCubePixelShader",
-       Gs = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform samplerCube textureSampler;uniform float lod;uniform int gamma;void main(void)\n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,u … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "lodPixelShader",
+       AF = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/720.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/720.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4)

#### 1. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/720.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/720.js#L4)

```diff
-   67340: (ss, ds, xs) => {
+   67232: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/720.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/720.js#L6)

```diff
-       lodPixelShader: () => Ys
+       lod3DPixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/720.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-53dfe3bd850aeec73214c83c937b45004aec4c047ad15039af6042d0d7afc1f4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/720.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/720.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "lodPixelShader",
-       Gs = "precision highp float;const float GammaEncodePowerApprox=1.0/2.2;varying vec2 vUV;uniform sampler2D textureSampler;uniform float lod;uniform vec2 texSize;uniform int gamma;void main(void)\n{ivec2 textureDimensions=textureSize(textureSampler,0);gl_FragColor=texelFetch( … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "lod3DPixelShader",
+       AF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/721.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/721.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8)

#### 1. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/721.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/721.js#L4)

```diff
-   67347: (ss, ds, xs) => {
+   67240: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/721.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/721.js#L6)

```diff
-       lod3DPixelShaderWGSL: () => Ys
+       lodCubePixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/721.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-2b099f255223b71a6aad22613003cedbdc1abf757319a348c47afb654e1427c8) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/721.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/721.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "lod3DPixelShader",
-       Gs = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_3d<f32>;uniform lod: f32;uniform slice: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler,0);let textu … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "lodCubePixelShader",
+       AF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/722.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/722.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d)

#### 1. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/722.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/722.js#L4)

```diff
-   67353: (ss, ds, xs) => {
+   67249: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/722.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/722.js#L6)

```diff
-       lodCubePixelShaderWGSL: () => Ys
+       lodPixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/722.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-06ef7dc823afa001699998fa917268e307a405b8283b564c64d19154b823ec9d) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/722.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/722.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "lodCubePixelShader",
-       Gs = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let uv=fragmentInputs.vUV*2.0-1.0;\n#ifdef  … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "lodPixelShader",
+       AF = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/723.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/723.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4)

#### 1. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/723.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/723.js#L4)

```diff
-   67356: (ss, ds, xs) => {
+   67257: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/723.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/723.js#L6)

```diff
-       lodPixelShaderWGSL: () => Ys
+       passPixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/723.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-dc485cb96d3dc3d5cd86bc059285ba322bab64607bd28fd545a942c2288f7ff4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/723.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/723.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "lodPixelShader",
-       Gs = "const GammaEncodePowerApprox=1.0/2.2;varying vUV: vec2f;var textureSampler: texture_2d<f32>;uniform lod: f32;uniform gamma: i32;@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {let textureSize=textureDimensions(textureSampler);fragmentOutputs.color=textureL … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "passPixelShader",
+       AF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/724.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/724.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc)

#### 1. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/724.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/724.js#L4)

```diff
-   67359: (ss, ds, xs) => {
+   67263: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/724.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/724.js#L6)

```diff
-       passPixelShaderWGSL: () => Ys
+       passPixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/724.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/724.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 4. `bundles/bloxd.io/chunks/js/724.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bcR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-18ec20399232847298f91da90ec32d6390600a4cdc231b0c271cff75286534bc) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/724.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/724.js#L10-L11)

```diff
-       Gs = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {fragmentOutputs.color=textureSample(textureSampler,textureSamplerSampler,input. … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+       AF = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/725.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/725.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452)

#### 1. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/725.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/725.js#L4)

```diff
-   67366: (ss, ds, xs) => {
+   67272: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/725.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/725.js#L6)

```diff
-       passPixelShader: () => Ys
+       passCubePixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/725.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-efcefd7352aa6a094a783616b73ec94aad1fdeb7487af8a0d26826a1ba507452) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/725.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/725.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "passPixelShader",
-       Gs = "varying vec2 vUV;uniform sampler2D textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=texture2D(textureSampler,vUV);}";
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "passCubePixelShader",
+       AF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/726.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/726.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0)

#### 1. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/726.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/726.js#L4)

```diff
-   67375: (ss, ds, xs) => {
+   67275: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/726.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/726.js#L6)

```diff
-       passCubePixelShaderWGSL: () => Ys
+       passCubePixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/726.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/726.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 4. `bundles/bloxd.io/chunks/js/726.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-51ecbe188e95dfaaadebeb1893655a3e4ada20a7a1e7a1f5d0b3df68574aafe0) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/726.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/726.js#L10-L11)

```diff
-       Gs = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_cube<f32>;\n#define CUSTOM_FRAGMENT_DEFINITIONS\n@fragment\nfn main(input: FragmentInputs)->FragmentOutputs {var uv: vec2f=input.vUV*2.0-1.0;\n#ifdef POSITIVEX\nfragmentOutputs.color=tex … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+       AF = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/727.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/727.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c)

#### 1. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/727.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/727.js#L4)

```diff
-   67379: (ss, ds, xs) => {
+   67291: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/727.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/727.js#L6)

```diff
-       passCubePixelShader: () => Ys
+       fxaaPixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/727.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a7607716ffc660b39446c038075f3179e7c7102105012cc22a1f04e6440f005c) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/727.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/727.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "passCubePixelShader",
-       Gs = "varying vec2 vUV;uniform samplerCube textureSampler;\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{vec2 uv=vUV*2.0-1.0;\n#ifdef POSITIVEX\ngl_FragColor=textureCube(textureSampler,vec3(1.001,uv.y,uv.x));\n#endif\n#ifdef NEGATIVEX\ngl_FragColor=textureCube(te … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "fxaaPixelShader",
+       AF = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/728.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/728.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694)

#### 1. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/728.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/728.js#L4)

```diff
-   67386: (ss, ds, xs) => {
+   67296: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/728.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/728.js#L6)

```diff
-       fxaaPixelShaderWGSL: () => Ys
+       fxaaVertexShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/728.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-41c944ddfd56bf4c926a57a61a97ca7a7f1680cba4f46b97ccfc2c5cb24a2694) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/728.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/728.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "fxaaPixelShader",
-       Gs = "varying vUV: vec2f;var textureSamplerSampler: sampler;var textureSampler: texture_2d<f32>;uniform texelSize: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying samp … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "fxaaVertexShader",
+       AF = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/729.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/729.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2)

#### 1. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/729.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/729.js#L4)

```diff
-   67395: (ss, ds, xs) => {
+   67298: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/729.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/729.js#L6)

```diff
-       fxaaVertexShaderWGSL: () => Ys
+       fxaaPixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/729.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-4572879c5ab77fd258a2415eeb8e47cebc15bd38f4cb64f0159b3ad80fcd5cb2) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/729.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/729.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "fxaaVertexShader",
-       Gs = "attribute position: vec2f;uniform texelSize: vec2f;varying vUV: vec2f;varying sampleCoordS: vec2f;varying sampleCoordE: vec2f;varying sampleCoordN: vec2f;varying sampleCoordW: vec2f;varying sampleCoordNW: vec2f;varying sampleCoordSE: vec2f;varying sampleCoordNE: vec2f … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "fxaaPixelShader",
+       AF = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/730.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/730.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a)

#### 1. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/730.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/730.js#L4)

```diff
-   67403: (ss, ds, xs) => {
+   67301: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/730.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/730.js#L6)

```diff
-       fxaaPixelShader: () => Ys
+       fxaaVertexShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/730.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-20cba89d55943ce69c9975d104b965bdc85ec33a228261eb887a760e7aa4ca1a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/730.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/730.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "fxaaPixelShader",
-       Gs = "#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\n#define TEXTUREFUNC(s,c,l) texture2DLodEXT(s,c,l)\n#else\n#define TEXTUREFUNC(s,c,b) texture2D(s,c,b)\n#endif\nuniform sampler2D textureSampler;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "fxaaVertexShader",
+       AF = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/731.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/731.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d)

#### 1. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L4` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/731.js#L4-L18) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/731.js#L4)

```diff
-   67409: (ss, ds, xs) => {
+   67308: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+     });
+     var KF = IF(43316);
+     IF(56707), IF(56716);
+     const sF = "pbrUboDeclaration",
+       AF = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67321: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L6` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/731.js#L20) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/731.js#L6)

```diff
-       fxaaVertexShader: () => Ys
+       pbrPixelShader: () => pI
```

#### 3. `bundles/bloxd.io/chunks/js/731.js` (Changed code · before: `L8-L11` → after: `L22-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3dR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7749a10c080c9470f92ee9a10b81e80add2d5c268582c63e82d37d56d12afa3d) · [After (L22-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/731.js#L22-L242) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/731.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "fxaaVertexShader",
-       Gs = "attribute vec2 position;uniform vec2 texelSize;varying vec2 vUV;varying vec2 sampleCoordS;varying vec2 sampleCoordE;varying vec2 sampleCoordN;varying vec2 sampleCoordW;varying vec2 sampleCoordNW;varying vec2 sampleCoordSE;varying vec2 sampleCoordNE;varying vec2 sample … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316),
+       sF = IF(56914),
+       AF = IF(56920),
+       uF = IF(56927),
+       iF = IF(56909);
+     const bF = "pbrFragmentDeclaration",
+       oF = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
+     KF.e.IncludesShadersStore[bF] || (KF.e.IncludesShadersStore[bF] = oF);
+     const rF = {
+       name: bF,
+       shader: oF
+     };
+     var GF = IF(56707),
+       kF = IF(56716),
+       QF = IF(67308),
+       YF = IF(56763),
+ ... (205 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/732.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/732.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479)

#### 1. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L4)

```diff
-   67423: (ss, ds, xs) => {
+   67318: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L6)

```diff
-       c: () => Ys
+       e: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L8-L12` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L8-L11) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L8-L12)

```diff
-     var fs = xs(43583);
-     xs(56779), xs(56784);
-     const Bs = "pbrUboDeclaration",
-       Gs = "layout(std140,column_major) uniform;uniform Material {vec2 vAlbedoInfos;vec2 vBaseWeightInfos;vec2 vBaseDiffuseRoughnessInfos;vec4 vAmbientInfos;vec2 vOpacityInfos;vec2 vEmissiveInfos;vec2 vLightmapInfos;vec3 vReflectivityInfos;vec2 vMicroSurfaceSamplerInfos;vec3 vBum … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "harmonicsFunctions",
+       AF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 4. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L18-L20` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L17-L19) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L18-L20)

```diff
-   67437: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       pbrPixelShader: () => Rd
+   67372: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF
```

#### 5. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L22-L29` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L21-L24) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L22-L29)

```diff
-     var fs = xs(43583),
-       Bs = xs(56953),
-       Gs = xs(56958),
-       Ys = xs(56963),
-       Xs = xs(56946);
-     const rs = "pbrFragmentDeclaration",
-       Es = "uniform vec4 vEyePosition;uniform vec3 vReflectionColor;uniform vec4 vAlbedoColor;uniform float baseWeight;uniform float baseDiffuseRoughness;uniform vec4 vLightingIntensity;uniform vec4 vReflectivityColor;uniform vec4 vMetallicReflectanceFactors;uniform vec3 vEmissiv … [truncated]
-     fs.d.IncludesShadersStore[rs] || (fs.d.IncludesShadersStore[rs] = Es);
+     var KF = IF(43316);
+     const sF = "hdrFilteringFunctions",
+       AF = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 6. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L33-L44` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L28-L37) · [Before (L33-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L33-L44)

```diff
-     };
-     var Ns = xs(56779),
-       Ks = xs(56784),
-       ws = xs(67423),
-       Ls = xs(56822),
-       Vs = xs(67443),
-       Fs = xs(56970),
-       is = xs(56975),
-       Os = xs(56995);
-     const ps = "samplerFragmentAlternateDeclaration",
-       us = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     fs.d.IncludesShadersStore[ps] || (fs.d.IncludesShadersStore[ps] = us);
+     }
+   },
+   67350: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "importanceSampling",
+       AF = "vec3 hemisphereCosSample(vec2 u) {float phi=2.*PI*u.x;float cosTheta2=1.-u.y;float cosTheta=sqrt(cosTheta2);float sinTheta=sqrt(1.-cosTheta2);return vec3(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}\nvec3 hemisphereImportanceSampleDggx(vec2 u,float a) {float phi=2. … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 7. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L48-L52` → after: `L41-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L41-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L41-L50) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L48-L52)

```diff
-     };
-     var es = xs(67446);
-     const Rs = "pbrFragmentSamplersDeclaration",
-       Ss = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
-     fs.d.IncludesShadersStore[Rs] || (fs.d.IncludesShadersStore[Rs] = Ss);
+     }
+   },
+   67311: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrBRDFFunctions",
+       AF = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 8. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L56-L145` → after: `L54-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L54-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L54-L63) · [Before (L56-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L56-L145)

```diff
-     };
-     var Ws = xs(57006),
-       cs = xs(57037),
-       Hs = xs(56856),
-       vs = xs(57045),
-       Us = xs(57019),
-       Ts = xs(56798),
-       ys = xs(67452),
-       Zs = xs(67461),
-       Cs = xs(67466),
-       As = xs(57015),
-       zs = xs(56992),
-       as = xs(67432),
-       ls = xs(56982),
-       os = xs(67472),
-       ms = xs(67480),
- ... (74 more removed lines; see GitHub link above)
+     }
+   },
+   67395: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrBlockImageProcessing",
+       AF = "#if defined(IMAGEPROCESSINGPOSTPROCESS) || defined(SS_SCATTERING)\n#if !defined(SKIPFINALCOLORCLAMP)\nfinalColor.rgb=clamp(finalColor.rgb,0.,30.0);\n#endif\n#else\nfinalColor=applyImageProcessing(finalColor);\n#endif\nfinalColor.a*=visibility;\n#ifdef PREMULTIPLYALPHA … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 9. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L149-L160` → after: `L67-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L67-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L67-L76) · [Before (L149-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L149-L160)

```diff
-     };
-     var cj = xs(56989);
-     const Hj = "pbrBlockReflectance0",
-       vj = "float reflectanceF0=reflectivityOut.reflectanceF0;vec3 specularEnvironmentR0=reflectivityOut.colorReflectanceF0;vec3 specularEnvironmentR90=reflectivityOut.colorReflectanceF90;\n#ifdef ALPHAFRESNEL\nfloat reflectance90=fresnelGrazingReflectance(reflectanceF0);specular … [truncated]
-     fs.d.IncludesShadersStore[Hj] || (fs.d.IncludesShadersStore[Hj] = vj);
-     const Uj = {
-         name: Hj,
-         shader: vj
-       },
-       Tj = "pbrClusteredLightingFunctions",
-       yj = "#if defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\n#include<clusteredLightingFunctions>\n#define inline\nlightingInfo computeClusteredLighting(\nsampler2D lightDataTexture,\nsampler2D tileMaskTexture,\nvec4 lightData,\nivec2 sliceRange,\nvec3 V,\nvec3 N,\nvec3 posW, … [truncated]
-     fs.d.IncludesShadersStore[Tj] || (fs.d.IncludesShadersStore[Tj] = yj);
+     }
+   },
+   67386: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrBlockNormalGeometric",
+       AF = "vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);\n#ifdef NORMAL\nvec3 normalW=normalize(vNormalW);\n#else\nvec3 normalW=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#endif\nvec3 geometricNormalW=normalW;\n#if defined(TWOSIDEDLIGHTING … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 10. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L164-L170` → after: `L80-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L80-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L80-L89) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L164-L170)

```diff
-     };
-     var Cj = xs(57051),
-       Aj = xs(67500),
-       zj = xs(57054);
-     const aj = "pbrBlockNormalFinal",
-       lj = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=gl_FrontFacing ? faceNormal : -faceNormal;\n#endif\nnormalW*=sign(dot(normalW,faceNormal) … [truncated]
-     fs.d.IncludesShadersStore[aj] || (fs.d.IncludesShadersStore[aj] = lj);
+     }
+   },
+   67398: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrDebug",
+       AF = "#if DEBUGMODE>0\nif (vClipSpacePosition.x/vClipSpacePosition.w>=vDebugMode.x) {\n#if DEBUGMODE==1\ngl_FragColor.rgb=vPositionW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif DEBUGMODE==2 && defined(NORMAL)\ngl_FragColor.rgb=vNormalW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif  … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 11. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L174-L185` → after: `L93-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L93-L102) · [Before (L174-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L174-L185)

```diff
-     };
-     var mj = xs(57064);
-     const Ij = "pbrBlockLightmapInit",
-       Qj = "#ifdef LIGHTMAP\nvec4 lightmapColor=TEXRD(lightmapSampler,vLightmapUV+uvOffset);\n#ifdef RGBDLIGHTMAP\nlightmapColor.rgb=fromRGBD(lightmapColor);\n#endif\n#ifdef GAMMALIGHTMAP\nlightmapColor.rgb=toLinearSpace(lightmapColor.rgb);\n#endif\nlightmapColor.rgb*=vLightmapIn … [truncated]
-     fs.d.IncludesShadersStore[Ij] || (fs.d.IncludesShadersStore[Ij] = Qj);
-     const kj = {
-         name: Ij,
-         shader: Qj
-       },
-       Pj = "pbrBlockGeometryInfo",
-       nj = "float NdotVUnclamped=dot(normalW,viewDirectionW);float NdotV=absEps(NdotVUnclamped);float alphaG=convertRoughnessToAverageSlope(roughness);vec2 AARoughnessFactors=getAARoughnessFactors(normalW.xyz);\n#ifdef SPECULARAA\nalphaG+=AARoughnessFactors.y;\n#endif\n#if define … [truncated]
-     fs.d.IncludesShadersStore[Pj] || (fs.d.IncludesShadersStore[Pj] = nj);
+     }
+   },
+   67369: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrDirectLightingFalloffFunctions",
+       AF = "float computeDistanceLightFalloff_Standard(vec3 lightOffset,float range)\n{return max(0.,1.0-length(lightOffset)/range);}\nfloat computeDistanceLightFalloff_Physical(float lightDistanceSquared)\n{return 1.0/maxEps(lightDistanceSquared);}\nfloat computeDistanceLightFal … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 12. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L187-L192` → after: `L104-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L104-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L104-L115) · [Before (L187-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L187-L192)

```diff
-         name: Pj,
-         shader: nj
-       },
-       tj = "pbrBlockReflectance",
-       hj = "#if defined(ENVIRONMENTBRDF) && !defined(REFLECTIONMAP_SKYBOX)\nvec3 baseSpecularEnvironmentReflectance=getReflectanceFromBRDFLookup(vec3(reflectanceF0),reflectivityOut.reflectanceF90,environmentBrdf);\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\ … [truncated]
-     fs.d.IncludesShadersStore[tj] || (fs.d.IncludesShadersStore[tj] = hj);
+       name: sF,
+       shader: AF
+     }
+   },
+   67380: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrDirectLightingFunctions",
+       AF = "#define CLEARCOATREFLECTANCE90 1.0\nstruct lightingInfo\n{vec3 diffuse;\n#ifdef SS_TRANSLUCENCY\nvec3 diffuseTransmission;\n#endif\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef CLEARCOAT\nvec4 clearCoat;\n#endif\n#ifdef SHEEN\nvec3 sheen;\n#endif\n};float adjus … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 13. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L194-L199` → after: `L117-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L117-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L117-L129) · [Before (L194-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L194-L199)

```diff
-         name: tj,
-         shader: hj
-       },
-       sd = "pbrBlockDirectLighting",
-       jd = "vec3 diffuseBase=vec3(0.,0.,0.);\n#ifdef SS_TRANSLUCENCY\nvec3 diffuseTransmissionBase=vec3(0.,0.,0.);\n#endif\n#ifdef SPECULARTERM\nvec3 specularBase=vec3(0.,0.,0.);\n#endif\n#ifdef CLEARCOAT\nvec3 clearCoatBase=vec3(0.,0.,0.);\n#endif\n#ifdef SHEEN\nvec3 sheenBase=v … [truncated]
-     fs.d.IncludesShadersStore[sd] || (fs.d.IncludesShadersStore[sd] = jd);
+       name: sF,
+       shader: AF
+     }
+   },
+   67364: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF
+     });
+     var KF = IF(43316);
+     IF(56954);
+     const sF = "pbrDirectLightingSetupFunctions",
+       AF = "struct preLightingInfo\n{vec3 lightOffset;float lightDistanceSquared;float lightDistance;float attenuation;vec3 L;vec3 H;float NdotV;float NdotLUnclamped;float NdotL;float VdotH;float LdotV;float roughness;float diffuseRoughness;vec3 surfaceAlbedo;\n#ifdef IRIDESCENCE … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 14. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L203-L207` → after: `L133-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L133-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L133-L143) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L203-L207)

```diff
-     };
-     var xd = xs(57071);
-     const fd = "pbrBlockFinalLitComponents",
-       Jd = "aggShadow=aggShadow/numLights;\n#if defined(ENVIRONMENTBRDF)\n#ifdef MS_BRDF_ENERGY_CONSERVATION\nvec3 baseSpecularEnergyConservationFactor=getEnergyConservationFactor(vec3(reflectanceF0),environmentBrdf);vec3 coloredEnergyConservationFactor=getEnergyConservationFacto … [truncated]
-     fs.d.IncludesShadersStore[fd] || (fs.d.IncludesShadersStore[fd] = Jd);
+     }
+   },
+   67330: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(43316);
+     IF(56763);
+     const sF = "pbrFragmentExtraDeclaration",
+       AF = "varying vec3 vPositionW;\n#if DEBUGMODE>0\nvarying vec4 vClipSpacePosition;\n#endif\n#include<mainUVVaryingDeclaration>[1..7]\n#ifdef NORMAL\nvarying vec3 vNormalW;\n#if defined(USESPHERICALFROMREFLECTIONMAP) && defined(USESPHERICALINVERTEX)\nvarying vec3 vEnvironment … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 15. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L209-L214` → after: `L145-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L145-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L145-L156) · [Before (L209-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L209-L214)

```diff
-         name: fd,
-         shader: Jd
-       },
-       Gd = "pbrBlockFinalUnlitComponents",
-       Yd = "vec3 finalDiffuse=diffuseBase;finalDiffuse*=surfaceAlbedo;\n#if defined(SS_REFRACTION) && !defined(UNLIT) && !defined(LEGACY_SPECULAR_ENERGY_CONSERVATION)\nfinalDiffuse*=subSurfaceOut.refractionOpacity;\n#endif\n#if defined(SS_TRANSLUCENCY) && !defined(UNLIT)\nfinalDi … [truncated]
-     fs.d.IncludesShadersStore[Gd] || (fs.d.IncludesShadersStore[Gd] = Yd);
+       name: sF,
+       shader: AF
+     }
+   },
+   67335: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrFragmentReflectionDeclaration",
+       AF = "#ifdef REFLECTION\n#ifdef REFLECTIONMAP_3D\n#define sampleReflection(s,c) textureCube(s,c)\nuniform samplerCube reflectionSampler;\n#ifdef LODBASEDMICROSFURACE\n#define sampleReflectionLod(s,c,l) textureCubeLodEXT(s,c,l)\n#else\nuniform samplerCube reflectionSamplerLo … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 16. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L216-L221` → after: `L158-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L158-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L158-L169) · [Before (L216-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L216-L221)

```diff
-         name: Gd,
-         shader: Yd
-       },
-       rd = "pbrBlockFinalColorComposition",
-       Ed = "vec4 finalColor=vec4(\n#ifndef UNLIT\n#ifdef REFLECTION\nfinalIrradiance +\n#endif\n#ifdef SPECULARTERM\nfinalSpecularScaled +\n#endif\n#ifdef SHEEN\nfinalSheenScaled +\n#endif\n#ifdef CLEARCOAT\nfinalClearCoatScaled +\n#endif\n#ifdef REFLECTION\nfinalRadianceScaled + … [truncated]
-     fs.d.IncludesShadersStore[rd] || (fs.d.IncludesShadersStore[rd] = Ed);
+       name: sF,
+       shader: AF
+     }
+   },
+   67359: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrHelperFunctions",
+       AF = "#define MINIMUMVARIANCE 0.0005\n#ifndef TEXRD_DEFINED\n#define TEXRD(s,uv) texture2D(s,uv)\n#define TEXRD_DEFINED\n#endif\nfloat convertRoughnessToAverageSlope(float roughness)\n{return square(roughness)+MINIMUMVARIANCE;}\nfloat fresnelGrazingReflectance(float reflect … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 17. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L225-L231` → after: `L173-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L173-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L173-L182) · [Before (L225-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L225-L231)

```diff
-     };
-     var Nd = xs(57074),
-       Kd = xs(57081),
-       wd = xs(67508);
-     const Ld = "pbrBlockPrePass",
-       Vd = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nfloat writeGeometryInfo=1.0;\n#else\nfloat writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));\ … [truncated]
-     fs.d.IncludesShadersStore[Ld] || (fs.d.IncludesShadersStore[Ld] = Vd);
+     }
+   },
+   67383: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrIBLFunctions",
+       AF = "#if defined(REFLECTION) || defined(SS_REFRACTION)\nfloat getLodFromAlphaG(float cubeMapDimensionPixels,float microsurfaceAverageSlope) {float microsurfaceAverageSlopeTexels=cubeMapDimensionPixels*microsurfaceAverageSlope;float lod=log2(microsurfaceAverageSlopeTexels); … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 18. `bundles/bloxd.io/chunks/js/732.js` (Changed code · before: `L235-L242` → after: `L186-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-017db36721ff72617a3fc4fb63fc5c64fa3e71cf69351c16b572487addfd9479) · [After (L186-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/732.js#L186-L195) · [Before (L235-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/732.js#L235-L242)

```diff
-     };
-     var Od = xs(57088),
-       pd = xs(67510);
-     const ud = "pbrPixelShader",
-       gd = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(BUMP) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#if … [truncated]
-     fs.d.ShadersStore[ud] || (fs.d.ShadersStore[ud] = gd);
-     const ed = [Bs.c, Gs.e, Ys.e, Xs.d, qs, Ns.e, Ks.e, ws.c, Ls.b, Vs.d, Fs.b, is.c, Os.b, gs, es.c, bs, Ws.d, cs.b, Hs.b, vs.c, Us.c, Ts.d, ys.b, Zs.b, Cs.e, As.e, zs.e, as.e, ls.d, os.c, ms.d, Is.d, Qs.b, ks.e, Ps.b, ns.d, Ms.c, ts.b, hs.c, jj, fj, Gj, rj, Nj, Lj, ij, uj, Rj,  … [truncated]
-     for (const Sd of ed) fs.d.IncludesShadersStore[Sd.name] || (fs.d.IncludesShadersStore[Sd.name] = Sd.shader);
+     }
+   },
+   67342: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "subSurfaceScatteringFunctions",
+       AF = "bool testLightingForSSS(float diffusionProfile)\n{return diffusionProfile<1.;}";
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/733.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/733.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34)

#### 1. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L4)

```diff
-   67432: (ss, ds, xs) => {
+   67318: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 3. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L11)

```diff
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 4. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L17)

```diff
-   67484: (ss, ds, xs) => {
+   67509: (FF, cF, IF) => {
```

#### 5. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L19)

```diff
-       b: () => Ys
+       d: () => uF
```

#### 6. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L21-L24` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L21-L25) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L21-L24)

```diff
-     var fs = xs(43583);
-     const Bs = "hdrFilteringFunctions",
-       Gs = "#if NUM_SAMPLES\n#if NUM_SAMPLES>0\n#if defined(WEBGL2) || defined(WEBGPU) || defined(NATIVE)\nprecision highp int;float radicalInverse_VdC(uint bits)\n{bits=(bits<<16u) | (bits>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x3333333 … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     IF(56707), IF(56716);
+     const sF = "openpbrUboDeclaration",
+       AF = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 7. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L30` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L31) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L30)

```diff
-   67461: (ss, ds, xs) => {
+   67311: (FF, cF, IF) => {
```

#### 8. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L34-L47` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L35) · [Before (L34-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L34-L47)

```diff
-     var fs = xs(43583);
-     const Bs = "importanceSampling",
-       Gs = "vec3 hemisphereCosSample(vec2 u) {float phi=2.*PI*u.x;float cosTheta2=1.-u.y;float cosTheta=sqrt(cosTheta2);float sinTheta=sqrt(1.-cosTheta2);return vec3(sinTheta*cos(phi),sinTheta*sin(phi),cosTheta);}\nvec3 hemisphereImportanceSampleDggx(vec2 u,float a) {float phi=2. … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   67429: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 9. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L50` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L38) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L50)

```diff
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 10. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L56-L58` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L44-L46) · [Before (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L56-L58)

```diff
-   67508: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
+   67506: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       openpbrVertexShader: () => cc
```

#### 11. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L60-L63` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L48-L51) · [Before (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L60-L63)

```diff
-     var fs = xs(43583);
-     const Bs = "pbrBlockImageProcessing",
-       Gs = "#if defined(IMAGEPROCESSINGPOSTPROCESS) || defined(SS_SCATTERING)\n#if !defined(SKIPFINALCOLORCLAMP)\nfinalColor.rgb=clamp(finalColor.rgb,0.,30.0);\n#endif\n#else\nfinalColor=applyImageProcessing(finalColor);\n#endif\nfinalColor.a*=visibility;\n#ifdef PREMULTIPLYALPHA … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "sceneVertexDeclaration",
+       AF = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 12. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L67-L89` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L55-L59) · [Before (L67-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L67-L89)

```diff
-     }
-   },
-   67500: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "pbrBlockNormalGeometric",
-       Gs = "vec3 viewDirectionW=normalize(vEyePosition.xyz-vPositionW);\n#ifdef NORMAL\nvec3 normalW=normalize(vNormalW);\n#else\nvec3 normalW=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#endif\nvec3 geometricNormalW=normalW;\n#if defined(TWOSIDEDLIGHTING … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   67510: (ss, ds, xs) => {
- ... (7 more removed lines; see GitHub link above)
+     };
+     var iF = IF(56699);
+     const bF = "openpbrVertexDeclaration",
+       oF = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
+     KF.e.IncludesShadersStore[bF] || (KF.e.IncludesShadersStore[bF] = oF);
```

#### 13. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L93-L102` → after: `L63-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L63-L79) · [Before (L93-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L93-L102)

```diff
-     }
-   },
-   67480: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "pbrDirectLightingFalloffFunctions",
-       Gs = "float computeDistanceLightFalloff_Standard(vec3 lightOffset,float range)\n{return max(0.,1.0-length(lightOffset)/range);}\nfloat computeDistanceLightFalloff_Physical(float lightDistanceSquared)\n{return 1.0/maxEps(lightDistanceSquared);}\nfloat computeDistanceLightFal … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     };
+     var GF = IF(56707),
+       kF = IF(56716),
+       QF = IF(67509),
+       YF = IF(56730),
+       zF = IF(56763),
+       BF = IF(56738),
+       JF = IF(67311),
+       SF = IF(56746),
+       VF = IF(56751),
+       tF = IF(56759),
+       RF = IF(56761),
+       pF = IF(56768),
+       fF = IF(67318);
+     const MF = "openpbrNormalMapVertexDeclaration",
+       eF = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
+ ... (1 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L106-L115` → after: `L83-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L83-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L83-L101) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L106-L115)

```diff
-     }
-   },
-   67487: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "pbrDirectLightingFunctions",
-       Gs = "#define CLEARCOATREFLECTANCE90 1.0\nstruct lightingInfo\n{vec3 diffuse;\n#ifdef SS_TRANSLUCENCY\nvec3 diffuseTransmission;\n#endif\n#ifdef SPECULARTERM\nvec3 specular;\n#endif\n#ifdef CLEARCOAT\nvec4 clearCoat;\n#endif\n#ifdef SHEEN\nvec3 sheen;\n#endif\n};float adjus … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     };
+     var LF = IF(56780),
+       CF = IF(56783),
+       xF = IF(56787),
+       aF = IF(56795),
+       qF = IF(56802),
+       PF = IF(56804),
+       TF = IF(56812),
+       dF = IF(56816),
+       XF = IF(56822),
+       yF = IF(56831),
+       lF = IF(56840),
+       HF = IF(56846),
+       OF = IF(56852),
+       UF = IF(56861),
+       hF = IF(56870);
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/733.js` (Changed code · before: `L119-L195` → after: `L105-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-7df2955529238c0d57ab86e4994e70933be9e4decacae19c591195a9672dca34) · [After (L105-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/733.js#L105-L115) · [Before (L119-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/733.js#L119-L195)

```diff
-     }
-   },
-   67472: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
-     });
-     var fs = xs(43583);
-     xs(56982);
-     const Bs = "pbrDirectLightingSetupFunctions",
-       Gs = "struct preLightingInfo\n{vec3 lightOffset;float lightDistanceSquared;float lightDistance;float attenuation;vec3 L;vec3 H;float NdotV;float NdotLUnclamped;float NdotL;float VdotH;float LdotV;float roughness;float diffuseRoughness;vec3 surfaceAlbedo;\n#ifdef IRIDESCENCE … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
- ... (61 more removed lines; see GitHub link above)
+     };
+     var jF = IF(56880),
+       NF = IF(56889),
+       wF = IF(56891),
+       EF = IF(56896),
+       gF = IF(56902);
+     const WF = "openpbrVertexShader",
+       vF = "#define OPENPBR_VERTEX_SHADER\n#define CUSTOM_VERTEX_EXTENSION\nprecision highp float;\n#include<__decl__openpbrVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#end … [truncated]
+     KF.e.ShadersStore[WF] || (KF.e.ShadersStore[WF] = vF);
+     const Fc = [uF, iF.e, rF, GF.d, kF.c, QF.d, YF.c, zF.d, BF.c, JF.b, SF.b, VF.d, tF.e, RF.b, pF.b, fF.e, DF, LF.c, CF.d, xF.e, aF.d, qF.e, PF.b, TF.c, dF.b, XF.d, yF.e, lF.c, HF.c, OF.b, UF.e, hF.d, ZF, jF.e, NF.e, wF.b, EF.d, gF.d];
+     for (const Ic of Fc) KF.e.IncludesShadersStore[Ic.name] || (KF.e.IncludesShadersStore[Ic.name] = Ic.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/734.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/734.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea)

#### 1. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L4)

```diff
-   67432: (ss, ds, xs) => {
+   67408: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L6)

```diff
-       e: () => Ys
+       c: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L8-L11` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L8-L12) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "harmonicsFunctions",
-       Gs = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nvec3 computeEnvironmentIrradiance(vec3 normal) {return vSphericalL00\n+ vSphericalL1_1*(normal.y)\n+ vSphericalL10*(normal.z)\n+ vSphericalL11*(normal.x)\n+ vSphericalL2_2*(normal.y*normal.x)\n+ vSpheri … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     IF(57079), IF(57086);
+     const sF = "pbrUboDeclaration",
+       AF = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 4. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L17-L19` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L18-L20) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L17-L19)

```diff
-   67620: (ss, ds, xs) => {
-     xs.d(ds, {
-       b: () => Ys
+   67424: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       pbrPixelShaderWGSL: () => YI
```

#### 5. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L21-L25` → after: `L22-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L22-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L22-L35) · [Before (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L21-L25)

```diff
-     var fs = xs(43583);
-     xs(56779), xs(56784);
-     const Bs = "openpbrUboDeclaration",
-       Gs = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316),
+       sF = IF(57255),
+       AF = IF(57261),
+       uF = IF(57264),
+       iF = IF(57079),
+       bF = IF(57086),
+       oF = IF(67408),
+       rF = IF(57119),
+       GF = IF(67431),
+       kF = IF(57266),
+       QF = IF(57290);
+     const YF = "samplerFragmentAlternateDeclaration",
+       zF = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
+     KF.e.IncludesShadersStoreWGSL[YF] || (KF.e.IncludesShadersStoreWGSL[YF] = zF);
```

#### 6. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L29-L38` → after: `L39-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L39-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L39-L43) · [Before (L29-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L29-L38)

```diff
-     }
-   },
-   67429: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "pbrBRDFFunctions",
-       Gs = "#define FRESNEL_MAXIMUM_ON_ROUGH 0.25\n#define BRDF_DIFFUSE_MODEL_EON 0\n#define BRDF_DIFFUSE_MODEL_BURLEY 1\n#define BRDF_DIFFUSE_MODEL_LAMBERT 2\n#define BRDF_DIFFUSE_MODEL_LEGACY 3\n#define DIELECTRIC_SPECULAR_MODEL_GLTF 0\n#define DIELECTRIC_SPECULAR_MODEL_OPENPBR … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     };
+     var JF = IF(67435);
+     const SF = "pbrFragmentSamplersDeclaration",
+       VF = "#include<samplerFragmentDeclaration>(_DEFINENAME_,ALBEDO,_VARYINGNAME_,Albedo,_SAMPLERNAME_,albedo)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BAS … [truncated]
+     KF.e.IncludesShadersStoreWGSL[SF] || (KF.e.IncludesShadersStoreWGSL[SF] = VF);
```

#### 7. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L42-L51` → after: `L47-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L47-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L47-L139) · [Before (L42-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L42-L51)

```diff
-     }
-   },
-   67613: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       openpbrVertexShader: () => xj
-     });
-     var fs = xs(43583);
-     const Bs = "sceneVertexDeclaration",
-       Gs = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     };
+     var RF = IF(57294),
+       pF = IF(57327),
+       fF = IF(57166),
+       MF = IF(57336),
+       eF = IF(57306),
+       DF = IF(57096),
+       LF = IF(67437),
+       CF = IF(67445),
+       xF = IF(67447),
+       aF = IF(57300),
+       qF = IF(57284),
+       PF = IF(67419),
+       TF = IF(57274),
+       dF = IF(67449),
+       XF = IF(67454),
+ ... (77 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L56-L59` → after: `L144-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L144-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L144-L149) · [Before (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L56-L59)

```diff
-     var Xs = xs(56770);
-     const rs = "openpbrVertexDeclaration",
-       Es = "#include<sceneVertexDeclaration>\n#ifdef BASE_COLOR\nuniform vec2 vBaseColorInfos;uniform mat4 baseColorMatrix;\n#endif\n#ifdef BASE_WEIGHT\nuniform mat4 baseWeightMatrix;uniform vec2 vBaseWeightInfos;\n#endif\nuniform float vBaseDiffuseRoughness;\n#ifdef BASE_DIFFUSE … [truncated]
-     fs.d.IncludesShadersStore[rs] || (fs.d.IncludesShadersStore[rs] = Es);
+     var ec = IF(57338),
+       Dc = IF(67490),
+       Lc = IF(57344);
+     const Cc = "pbrBlockNormalFinal",
+       xc = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
+     KF.e.IncludesShadersStoreWGSL[Cc] || (KF.e.IncludesShadersStoreWGSL[Cc] = xc);
```

#### 9. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L64-L79` → after: `L154-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L154-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L154-L200) · [Before (L64-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L64-L79)

```diff
-     var Ns = xs(56779),
-       Ks = xs(56784),
-       ws = xs(67620),
-       Ls = xs(56795),
-       Vs = xs(56822),
-       Fs = xs(56798),
-       is = xs(67429),
-       Os = xs(56804),
-       ps = xs(56806),
-       us = xs(56808),
-       gs = xs(56816),
-       es = xs(56826),
-       Rs = xs(67432);
-     const Ss = "openpbrNormalMapVertexDeclaration",
-       bs = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#endif\n";
-     fs.d.IncludesShadersStore[Ss] || (fs.d.IncludesShadersStore[Ss] = bs);
+     var qc = IF(57356);
+     const Pc = "pbrBlockLightmapInit",
+       Tc = "#ifdef LIGHTMAP\nvar lightmapColor: vec4f=TEXRD(lightmapSampler,lightmapSamplerSampler,fragmentInputs.vLightmapUV+uvOffset);\n#ifdef RGBDLIGHTMAP\nlightmapColor=vec4f(fromRGBD(lightmapColor),lightmapColor.a);\n#endif\n#ifdef GAMMALIGHTMAP\nlightmapColor=vec4f(toLinear … [truncated]
+     KF.e.IncludesShadersStoreWGSL[Pc] || (KF.e.IncludesShadersStoreWGSL[Pc] = Tc);
+     const dc = {
+         name: Pc,
+         shader: Tc
+       },
+       Xc = "pbrBlockGeometryInfo",
+       yc = "var NdotVUnclamped: f32=dot(normalW,viewDirectionW);var NdotV: f32=absEps(NdotVUnclamped);var alphaG: f32=convertRoughnessToAverageSlope(roughness);var AARoughnessFactors: vec2f=getAARoughnessFactors(normalW.xyz);\n#ifdef SPECULARAA\nalphaG+=AARoughnessFactors.y;\n#en … [truncated]
+     KF.e.IncludesShadersStoreWGSL[Xc] || (KF.e.IncludesShadersStoreWGSL[Xc] = yc);
+     const lc = {
+         name: Xc,
+         shader: yc
+       },
+       Hc = "pbrBlockReflectance",
+ ... (31 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L84-L101` → after: `L205-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L205-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L205-L211) · [Before (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L84-L101)

```diff
-     var cs = xs(56836),
-       Hs = xs(56842),
-       vs = xs(56845),
-       Us = xs(56847),
-       Ts = xs(56849),
-       ys = xs(56852),
-       Zs = xs(56856),
-       Cs = xs(56864),
-       As = xs(56871),
-       zs = xs(56879),
-       as = xs(56883),
-       ls = xs(56886),
-       os = xs(56889),
-       ms = xs(56897),
-       Is = xs(56905);
-     const Qs = "openpbrNormalMapVertex",
- ... (2 more removed lines; see GitHub link above)
+     var II = IF(57369),
+       KI = IF(57376),
+       sI = IF(67492),
+       AI = IF(57379);
+     const uI = "pbrBlockPrePass",
+       iI = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
+     KF.e.IncludesShadersStoreWGSL[uI] || (KF.e.IncludesShadersStoreWGSL[uI] = iI);
```

#### 11. `bundles/bloxd.io/chunks/js/734.js` (Changed code · before: `L106-L115` → after: `L216-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71feaR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-c76a0304a4f0d36c70aec7d5cfcc99b72e0227eb827fae6034afee4363b71fea) · [After (L216-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/734.js#L216-L222) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/734.js#L106-L115)

```diff
-     var ns = xs(56918),
-       Ms = xs(56920),
-       ts = xs(56924),
-       hs = xs(56926),
-       Ds = xs(56933);
-     const sj = "openpbrVertexShader",
-       jj = "#define OPENPBR_VERTEX_SHADER\n#define CUSTOM_VERTEX_EXTENSION\nprecision highp float;\n#include<__decl__openpbrVertex>\n#define CUSTOM_VERTEX_BEGIN\nattribute vec3 position;\n#ifdef NORMAL\nattribute vec3 normal;\n#endif\n#ifdef TANGENT\nattribute vec4 tangent;\n#end … [truncated]
-     fs.d.ShadersStore[sj] || (fs.d.ShadersStore[sj] = jj);
-     const dj = [Ys, Xs.b, qs, Ns.e, Ks.e, ws.b, Ls.b, Vs.b, Fs.d, is.d, Os.e, ps.b, us.c, gs.c, es.e, Rs.e, Ws, cs.e, Hs.d, vs.e, Us.d, Ts.e, ys.c, Zs.b, Cs.b, As.b, zs.b, as.b, ls.b, os.c, ms.e, Is.d, Ps, ns.b, Ms.d, ts.c, hs.c, Ds.b];
-     for (const fj of dj) fs.d.IncludesShadersStore[fj.name] || (fs.d.IncludesShadersStore[fj.name] = fj.shader);
+     var oI = IF(57383),
+       rI = IF(67499);
+     const GI = "pbrPixelShader",
+       kI = "#define PBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<pbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n#include< … [truncated]
+     KF.e.ShadersStoreWGSL[GI] || (KF.e.ShadersStoreWGSL[GI] = kI);
+     const QI = [sF.b, AF.d, uF.c, iF.b, bF.d, oF.c, rF.e, GF.d, kF.c, QF.c, BF, JF.b, tF, RF.b, pF.d, fF.d, MF.c, eF.b, DF.d, LF.e, CF.d, xF.c, aF.c, qF.c, PF.c, TF.c, dF.c, XF.d, yF.d, lF.c, HF.d, OF.b, UF.d, hF.b, mF.b, nF.b, ZF.b, jF.c, NF.d, gF, Fc, Kc, uc, oc, kc, zc, Sc, Rc … [truncated]
+     for (const zI of QI) KF.e.IncludesShadersStoreWGSL[zI.name] || (KF.e.IncludesShadersStoreWGSL[zI.name] = zI.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/735.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/735.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741)

#### 1. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/735.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/735.js#L4)

```diff
-   67518: (ss, ds, xs) => {
+   67419: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "harmonicsFunctions",
+       AF = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67457: (FF, cF, IF) => {
+     IF.d(cF, {
+       c: () => uF
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L8-L12` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/735.js#L100-L103) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/735.js#L8-L12)

```diff
-     var fs = xs(43583);
-     xs(57096), xs(57099);
-     const Bs = "pbrUboDeclaration",
-       Gs = "uniform vAlbedoInfos: vec2f;uniform vBaseWeightInfos: vec2f;uniform vBaseDiffuseRoughnessInfos: vec2f;uniform vAmbientInfos: vec4f;uniform vOpacityInfos: vec2f;uniform vEmissiveInfos: vec2f;uniform vLightmapInfos: vec2f;uniform vReflectivityInfos: vec3f;uniform vMicro … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "pbrDebug",
+       AF = "#if DEBUGMODE>0\nif (input.vClipSpacePosition.x/input.vClipSpacePosition.w>=uniforms.vDebugMode.x) {var color: vec3f;\n#if DEBUGMODE==1\ncolor=fragmentInputs.vPositionW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif DEBUGMODE==2 && defined(NORMAL)\ncolor=fragmentInputs.vNor … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 3. `bundles/bloxd.io/chunks/js/735.js` (Changed code · before: `L18-L222` → after: `L109-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-af7da95bacf71e3e6f465b677628bd7a336a5c3fdf87e2fb9a27095efa74c741) · [After (L109-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/735.js#L109-L210) · [Before (L18-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/735.js#L18-L222)

```diff
-   67531: (ss, ds, xs) => {
-     xs.r(ds), xs.d(ds, {
-       pbrPixelShaderWGSL: () => Ld
-     });
-     var fs = xs(43583),
-       Bs = xs(57288),
-       Gs = xs(57297),
-       Ys = xs(57303),
-       Xs = xs(57096),
-       rs = xs(57099),
-       Es = xs(67518),
-       qs = xs(57143),
-       Ns = xs(67536),
-       Ks = xs(57306),
-       ws = xs(57329);
-     const Ls = "samplerFragmentAlternateDeclaration",
- ... (189 more removed lines; see GitHub link above)
+   67454: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "pbrDirectLightingFalloffFunctions",
+       AF = "fn computeDistanceLightFalloff_Standard(lightOffset: vec3f,range: f32)->f32\n{return max(0.,1.0-length(lightOffset)/range);}\nfn computeDistanceLightFalloff_Physical(lightDistanceSquared: f32)->f32\n{return 1.0/maxEps(lightDistanceSquared);}\nfn computeDistanceLightFa … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67475: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF
+ ... (86 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/736.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/736.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f)

#### 1. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/736.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/736.js#L4)

```diff
-   67529: (ss, ds, xs) => {
+   67419: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/736.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/736.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 3. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/736.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/736.js#L11)

```diff
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 4. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L17-L56` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/736.js#L17) · [Before (L17-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/736.js#L17-L56)

```diff
-   67578: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "hdrFilteringFunctions",
-       Gs = "#ifdef NUM_SAMPLES\n#if NUM_SAMPLES>0\nfn radicalInverse_VdC(value: u32)->f32 \n{var bits=(value<<16u) | (value>>16u);bits=((bits & 0x55555555u)<<1u) | ((bits & 0xAAAAAAAAu)>>1u);bits=((bits & 0x33333333u)<<2u) | ((bits & 0xCCCCCCCCu)>>2u);bits=((bits & 0x0F0F0F0Fu)<< … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   67553: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
- ... (24 more removed lines; see GitHub link above)
+   67558: (FF, cF, IF) => {
```

#### 5. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L60-L90` → after: `L21-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L21-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/736.js#L21-L25) · [Before (L60-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/736.js#L60-L90)

```diff
-     var fs = xs(43583);
-     const Bs = "pbrBlockNormalGeometric",
-       Gs = "var viewDirectionW: vec3f=normalize(scene.vEyePosition.xyz-input.vPositionW);\n#ifdef NORMAL\nvar normalW: vec3f=normalize(input.vNormalW);\n#else\nvar normalW: vec3f=normalize(cross(dpdx(input.vPositionW),dpdy(input.vPositionW)))*scene.vEyePosition.w;\n#endif\nvar ge … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   67584: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "pbrBlockReflectance0",
-       Gs = "var reflectanceF0: f32=reflectivityOut.reflectanceF0;var specularEnvironmentR0: vec3f=reflectivityOut.colorReflectanceF0;var specularEnvironmentR90: vec3f= reflectivityOut.reflectanceF90;\n#ifdef ALPHAFRESNEL\nvar reflectance90: f32=fresnelGrazingReflectance(reflectan … [truncated]
- ... (15 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     IF(57079), IF(57086);
+     const sF = "openpbrUboDeclaration",
+       AF = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 6. `bundles/bloxd.io/chunks/js/736.js` (Changed code · before: `L96-L210` → after: `L31-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3fR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-cd84164d4b261572e20b27e8386cf8053a3bcf4de0f307a4070a5a1798b57c3f) · [After (L31-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/736.js#L31-L88) · [Before (L96-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/736.js#L96-L210)

```diff
-   67610: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "pbrDebug",
-       Gs = "#if DEBUGMODE>0\nif (input.vClipSpacePosition.x/input.vClipSpacePosition.w>=uniforms.vDebugMode.x) {var color: vec3f;\n#if DEBUGMODE==1\ncolor=fragmentInputs.vPositionW.rgb;\n#define DEBUGMODE_NORMALIZE\n#elif DEBUGMODE==2 && defined(NORMAL)\ncolor=fragmentInputs.vNor … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   67570: (ss, ds, xs) => {
-     xs.d(ds, {
-       d: () => Ys
- ... (99 more removed lines; see GitHub link above)
+   67556: (FF, cF, IF) => {
+     IF.r(cF), IF.d(cF, {
+       openpbrVertexShaderWGSL: () => wF
+     });
+     var KF = IF(43316),
+       sF = IF(57079),
+       AF = IF(57086),
+       uF = IF(67558),
+       iF = IF(57094),
+       bF = IF(57119),
+       oF = IF(57096),
+       rF = IF(67417),
+       GF = IF(57105),
+       kF = IF(57110),
+       QF = IF(57115),
+       YF = IF(57117),
+ ... (42 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/737.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/737.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5)

#### 1. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L4` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L4-L30) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L4)

```diff
-   67529: (ss, ds, xs) => {
+   67527: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "openpbrDielectricReflectance",
+       AF = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67535: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L8-L11` → after: `L34-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L34-L37) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "harmonicsFunctions",
-       Gs = "#ifdef USESPHERICALFROMREFLECTIONMAP\n#ifdef SPHERICAL_HARMONICS\nfn computeEnvironmentIrradiance(normal: vec3f)->vec3f {return uniforms.vSphericalL00\n+ uniforms.vSphericalL1_1*(normal.y)\n+ uniforms.vSphericalL10*(normal.z)\n+ uniforms.vSphericalL11*(normal.x)\n+ un … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "openpbrIblFunctions",
+       AF = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 3. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L17` → after: `L43-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L43-L69) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L17)

```diff
-   67666: (ss, ds, xs) => {
+   67552: (FF, cF, IF) => {
+     IF.d(cF, {
+       e: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "openpbrSubsurfaceLayerData",
+       AF = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67544: (FF, cF, IF) => {
+     IF.d(cF, {
+       d: () => uF
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L21-L22` → after: `L73-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L73-L74) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L21-L22)

```diff
-     var fs = xs(43583);
-     xs(57096), xs(57099);
+     var KF = IF(43316);
+     IF(56707), IF(56716);
```

#### 5. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L24-L25` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L76-L77) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L24-L25)

```diff
-       Gs = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
+       AF = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
```

#### 6. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L31` → after: `L83-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L83-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L83-L96) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L31)

```diff
-   67662: (ss, ds, xs) => {
+   67520: (FF, cF, IF) => {
+     IF.d(cF, {
+       b: () => uF
+     });
+     var KF = IF(43316);
+     const sF = "sceneFragmentDeclaration",
+       AF = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
+     KF.e.IncludesShadersStore[sF] || (KF.e.IncludesShadersStore[sF] = AF);
+     const uF = {
+       name: sF,
+       shader: AF
+     }
+   },
+   67517: (FF, cF, IF) => {
```

#### 7. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L33` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L98) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L33)

```diff
-       openpbrVertexShaderWGSL: () => ts
+       openpbrPixelShader: () => iI
```

#### 8. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L35-L51` → after: `L100-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L100-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L100-L182) · [Before (L35-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L35-L51)

```diff
-     var fs = xs(43583),
-       Bs = xs(57096),
-       Gs = xs(57099),
-       Ys = xs(67666),
-       Xs = xs(57111),
-       rs = xs(57143),
-       Es = xs(57116),
-       qs = xs(67527),
-       Ns = xs(57118),
-       Ks = xs(57124),
-       ws = xs(57131),
-       Ls = xs(57136),
-       Vs = xs(57148),
-       Fs = xs(67529);
-     const is = "openpbrNormalMapVertexDeclaration",
-       Os = "#if defined(GEOMETRY_NORMAL) || defined(PARALLAX) || defined(CLEARCOAT_BUMP) || defined(ANISOTROPIC) || defined(FUZZ)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#endif\n";
- ... (1 more removed lines; see GitHub link above)
+     var KF = IF(43316),
+       sF = IF(56914),
+       AF = IF(56920),
+       uF = IF(56927),
+       iF = IF(67520),
+       bF = IF(56909);
+     const oF = "openpbrFragmentDeclaration",
+       rF = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
+     KF.e.IncludesShadersStore[oF] || (KF.e.IncludesShadersStore[oF] = rF);
+     const GF = {
+       name: oF,
+       shader: rF
+     };
+     var kF = IF(56707),
+       QF = IF(56716),
+       YF = IF(67509),
+ ... (67 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L56-L77` → after: `L187-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L187-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L187-L277) · [Before (L56-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L56-L77)

```diff
-     var us = xs(57161),
-       gs = xs(57165),
-       es = xs(57172),
-       Rs = xs(57180),
-       Ss = xs(57188),
-       bs = xs(57190),
-       Ws = xs(57195),
-       cs = xs(57200),
-       Hs = xs(57203),
-       vs = xs(57211),
-       Us = xs(57214),
-       Ts = xs(57222),
-       ys = xs(57228),
-       Zs = xs(57231),
-       Cs = xs(57235),
-       As = xs(57239);
- ... (6 more removed lines; see GitHub link above)
+     var rc = IF(57028),
+       Gc = IF(67386);
+     const kc = "openpbrNormalMapFragment",
+       Qc = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(GEOMETRY_NORMAL)\nfloat normalScale=vGeometryNormalInfos.y;\n#else\nfloat n … [truncated]
+     KF.e.IncludesShadersStore[kc] || (KF.e.IncludesShadersStore[kc] = Qc);
+     const Yc = {
+         name: kc,
+         shader: Qc
+       },
+       zc = "openpbrBlockNormalFinal",
+       Bc = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=gl_FrontFacing ? faceNormal : -faceNormal;\n#endif\nnormalW*=sign(dot(normalW,faceNormal) … [truncated]
+     KF.e.IncludesShadersStore[zc] || (KF.e.IncludesShadersStore[zc] = Bc);
+     const Jc = {
+         name: zc,
+         shader: Bc
+       },
+ ... (75 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/737.js` (Changed code · before: `L79-L88` → after: `L279-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-deb8259e880626fdbc012945fe785d26abf0b2017c9bea7b3bf8ce39de8c70c5) · [After (L279-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/737.js#L279-L285) · [Before (L79-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/737.js#L79-L88)

```diff
-     var os = xs(57256),
-       ms = xs(57265),
-       Is = xs(57268),
-       Qs = xs(57271),
-       ks = xs(57277);
-     const Ps = "openpbrVertexShader",
-       ns = "#define OPENPBR_VERTEX_SHADER\n#include<openpbrUboDeclaration>\n#define CUSTOM_VERTEX_BEGIN\n#ifndef USE_VERTEX_PULLING\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef TANGENT\nattribute tangent: vec4f;\n#endif\n#ifdef UV1\nattribu … [truncated]
-     fs.d.ShadersStoreWGSL[Ps] || (fs.d.ShadersStoreWGSL[Ps] = ns);
-     const Ms = [Bs.e, Gs.c, Ys.d, Xs.b, rs.e, Es.b, qs.b, Ns.c, Ks.e, ws.e, Ls.d, Vs.d, Fs.c, ps, us.d, gs.e, es.d, Rs.b, Ss.c, bs.c, Ws.d, cs.b, Hs.d, vs.c, Us.d, Ts.b, ys.d, Zs.b, Cs.d, As.c, ls, os.d, ms.e, Is.d, Qs.c, ks.e];
-     for (const hs of Ms) fs.d.IncludesShadersStoreWGSL[hs.name] || (fs.d.IncludesShadersStoreWGSL[hs.name] = hs.shader);
+     var II = IF(57067),
+       KI = IF(67398);
+     const sI = "openpbrPixelShader",
+       AI = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#ifdef … [truncated]
+     KF.e.ShadersStore[sI] || (KF.e.ShadersStore[sI] = AI);
+     const uI = [sF.b, AF.b, uF.b, iF.b, bF.c, GF, kF.d, QF.c, YF.d, zF.d, BF.d, JF.e, SF.b, VF.e, tF.b, fF, MF.d, eF.d, DF.c, LF.b, CF.b, xF.c, aF.e, qF.e, PF.c, TF.b, dF.b, XF.e, yF.b, lF.b, HF.e, OF.b, UF.b, hF.e, mF.c, jF, EF, gF.c, WF.b, cc, sc, Ac.d, uc.c, oc, rc.c, Gc.d, Yc … [truncated]
+     for (const bI of uI) KF.e.IncludesShadersStore[bI.name] || (KF.e.IncludesShadersStore[bI.name] = bI.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/738.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/738.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb)

#### 1. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L4)

```diff
-   67637: (ss, ds, xs) => {
+   67569: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L6)

```diff
-       c: () => Ys
+       b: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 4. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L10-L11)

```diff
-       Gs = "struct ReflectanceParams\n{float F0;float F90;vec3 coloredF0;vec3 coloredF90;};\n#define pbr_inline\nReflectanceParams dielectricReflectance(\nin float insideIOR,in float outsideIOR,in vec3 specularColor,in float specularWeight\n)\n{ReflectanceParams outParams;float d … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+       AF = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 5. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L17)

```diff
-   67644: (ss, ds, xs) => {
+   67578: (FF, cF, IF) => {
```

#### 6. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L19)

```diff
-       c: () => Ys
+       d: () => uF
```

#### 7. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L21)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 8. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L23-L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L23-L24) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L23-L24)

```diff
-       Gs = "struct geometryInfoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;};struct geometryInfoAnisoOutParams\n{float NdotV;float NdotVUnclamped;vec3 environmentBrdf;float horizonOcclusion;float anisotropy;vec3 anisotropicTangent;vec3 … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+       AF = "struct geometryInfoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32};struct geometryInfoAnisoOutParams\n{NdotV: f32,\nNdotVUnclamped: f32,\nenvironmentBrdf: vec3f,\nhorizonOcclusion: f32,\nanisotropy: f32,\nanisotropicTange … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 9. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L30)

```diff
-   67648: (ss, ds, xs) => {
+   67585: (FF, cF, IF) => {
```

#### 10. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L32)

```diff
-       c: () => Ys
+       d: () => uF
```

#### 11. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L34)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 12. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L36-L37)

```diff
-       Gs = "#ifdef REFLECTION\nvec3 sampleIrradiance(\nin vec3 surfaceNormal\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,in vec3 vEnvironmentIrradianceSH\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || ( … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+       AF = "#ifdef REFLECTION\nfn sampleIrradiance(\nsurfaceNormal: vec3f\n#if defined(NORMAL) && defined(USESPHERICALINVERTEX)\n,vEnvironmentIrradianceSH: vec3f\n#endif\n#if (defined(USESPHERICALFROMREFLECTIONMAP) && (!defined(NORMAL) || !defined(USESPHERICALINVERTEX))) || (defi … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 13. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L43)

```diff
-   67657: (ss, ds, xs) => {
+   67597: (FF, cF, IF) => {
```

#### 14. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L45)

```diff
-       e: () => Ys
+       c: () => uF
```

#### 15. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L47)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 16. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L49-L63` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L49-L50) · [Before (L49-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L49-L63)

```diff
-       Gs = "float subsurface_weight=vSubsurfaceWeight;vec3 subsurface_color=vSubsurfaceColor.rgb;float subsurface_radius=vSubsurfaceRadius;vec3 subsurface_radius_scale=vSubsurfaceRadiusScale;float subsurface_scatter_anisotropy=clamp(vSubsurfaceScatterAnisotropy,-0.9999,0.9999);\n … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   67652: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "openpbrTransmissionLayerData",
-       Gs = "float transmission_weight=vTransmissionWeight;vec3 transmission_color=vTransmissionColor.rgb;float transmission_depth=vTransmissionDepth;vec3 transmission_scatter=vTransmissionScatter.rgb;float transmission_scatter_anisotropy=clamp(vTransmissionScatterAnisotropy,-0.99 … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+       AF = "var subsurface_weight: f32=uniforms.vSubsurfaceWeight;var subsurface_color: vec3f=uniforms.vSubsurfaceColor.rgb;var subsurface_radius: f32=uniforms.vSubsurfaceRadius;var subsurface_radius_scale: vec3f=uniforms.vSubsurfaceRadiusScale;var subsurface_scatter_anisotropy:  … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 17. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L69` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L56) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L69)

```diff
-   67620: (ss, ds, xs) => {
+   67594: (FF, cF, IF) => {
```

#### 18. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L73-L77` → after: `L60-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L60-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L60-L63) · [Before (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L73-L77)

```diff
-     var fs = xs(43583);
-     xs(56779), xs(56784);
-     const Bs = "openpbrUboDeclaration",
-       Gs = "layout(std140,column_major) uniform;uniform Material {vec2 vTangentSpaceParams;vec4 vLightingIntensity;float pointSize;vec2 vDebugMode;vec2 renderTargetSize;vec4 cameraInfo;vec4 vTextureRepetitionHexTilingParams;mat4 backgroundRefractionMatrix;vec3 vBackgroundRefracti … [truncated]
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "openpbrTransmissionLayerData",
+       AF = "var transmission_weight: f32=uniforms.vTransmissionWeight;var transmission_color: vec3f=uniforms.vTransmissionColor.rgb;var transmission_depth: f32=uniforms.vTransmissionDepth;var transmission_scatter: vec3f=uniforms.vTransmissionScatter.rgb;var transmission_scatter_a … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 19. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L83` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L69) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L83)

```diff
-   67630: (ss, ds, xs) => {
+   67558: (FF, cF, IF) => {
```

#### 20. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L87-L90` → after: `L73-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L73-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L73-L77) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L87-L90)

```diff
-     var fs = xs(43583);
-     const Bs = "sceneFragmentDeclaration",
-       Gs = "uniform mat4 viewProjection;\n#ifdef MULTIVIEW\nuniform mat4 viewProjectionR;\n#endif\nuniform mat4 view;uniform mat4 projection;uniform vec4 vEyePosition;uniform mat4 inverseProjection;\n";
-     fs.d.IncludesShadersStore[Bs] || (fs.d.IncludesShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     IF(57079), IF(57086);
+     const sF = "openpbrUboDeclaration",
+       AF = "uniform vTangentSpaceParams: vec2f;uniform vLightingIntensity: vec4f;uniform pointSize: f32;uniform vDebugMode: vec2f;uniform renderTargetSize: vec2f;uniform cameraInfo: vec4f;uniform vTextureRepetitionHexTilingParams: vec4f;uniform backgroundRefractionMatrix: mat4x4f … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sF] || (KF.e.IncludesShadersStoreWGSL[sF] = AF);
```

#### 21. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L96` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L83) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L96)

```diff
-   67628: (ss, ds, xs) => {
+   67564: (FF, cF, IF) => {
```

#### 22. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L98` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L85) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L98)

```diff
-       openpbrPixelShader: () => Xd
+       openpbrPixelShaderWGSL: () => AI
```

#### 23. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L100-L121` → after: `L87-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L87-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L87-L98) · [Before (L100-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L100-L121)

```diff
-     var fs = xs(43583),
-       Bs = xs(56953),
-       Gs = xs(56958),
-       Ys = xs(56963),
-       Xs = xs(67630),
-       rs = xs(56946);
-     const Es = "openpbrFragmentDeclaration",
-       qs = "uniform float vBaseWeight;uniform vec4 vBaseColor;uniform float vBaseDiffuseRoughness;uniform vec4 vReflectanceInfo;uniform vec4 vSpecularColor;uniform vec3 vSpecularAnisotropy;uniform float vTransmissionWeight;uniform vec3 vTransmissionColor;uniform float vTransmissi … [truncated]
-     fs.d.IncludesShadersStore[Es] || (fs.d.IncludesShadersStore[Es] = qs);
-     const Ns = {
-       name: Es,
-       shader: qs
-     };
-     var Ks = xs(56779),
-       ws = xs(56784),
-       Ls = xs(67620),
- ... (6 more removed lines; see GitHub link above)
+     var KF = IF(43316),
+       sF = IF(57255),
+       AF = IF(57261),
+       uF = IF(57264),
+       iF = IF(57079),
+       bF = IF(57086),
+       oF = IF(67558),
+       rF = IF(57119),
+       GF = IF(67431),
+       kF = IF(57266),
+       QF = IF(57290),
+       YF = IF(67435);
```

#### 24. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L123-L124` → after: `L100-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L100-L101) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L123-L124)

```diff
-       es = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     fs.d.IncludesShadersStore[gs] || (fs.d.IncludesShadersStore[gs] = es);
+       BF = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
+     KF.e.IncludesShadersStoreWGSL[zF] || (KF.e.IncludesShadersStoreWGSL[zF] = BF);
```

#### 25. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L129-L136` → after: `L106-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L106-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L106-L124) · [Before (L129-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L129-L136)

```diff
-     var Ss = xs(57006),
-       bs = xs(57037),
-       Ws = xs(56856),
-       cs = xs(57045),
-       Hs = xs(57019),
-       vs = xs(56798),
-       Us = xs(67452),
-       Ts = xs(67461),
+     var SF = IF(57294),
+       VF = IF(57327),
+       tF = IF(57166),
+       RF = IF(57336),
+       pF = IF(57306),
+       fF = IF(57096),
+       MF = IF(67437),
+       eF = IF(67445),
+       DF = IF(67447),
+       LF = IF(57300),
+       CF = IF(57284),
+       xF = IF(67419),
+       aF = IF(57274),
+       qF = IF(67449),
+       PF = IF(67454),
+       TF = IF(67417),
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L138-L147` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L126-L127) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L138-L147)

```diff
-       Zs = xs(57015),
-       Cs = xs(56992),
-       As = xs(67432),
-       zs = xs(56982),
-       as = xs(67472),
-       ls = xs(67480),
-       os = xs(67429),
-       ms = xs(67484),
-       Is = xs(67487),
-       Qs = xs(67494);
+       HF = IF(67475),
+       OF = IF(67481);
```

#### 27. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L149-L150` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L129-L130) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L149-L150)

```diff
-       Ps = "#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying mat3 vTBN;\n#endif\n#ifdef OBJECTSPACE_NORMALMAP\nuniform mat4 normalMatrix;\n#if defined(WEBGL … [truncated]
-     fs.d.IncludesShadersStore[ks] || (fs.d.IncludesShadersStore[ks] = Ps);
+       hF = "#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(ANISOTROPIC) || defined(FUZZ) || defined(DETAIL)\n#if defined(TANGENT) && defined(NORMAL) \nvarying vTBN0: vec3f;varying vTBN1: vec3f;varying vTBN2: vec3f;\n#endif\n#ifdef OBJECTSPACE_NORMALMAP\n … [truncated]
+     KF.e.IncludesShadersStoreWGSL[UF] || (KF.e.IncludesShadersStoreWGSL[UF] = hF);
```

#### 28. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L156-L157` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L136-L137) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L156-L157)

```diff
-       ts = "#if defined(GEOMETRY_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal,_SAMPLERNAME_,geometryNormal)\n#endif\n#if defined(GEOMETRY_COAT_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_COAT_NORMA … [truncated]
-     fs.d.IncludesShadersStore[Ms] || (fs.d.IncludesShadersStore[Ms] = ts);
+       ZF = "#if defined(GEOMETRY_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_NORMAL,_VARYINGNAME_,GeometryNormal,_SAMPLERNAME_,geometryNormal)\n#endif\n#if defined(GEOMETRY_COAT_NORMAL)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,GEOMETRY_COAT_NORMA … [truncated]
+     KF.e.IncludesShadersStoreWGSL[nF] || (KF.e.IncludesShadersStoreWGSL[nF] = ZF);
```

#### 29. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L162-L163` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L142-L143) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L162-L163)

```diff
-     var Ds = xs(57004),
-       sj = xs(67637);
+     var NF = IF(57292),
+       wF = IF(67569);
```

#### 30. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L165-L166` → after: `L145-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L145-L146) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L165-L166)

```diff
-       dj = "#define pbr_inline\nReflectanceParams conductorReflectance(in vec3 baseColor,in vec3 specularColor,in float specularWeight)\n{ReflectanceParams outParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeight;o … [truncated]
-     fs.d.IncludesShadersStore[jj] || (fs.d.IncludesShadersStore[jj] = dj);
+       gF = "#define pbr_inline\nfn conductorReflectance(baseColor: vec3f,specularColor: vec3f,specularWeight: f32)->ReflectanceParams\n{var outParams: ReflectanceParams;\n#if (CONDUCTOR_SPECULAR_MODEL==CONDUCTOR_SPECULAR_MODEL_OPENPBR)\noutParams.coloredF0=baseColor*specularWeigh … [truncated]
+     KF.e.IncludesShadersStoreWGSL[EF] || (KF.e.IncludesShadersStoreWGSL[EF] = gF);
```

#### 31. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L172-L173` → after: `L152-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L152-L153) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L172-L173)

```diff
-       Jj = "float compute_specular_occlusion(const float n_dot_v,const float metallic,const float ambient_occlusion,const float roughness)\n{float specular_occlusion=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlu … [truncated]
-     fs.d.IncludesShadersStore[fj] || (fs.d.IncludesShadersStore[fj] = Jj);
+       Fc = "fn compute_specular_occlusion(n_dot_v: f32,metallic: f32,ambient_occlusion: f32,roughness: f32)->f32\n{let specular_occlusion: f32=saturate(pow(n_dot_v+ambient_occlusion,exp2(-16.0*roughness-1.0))-1.0+ambient_occlusion);return mix(specular_occlusion,1.0,metallic*squar … [truncated]
+     KF.e.IncludesShadersStoreWGSL[vF] || (KF.e.IncludesShadersStoreWGSL[vF] = Fc);
```

#### 32. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L178-L179` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L158-L159) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L178-L179)

```diff
-     var Gj = xs(67644),
-       Yj = xs(67648);
+     var Ic = IF(67578),
+       Kc = IF(67585);
```

#### 33. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L181-L182` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L161-L162) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L181-L182)

```diff
-       rj = "struct OpenPBRHomogeneousVolume {vec3 extinction_coeff; \nvec3 ss_albedo; \nvec3 multi_scatter_color; \nvec3 absorption_coeff; \nvec3 scatter_coeff; \nfloat anisotropy; };OpenPBRHomogeneousVolume computeOpenPBRTransmissionVolume(\nin vec3 transmission_color,\nin float … [truncated]
-     fs.d.IncludesShadersStore[Xj] || (fs.d.IncludesShadersStore[Xj] = rj);
+       Ac = "struct OpenPBRHomogeneousVolume {extinction_coeff: vec3f, \nss_albedo: vec3f, \nmulti_scatter_color: vec3f, \nabsorption_coeff: vec3f, \nscatter_coeff: vec3f, \nanisotropy: f32, };fn computeOpenPBRTransmissionVolume(\ntransmission_color: vec3f,\ntransmission_depth: f3 … [truncated]
+     KF.e.IncludesShadersStoreWGSL[sc] || (KF.e.IncludesShadersStoreWGSL[sc] = Ac);
```

#### 34. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L187-L188` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L167-L168) · [Before (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L187-L188)

```diff
-     var qj = xs(57051),
-       Nj = xs(67500);
+     var ic = IF(57338),
+       bc = IF(67490);
```

#### 35. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L190-L191` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L170-L171) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L190-L191)

```diff
-       wj = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(GEOMETRY_NORMAL)\nfloat normalScale=vGeometryNormalInfos.y;\n#else\nfloat n … [truncated]
-     fs.d.IncludesShadersStore[Kj] || (fs.d.IncludesShadersStore[Kj] = wj);
+       rc = "var uvOffset: vec2f= vec2f(0.0,0.0);\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nvar normalScale: f32=1.0;\n#elif defined(GEOMETRY_NORMAL)\nvar normalScale: f32=uniforms.vGeometryNormalI … [truncated]
+     KF.e.IncludesShadersStoreWGSL[oc] || (KF.e.IncludesShadersStoreWGSL[oc] = rc);
```

#### 36. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L197-L198` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L177-L178) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L197-L198)

```diff
-       Fj = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvec3 faceNormal=normalize(cross(dFdx(vPositionW),dFdy(vPositionW)))*vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=gl_FrontFacing ? faceNormal : -faceNormal;\n#endif\nnormalW*=sign(dot(normalW,faceNormal) … [truncated]
-     fs.d.IncludesShadersStore[Vj] || (fs.d.IncludesShadersStore[Vj] = Fj);
+       Qc = "#if defined(FORCENORMALFORWARD) && defined(NORMAL)\nvar faceNormal: vec3f=normalize(cross(dpdx(fragmentInputs.vPositionW),dpdy(fragmentInputs.vPositionW)))*scene.vEyePosition.w;\n#if defined(TWOSIDEDLIGHTING)\nfaceNormal=select(-faceNormal,faceNormal,fragmentInputs.fr … [truncated]
+     KF.e.IncludesShadersStoreWGSL[kc] || (KF.e.IncludesShadersStoreWGSL[kc] = Qc);
```

#### 37. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L204-L205` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L184-L185) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L204-L205)

```diff
-       pj = "vec3 base_color=vec3(0.8);float base_metalness=0.0;float base_diffuse_roughness=0.0;float specular_weight=1.0;float specular_roughness=0.3;vec3 specular_color=vec3(1.0);float specular_roughness_anisotropy=0.0;float specular_ior=1.5;float alpha=1.0;vec2 geometry_tangen … [truncated]
-     fs.d.IncludesShadersStore[Oj] || (fs.d.IncludesShadersStore[Oj] = pj);
+       Bc = "var base_color=vec3f(0.8);var base_metalness: f32=0.0;var base_diffuse_roughness: f32=0.0;var specular_weight: f32=1.0;var specular_roughness: f32=0.3;var specular_color: vec3f=vec3f(1.0);var specular_roughness_anisotropy: f32=0.0;var specular_ior: f32=1.5;var alpha:  … [truncated]
+     KF.e.IncludesShadersStoreWGSL[zc] || (KF.e.IncludesShadersStoreWGSL[zc] = Bc);
```

#### 38. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L210-L211` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L190-L191) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L210-L211)

```diff
-     var gj = xs(67652),
-       ej = xs(67657);
+     var Sc = IF(67594),
+       Vc = IF(67597);
```

#### 39. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L213-L214` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L193-L194) · [Before (L213-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L213-L214)

```diff
-       Sj = "float coat_weight=0.0;vec3 coat_color=vec3(1.0);float coat_roughness=0.0;float coat_roughness_anisotropy=0.0;float coat_ior=1.6;float coat_darkening=1.0;vec2 geometry_coat_tangent=vec2(1.0,0.0);\n#ifdef COAT_WEIGHT\nvec4 coatWeightFromTexture=TEXRD(coatWeightSampler,v … [truncated]
-     fs.d.IncludesShadersStore[Rj] || (fs.d.IncludesShadersStore[Rj] = Sj);
+       Rc = "var coat_weight: f32=0.0f;var coat_color: vec3f=vec3f(1.0f);var coat_roughness: f32=0.0f;var coat_roughness_anisotropy: f32=0.0f;var coat_ior: f32=1.6f;var coat_darkening: f32=1.0f;var geometry_coat_tangent: vec2f=vec2f(1.0f,0.0f);\n#ifdef COAT_WEIGHT\nvar coatWeightF … [truncated]
+     KF.e.IncludesShadersStoreWGSL[tc] || (KF.e.IncludesShadersStoreWGSL[tc] = Rc);
```

#### 40. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L220-L221` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L200-L201) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L220-L221)

```diff
-       cj = "#ifdef THIN_FILM\nfloat thin_film_weight=vThinFilmWeight;float thin_film_thickness=vThinFilmThickness.r*1000.0; \nfloat thin_film_ior=vThinFilmIor;\n#ifdef THIN_FILM_WEIGHT\nfloat thinFilmWeightFromTexture=TEXRD(thinFilmWeightSampler,vThinFilmWeightUV+uvOffset).r*vThi … [truncated]
-     fs.d.IncludesShadersStore[Wj] || (fs.d.IncludesShadersStore[Wj] = cj);
+       Mc = "#ifdef THIN_FILM\nvar thin_film_weight: f32=uniforms.vThinFilmWeight;var thin_film_thickness: f32=uniforms.vThinFilmThickness.r*1000.0f; \nvar thin_film_ior: f32=uniforms.vThinFilmIor;\n#ifdef THIN_FILM_WEIGHT\nvar thinFilmWeightFromTexture: f32=TEXRD(thinFilmWeightSa … [truncated]
+     KF.e.IncludesShadersStoreWGSL[fc] || (KF.e.IncludesShadersStoreWGSL[fc] = Mc);
```

#### 41. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L227-L228` → after: `L207-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L207-L208) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L227-L228)

```diff
-       Uj = "float fuzz_weight=0.0;vec3 fuzz_color=vec3(1.0);float fuzz_roughness=0.0;\n#ifdef FUZZ\n#ifdef FUZZ_WEIGHT\nvec4 fuzzWeightFromTexture=TEXRD(fuzzWeightSampler,vFuzzWeightUV+uvOffset);\n#endif\n#ifdef FUZZ_COLOR\nvec4 fuzzColorFromTexture=TEXRD(fuzzColorSampler,vFuzzCo … [truncated]
-     fs.d.IncludesShadersStore[vj] || (fs.d.IncludesShadersStore[vj] = Uj);
+       Lc = "var fuzz_weight: f32=0.0f;var fuzz_color: vec3f=vec3f(1.0f);var fuzz_roughness: f32=0.0f;\n#ifdef FUZZ\n#ifdef FUZZ_WEIGHT\nlet fuzzWeightFromTexture: vec4f=TEXRD(fuzzWeightSampler,fuzzWeightSamplerSampler,fragmentInputs.vFuzzWeightUV+uvOffset);\n#endif\n#ifdef FUZZ_C … [truncated]
+     KF.e.IncludesShadersStoreWGSL[Dc] || (KF.e.IncludesShadersStoreWGSL[Dc] = Lc);
```

#### 42. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L234-L235` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L214-L215) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L234-L235)

```diff
-       Zj = "vec3 ambient_occlusion=vec3(1.0);float specular_ambient_occlusion=1.0;float coat_specular_ambient_occlusion=1.0;\n#ifdef AMBIENT_OCCLUSION\nvec3 ambientOcclusionFromTexture=TEXRD(ambientOcclusionSampler,vAmbientOcclusionUV+uvOffset).rgb;ambient_occlusion=vec3(ambientO … [truncated]
-     fs.d.IncludesShadersStore[yj] || (fs.d.IncludesShadersStore[yj] = Zj);
+       ac = "var ambient_occlusion: vec3f=vec3f(1.0f,1.0f,1.0f);var specular_ambient_occlusion: f32=1.0f;var coat_specular_ambient_occlusion: f32=1.0f;\n#ifdef AMBIENT_OCCLUSION\nvar ambientOcclusionFromTexture: vec3f=TEXRD(ambientOcclusionSampler,ambientOcclusionSamplerSampler,fr … [truncated]
+     KF.e.IncludesShadersStoreWGSL[xc] || (KF.e.IncludesShadersStoreWGSL[xc] = ac);
```

#### 43. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L240` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L220) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L240)

```diff
-     var Aj = xs(57064);
+     var Pc = IF(57356);
```

#### 44. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L242-L243` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L222-L223) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L242-L243)

```diff
-       aj = "vec4 slab_translucent_background=vec4(0.,0.,0.,1.);\n#ifdef REFRACTED_BACKGROUND\n{float refractionLOD=min(transmission_roughness,0.8)*vBackgroundRefractionInfos.x;float lodTexelSize=pow(2.0,refractionLOD-vBackgroundRefractionInfos.x);\n#ifdef DISPERSION\n{\n#ifdef RE … [truncated]
-     fs.d.IncludesShadersStore[zj] || (fs.d.IncludesShadersStore[zj] = aj);
+       dc = "var slab_translucent_background: vec4f=vec4f(0.,0.,0.,1.);\n#ifdef REFRACTED_BACKGROUND\n{let refractionLOD: f32=min(transmission_roughness,0.8)*uniforms.vBackgroundRefractionInfos.x;let lodTexelSize: f32=pow(2.0f,refractionLOD-uniforms.vBackgroundRefractionInfos.x);\ … [truncated]
+     KF.e.IncludesShadersStoreWGSL[Tc] || (KF.e.IncludesShadersStoreWGSL[Tc] = dc);
```

#### 45. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L249-L250` → after: `L229-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L229-L230) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L249-L250)

```diff
-       mj = "#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)\nvec3 coatAbsorption=vec3(1.0);float coatIblFresnel=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);float hemisphere_avg_fresnel=coatReflectance. … [truncated]
-     fs.d.IncludesShadersStore[oj] || (fs.d.IncludesShadersStore[oj] = mj);
+       lc = "#if defined(REFLECTION) || defined(REFRACTED_BACKGROUND)\nvar coatAbsorption=vec3f(1.0f);var coatIblFresnel: f32=0.0;if (coat_weight>0.0) {coatIblFresnel=computeDielectricIblFresnel(coatReflectance,coatGeoInfo.environmentBrdf);let hemisphere_avg_fresnel: f32=coatRefle … [truncated]
+     KF.e.IncludesShadersStoreWGSL[yc] || (KF.e.IncludesShadersStoreWGSL[yc] = lc);
```

#### 46. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L256-L257` → after: `L236-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L236-L237) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L256-L257)

```diff
-       kj = "#ifdef LIGHT{X}\npreLightingInfo preInfo{X};preLightingInfo preInfoCoat{X};vec4 lightColor{X}=light{X}.vLightDiffuse;float shadow{X}=1.;\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X})\n#else\n#define CUS … [truncated]
-     fs.d.IncludesShadersStore[Qj] || (fs.d.IncludesShadersStore[Qj] = kj);
+       Uc = "#ifdef LIGHT{X}\nvar preInfo{X}: preLightingInfo;var preInfoCoat{X}: preLightingInfo;let lightColor{X}: vec4f=light{X}.vLightDiffuse;var shadow{X}: f32=1.0f;\n#if defined(SHADOWONLY) || defined(LIGHTMAP) && defined(LIGHTMAPEXCLUDED{X}) && defined(LIGHTMAPNOSPECULAR{X} … [truncated]
+     KF.e.IncludesShadersStoreWGSL[Oc] || (KF.e.IncludesShadersStoreWGSL[Oc] = Uc);
```

#### 47. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L263-L264` → after: `L243-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L243-L244) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L263-L264)

```diff
-       Mj = "#ifdef LIGHT{X}\n{vec3 slab_diffuse=vec3(0.,0.,0.);vec3 slab_translucent=vec3(0.,0.,0.);vec3 slab_glossy=vec3(0.,0.,0.);float specularFresnel=0.0;vec3 specularColoredFresnel=vec3(0.,0.,0.);vec3 slab_metal=vec3(0.,0.,0.);vec3 slab_coat=vec3(0.,0.,0.);float coatFresnel= … [truncated]
-     fs.d.IncludesShadersStore[nj] || (fs.d.IncludesShadersStore[nj] = Mj);
+       nc = "#ifdef LIGHT{X}\n{var slab_diffuse: vec3f=vec3f(0.f,0.f,0.f);var slab_translucent: vec3f=vec3f(0.f,0.f,0.f);var slab_glossy: vec3f=vec3f(0.f,0.f,0.f);var specularFresnel: f32=0.0f;var specularColoredFresnel: vec3f=vec3f(0.f,0.f,0.f);var slab_metal: vec3f=vec3f(0.f,0.f … [truncated]
+     KF.e.IncludesShadersStoreWGSL[mc] || (KF.e.IncludesShadersStoreWGSL[mc] = nc);
```

#### 48. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L269-L271` → after: `L249-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L249-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L249-L252) · [Before (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L269-L271)

```diff
-     var hj = xs(57074),
-       Dj = xs(57081),
-       sd = xs(67508);
+     var jc = IF(57369),
+       Nc = IF(57376),
+       wc = IF(67492),
+       Ec = IF(57379);
```

#### 49. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L273-L274` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L254-L255) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L273-L274)

```diff
-       dd = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nfloat writeGeometryInfo=1.0;\n#else\nfloat writeGeometryInfo=finalColor.a>ALPHATESTVALUE ? 1.0 : 0.0;\n#endif\n#ifdef PREPASS_POSITION\nWRITE_GEOMETRY_FRAGMENT_OUTPUT(PREPASS_POSITION_INDEX,vec4(vPositionW,writeGeometryInfo));\ … [truncated]
-     fs.d.IncludesShadersStore[jd] || (fs.d.IncludesShadersStore[jd] = dd);
+       Wc = "#if SCENE_MRT_COUNT>0\n#ifdef ALPHATEST\nvar writeGeometryInfo: f32=1.0;\n#else\nvar writeGeometryInfo: f32=select(0.0,1.0,finalColor.a>ALPHATESTVALUE);\n#endif\nvar fragData: array<vec4<f32>,SCENE_MRT_COUNT>;\n#ifdef PREPASS_MESH_BLEND_TAG\nvar meshBlendTagOutput: ve … [truncated]
+     KF.e.IncludesShadersStoreWGSL[gc] || (KF.e.IncludesShadersStoreWGSL[gc] = Wc);
```

#### 50. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L279-L280` → after: `L260-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L260-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L260-L261) · [Before (L279-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L279-L280)

```diff
-     var fd = xs(57088),
-       Jd = xs(67510);
+     var FI = IF(57383),
+       cI = IF(67499);
```

#### 51. `bundles/bloxd.io/chunks/js/738.js` (Changed code · before: `L282-L285` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04ebR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-78f70f4d975a4159c3e13867ac05f422e49307c789d7102fdd5e98cd359d04eb) · [After (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/738.js#L263-L266) · [Before (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/738.js#L282-L285)

```diff
-       Gd = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_EXTENSION\n#if defined(GEOMETRY_NORMAL) || defined(GEOMETRY_COAT_NORMAL) || !defined(NORMAL) || defined(FORCENORMALFORWARD) || defined(SPECULARAA)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#ifdef … [truncated]
-     fs.d.ShadersStore[Bd] || (fs.d.ShadersStore[Bd] = Gd);
-     const Yd = [Bs.c, Gs.e, Ys.e, Xs.c, rs.d, Ns, Ks.e, ws.e, Ls.b, Vs.b, Fs.d, is.b, Os.c, ps.b, us.c, Rs, Ss.d, bs.b, Ws.b, cs.c, Hs.c, vs.d, Us.b, Ts.b, ys.e, Zs.e, Cs.e, As.e, zs.d, as.c, ls.d, os.d, ms.b, Is.e, Qs.b, ns, hs, Ds.b, sj.c, xj, Bj, Gj.c, Yj.c, Ej, qj.d, Nj.c, Lj … [truncated]
-     for (const rd of Yd) fs.d.IncludesShadersStore[rd.name] || (fs.d.IncludesShadersStore[rd.name] = rd.shader);
+       KI = "#define OPENPBR_FRAGMENT_SHADER\n#define CUSTOM_FRAGMENT_BEGIN\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#ifndef FROMLINEARSPACE\n#define FROMLINEARSPACE\n#endif\n#include<openpbrUboDeclaration>\n#include<pbrFragmentExtraDeclaration>\n# … [truncated]
+     KF.e.ShadersStoreWGSL[II] || (KF.e.ShadersStoreWGSL[II] = KI);
+     const sI = [sF.b, AF.d, uF.c, iF.b, bF.d, oF.c, rF.e, GF.d, kF.c, QF.c, YF.b, JF, SF.b, VF.d, tF.d, RF.c, pF.b, fF.d, MF.e, eF.d, DF.c, LF.c, CF.c, xF.c, aF.c, qF.c, PF.d, TF.d, dF.c, XF.d, yF.b, lF.d, HF.b, OF.b, mF, jF, NF.c, wF.b, WF, cc, Ic.d, Kc.d, uc, ic.e, bc.c, Gc, Yc … [truncated]
+     for (const uI of sI) KF.e.IncludesShadersStoreWGSL[uI.name] || (KF.e.IncludesShadersStoreWGSL[uI.name] = uI.shader);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/739.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/739.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0)

#### 1. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L4-L83` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/739.js#L4) · [Before (L4-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/739.js#L4-L83)

```diff
-   67679: (ss, ds, xs) => {
-     xs.d(ds, {
-       c: () => Ys
-     });
-     var fs = xs(43583);
-     const Bs = "openpbrDielectricReflectance",
-       Gs = "struct ReflectanceParams\n{F0: f32,\nF90: f32,\ncoloredF0: vec3f,\ncoloredF90: vec3f,};\n#define pbr_inline\nfn dielectricReflectance(\ninsideIOR: f32,outsideIOR: f32,specularColor: vec3f,specularWeight: f32\n)->ReflectanceParams\n{var outParams: ReflectanceParams;let … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Bs] || (fs.d.IncludesShadersStoreWGSL[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
-     }
-   },
-   67683: (ss, ds, xs) => {
-     xs.d(ds, {
-       e: () => Ys
- ... (64 more removed lines; see GitHub link above)
+   67630: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L85` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/739.js#L6) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/739.js#L85)

```diff
-       openpbrPixelShaderWGSL: () => Gd
+       textureMergerPixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/739.js` (Changed code · before: `L87-L266` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-a3193d059e683979e781f454d5395c2470dd7d013b4ed8a724f4e293a8843cc0) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/739.js#L8-L11) · [Before (L87-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/739.js#L87-L266)

```diff
-     var fs = xs(43583),
-       Bs = xs(57288),
-       Gs = xs(57297),
-       Ys = xs(57303),
-       Xs = xs(57096),
-       rs = xs(57099),
-       Es = xs(67666),
-       qs = xs(57143),
-       Ns = xs(67536),
-       Ks = xs(57306),
-       ws = xs(57329),
-       Ls = xs(67539);
-     const Vs = "openpbrFragmentSamplersDeclaration",
-       Fs = "#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_COLOR,_VARYINGNAME_,BaseColor,_SAMPLERNAME_,baseColor)\n#include<samplerFragmentDeclaration>(_DEFINENAME_,BASE_WEIGHT,_VARYINGNAME_,BaseWeight,_SAMPLERNAME_,baseWeight)\n#include<samplerFragmentDeclaration>(_DEFIN … [truncated]
-     fs.d.IncludesShadersStoreWGSL[Vs] || (fs.d.IncludesShadersStoreWGSL[Vs] = Fs);
-     const is = {
- ... (164 more removed lines; see GitHub link above)
+     var KF = IF(43316);
+     const sF = "textureMergerPixelShader",
+       AF = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/740.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/740.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361)

#### 1. `bundles/bloxd.io/chunks/js/740.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/740.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/740.js#L4)

```diff
-   67723: (ss, ds, xs) => {
+   67633: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/740.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/740.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/740.js#L6)

```diff
-       textureMergerPixelShaderWGSL: () => Ys
+       textureMergerPixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/740.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/740.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/740.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 4. `bundles/bloxd.io/chunks/js/740.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-bcf68ba7946e880aa2491692b82a531631582214de1217d443181e15038f5361) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/740.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/740.js#L10-L11)

```diff
-       Gs = "#ifdef USE_TEXTURE0\nvar inputTexture0Sampler: sampler;var inputTexture0: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE1\nvar inputTexture1Sampler: sampler;var inputTexture1: texture_2d<f32>;\n#endif\n#ifdef USE_TEXTURE2\nvar inputTexture2Sampler: sampler;var inputText … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+       AF = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/741.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/741.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4)

#### 1. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/741.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/741.js#L4)

```diff
-   67727: (ss, ds, xs) => {
+   67639: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/741.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/741.js#L6)

```diff
-       textureMergerPixelShader: () => Ys
+       proceduralVertexShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/741.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-01c7af0518b2d9da34bc05baa258a6e8a6b9f0ba9019f460aa2ab7ac599d88a4) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/741.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/741.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "textureMergerPixelShader",
-       Gs = "#ifdef USE_TEXTURE0\nuniform sampler2D inputTexture0;\n#endif\n#ifdef USE_TEXTURE1\nuniform sampler2D inputTexture1;\n#endif\n#ifdef USE_TEXTURE2\nuniform sampler2D inputTexture2;\n#endif\n#ifdef USE_TEXTURE3\nuniform sampler2D inputTexture3;\n#endif\n#ifdef RED_FROM_ … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "proceduralVertexShader",
+       AF = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/742.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/742.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4)

#### 1. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/742.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/742.js#L4)

```diff
-   67729: (ss, ds, xs) => {
+   67644: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/742.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/742.js#L6)

```diff
-       proceduralVertexShaderWGSL: () => Ys
+       proceduralVertexShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/742.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/742.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 4. `bundles/bloxd.io/chunks/js/742.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-3eff4c6f48c472a08b5b4f0d99ee4d2a99fe02b3a94f26deda40335dd3234af4) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/742.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/742.js#L10-L11)

```diff
-       Gs = "attribute position: vec2f;varying vPosition: vec2f;varying vUV: vec2f;const madd: vec2f= vec2f(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\n@vertex\nfn main(input : VertexInputs)->FragmentInputs {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvertexOutputs.vPosition=vertexInput … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+       AF = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/743.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/743.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac)

#### 1. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/743.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/743.js#L4)

```diff
-   67735: (ss, ds, xs) => {
+   67652: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/743.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/743.js#L6)

```diff
-       proceduralVertexShader: () => Ys
+       greasedLinePixelShaderWGSL: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/743.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3acR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-aca92d8363bc2bab2a864c0639a5306b86fde7ea2d197fd1d50f53a9f9eca3ac) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/743.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/743.js#L8-L11)

```diff
-     var fs = xs(43583);
-     const Bs = "proceduralVertexShader",
-       Gs = "attribute vec2 position;varying vec2 vPosition;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvPosition=position;vUV=position*madd+madd;gl_Position=vec4(position,0.0,1.0);\n#defi … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
+     var KF = IF(43316);
+     const sF = "greasedLinePixelShader",
+       AF = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
+     KF.e.ShadersStoreWGSL[sF] || (KF.e.ShadersStoreWGSL[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/744.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/744.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412)

#### 1. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/744.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/744.js#L4)

```diff
-   67747: (ss, ds, xs) => {
+   67664: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/744.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/744.js#L6)

```diff
-       greasedLinePixelShaderWGSL: () => Ys
+       greasedLinePixelShader: () => uF
```

#### 3. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/744.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/744.js#L8)

```diff
-     var fs = xs(43583);
+     var KF = IF(43316);
```

#### 4. `bundles/bloxd.io/chunks/js/744.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-816b46937d246c2631701a5eec033849ec66dfa143aa8a5474b292b0da6b3412) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/744.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/744.js#L10-L11)

```diff
-       Gs = "var grlColors: texture_2d<f32>;var grlColorsSampler: sampler;uniform grlUseColors: f32;uniform grlUseDash: f32;uniform grlDashArray: f32;uniform grlDashOffset: f32;uniform grlDashRatio: f32;uniform grlVisibility: f32;uniform grlColorsWidth: f32;uniform grl_colorModeAn … [truncated]
-     fs.d.ShadersStoreWGSL[Bs] || (fs.d.ShadersStoreWGSL[Bs] = Gs);
+       AF = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
+     KF.e.ShadersStore[sF] || (KF.e.ShadersStore[sF] = AF);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/745.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/745.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990)

#### 1. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/745.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/745.js#L4)

```diff
-   67756: (ss, ds, xs) => {
+   67670: (FF, cF, IF) => {
```

#### 2. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/745.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/745.js#L6)

```diff
-       greasedLinePixelShader: () => Ys
+       rebuildScenePbrPipelines: () => iF,
+       rebuildSceneRenderables: () => bF
```

#### 3. `bundles/bloxd.io/chunks/js/745.js` (Changed code · before: `L8-L14` → after: `L9-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-25a2ef86cbbc5cb8d3d79079e6ae392003e815c2883ddcf048525f52f8b00990) · [After (L9-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/745.js#L9-L192) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/745.js#L8-L14)

```diff
-     var fs = xs(43583);
-     const Bs = "greasedLinePixelShader",
-       Gs = "precision highp float;uniform sampler2D grlColors;uniform float grlUseColors;uniform float grlUseDash;uniform float grlDashArray;uniform float grlDashOffset;uniform float grlDashRatio;uniform float grlVisibility;uniform float grlColorsWidth;uniform vec2 grl_colorModeA … [truncated]
-     fs.d.ShadersStore[Bs] || (fs.d.ShadersStore[Bs] = Gs);
-     const Ys = {
-       name: Bs,
-       shader: Gs
+     var KF = IF(56551),
+       sF = (FF, cF) => FF.order - cF.order,
+       AF = 8,
+       uF = FF => bF(FF);
+     async function iF(FF) {
+       let cF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       await oF(FF, "pbr", cF)
+     }
+     async function bF(FF) {
+       await oF(FF, void 0, !1)
+     }
+     async function oF(FF, cF, iF) {
+       const bF = FF;
+       if (!bF._built && !iF) return;
+       const oF = bF._lightListVersion ?? 0,
+         rF = bF.surface.engine,
+ ... (168 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/92.js` (d74n7s.47e0d8cb → tjvbl.ddc90569)

- **File**: `bundles/bloxd.io/chunks/js/92.js` (812 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca)

#### 1. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L4-L5)

```diff
-   11357: (ss, ds) => {
-     ds.c = 8, ds.h = function(ss, ds, xs, fs) {
+   11290: (FF, cF) => {
+     cF.e = 8, cF.i = function(FF, cF, IF, KF) {
```

#### 2. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L11) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L11)

```diff
-     }, ds.e = function(ss) {
+     }, cF.f = function(FF) {
```

#### 3. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L25)

```diff
-   11419: (ss, ds, xs) => {
+   11368: (FF, cF, IF) => {
```

#### 4. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L27-L28` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L27) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L27-L28)

```diff
-       A: () => Ls,
-       C: () => Es,
+       B: () => zF,
```

#### 5. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L31-L34` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L32-L33) · [Before (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L31-L34)

```diff
-       f: () => Bs,
-       h: () => Fs,
-       k: () => rs,
-       l: () => is,
+       i: () => sF,
+       m: () => BF,
```

#### 6. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L39` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L38-L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L39)

```diff
-       y: () => Vs
+       v: () => AF,
+       x: () => QF
```

#### 7. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L105` → after: `L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L105) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L105)

```diff
-   11450: (ss, ds, xs) => {
+   11395: (FF, cF, IF) => {
```

#### 8. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L107-L110` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L107-L109) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L107-L110)

```diff
-       b: () => Bs,
-       c: () => Gs,
-       e: () => fs,
-       h: () => rs,
+       d: () => sF,
+       f: () => AF,
+       j: () => KF,
```

#### 9. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L112` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L111-L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L112)

```diff
-       o: () => Ys
+       n: () => iF,
+       r: () => uF
```

#### 10. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L123)

```diff
-       return `${Gs.road} ${ss}`
+       return `${AF.road} ${FF}`
```

#### 11. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L127)

```diff
-       return `${Gs.line} ${ss}`
+       return `${AF.line} ${FF}`
```

#### 12. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L131)

```diff
-       return `${Gs.centre} ${ss}`
+       return `${AF.centre} ${FF}`
```

#### 13. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L134)

```diff
-   11423: (ss, ds, xs) => {
+   11370: (FF, cF, IF) => {
```

#### 14. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L136-L139` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L136-L138) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L136-L139)

```diff
-       B: () => ws,
-       F: () => Ys,
-       G: () => us,
-       I: () => es,
+       $: () => oF,
+       D: () => kF,
+       H: () => GF,
```

#### 15. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L145-L147` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L142-L148) · [Before (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L145-L147)

```diff
-       U: () => rs,
-       c: () => Bs,
-       e: () => qs,
+       W: () => pF,
+       Y: () => VF,
+       _: () => SF,
+       b: () => sF,
+       db: () => BF,
+       f: () => rF,
+       gb: () => JF,
```

#### 16. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L150-L151` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L151-L153) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L150-L151)

```diff
-       m: () => Vs,
-       o: () => bs,
+       kb: () => bF,
+       l: () => zF,
+       p: () => eF,
```

#### 17. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L153-L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L155) · [Before (L153-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L153-L155)

```diff
-       t: () => Rs,
-       w: () => Ss,
-       y: () => Ks,
+       v: () => fF,
```

#### 18. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L158)

```diff
-     var fs = xs(744);
+     var KF = IF(741);
```

#### 19. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L168)

```diff
-       return ds ? `${Gs}|meta|rot${ss}${Xs}` : 1 === ss ? Gs : `${Gs}|meta|rot${ss}`
+       return cF ? `${AF}|meta|rot${FF}${iF}` : 1 === FF ? AF : `${AF}|meta|rot${FF}`
```

#### 20. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L172)

```diff
-       return ss.endsWith(Xs) && ss.startsWith(`${Gs}|`)
+       return FF.endsWith(iF) && FF.startsWith(`${AF}|`)
```

#### 21. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L216)

```diff
-       return null !== xs ? `${ss}|meta|rot${ds}|${xs}` : 1 === ds ? ss : `${ss}|meta|rot${ds}`
+       return null !== IF ? `${FF}|meta|rot${cF}|${IF}` : 1 === cF ? FF : `${FF}|meta|rot${cF}`
```

#### 22. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L220-L221)

```diff
-       bs = 7 * fs.B,
-       Ws = 4 * fs.B
+       eF = 7 * KF.s,
+       DF = 4 * KF.s
```

#### 23. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L223)

```diff
-   11390: (ss, ds, xs) => {
+   11329: (FF, cF, IF) => {
```

#### 24. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L234` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L234) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L234)

```diff
-   11351: (ss, ds, xs) => {
+   11284: (FF, cF, IF) => {
```

#### 25. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L239` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L238) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L239)

```diff
-       j: () => Ps,
+       g: () => OF,
```

#### 26. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L244` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L242-L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L244)

```diff
-       u: () => Zs
+       u: () => mF,
+       x: () => dF,
+       y: () => TF
```

#### 27. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L246-L252` → after: `L246-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L246-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L246-L249) · [Before (L246-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L246-L252)

```diff
-     var fs = xs(11357);
-     if (51 == xs.j) var Bs = xs(139);
-     var Gs = xs(11364),
-       Ys = xs(11425),
-       Xs = xs(11430),
-       rs = xs(11432),
-       Es = xs(11441),
+     var KF = IF(11290);
+     if (51 == IF.j) var sF = IF(147);
+     var AF = IF(11292),
+       uF = IF(11373),
```

#### 28. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L254-L265` → after: `L251-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L251-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L251-L265) · [Before (L254-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L254-L265)

```diff
-       Ns = xs(5073),
-       Ks = xs(456),
-       ws = xs(5860),
-       Ls = xs(11392),
-       Vs = xs(735),
-       Fs = xs(3405),
-       is = xs(11372),
-       Os = xs(11405);
-     if (51 == xs.j) var ps = xs(11457);
-     var us = xs(11463),
-       gs = xs(11481),
-       es = xs(11472);
+       bF = IF(11383),
+       oF = IF(11387),
+       rF = IF(11315),
+       GF = IF(5003),
+       kF = IF(450),
+       QF = IF(5791),
+       YF = IF(11338),
+       zF = IF(736),
+       BF = IF(3332),
+       JF = IF(11308),
+       SF = IF(11359);
+     if (51 == IF.j) var VF = IF(11400);
+     var tF = IF(11408),
+       RF = IF(11419),
+       pF = IF(11413);
```

#### 29. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L285)

```diff
-       AK: [14, 8, 11],
+       mY: [14, 8, 11],
```

#### 30. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L288)

```diff
-         tool: [...Ks.Ke],
+         tool: [...kF.Oe],
```

#### 31. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L312)

```diff
-     const bs = (0, fs.e)([
+     const eF = (0, KF.f)([
```

#### 32. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L318)

```diff
-       Ws = [(0, is.nc)("Maple Stairs", {
+       DF = [(0, JF.qc)("Maple Stairs", {
```

#### 33. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L325)

```diff
-       }), (0, is.nc)("Pine Stairs", {
+       }), (0, JF.qc)("Pine Stairs", {
```

#### 34. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L332)

```diff
-       }), (0, is.nc)("Plum Stairs", {
+       }), (0, JF.qc)("Plum Stairs", {
```

#### 35. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L339)

```diff
-       }), (0, is.nc)("Cedar Stairs", {
+       }), (0, JF.qc)("Cedar Stairs", {
```

#### 36. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L346)

```diff
-       }), (0, is.nc)("Aspen Stairs", {
+       }), (0, JF.qc)("Aspen Stairs", {
```

#### 37. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L353)

```diff
-       }), (0, is.nc)("Jungle Stairs", {
+       }), (0, JF.qc)("Jungle Stairs", {
```

#### 38. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L360)

```diff
-       }), (0, is.nc)("Palm Stairs", {
+       }), (0, JF.qc)("Palm Stairs", {
```

#### 39. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L367)

```diff
-       }), (0, is.nc)("Pear Stairs", {
+       }), (0, JF.qc)("Pear Stairs", {
```

#### 40. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L374)

```diff
-       }), (0, is.nc)("Cherry Stairs", {
+       }), (0, JF.qc)("Cherry Stairs", {
```

#### 41. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L381)

```diff
-       }), (0, is.nc)("Spectral Stairs", {
+       }), (0, JF.qc)("Spectral Stairs", {
```

#### 42. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L388)

```diff
-       }), (0, is.nc)("Mango Stairs", {
+       }), (0, JF.qc)("Mango Stairs", {
```

#### 43. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L395)

```diff
-       }), (0, is.nc)("Messy Stone Stairs", {
+       }), (0, JF.qc)("Messy Stone Stairs", {
```

#### 44. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L402)

```diff
-       }), (0, is.nc)("Stone Stairs", {
+       }), (0, JF.qc)("Stone Stairs", {
```

#### 45. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L409)

```diff
-       }), (0, is.nc)("Smooth Stone Stairs", {
+       }), (0, JF.qc)("Smooth Stone Stairs", {
```

#### 46. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L416)

```diff
-       }), (0, is.nc)("Engraved Stone Stairs", {
+       }), (0, JF.qc)("Engraved Stone Stairs", {
```

#### 47. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L423)

```diff
-       }), (0, is.nc)("Stone Bricks Stairs", {
+       }), (0, JF.qc)("Stone Bricks Stairs", {
```

#### 48. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L430)

```diff
-       }), (0, is.nc)("Mossy Stone Stairs", {
+       }), (0, JF.qc)("Mossy Stone Stairs", {
```

#### 49. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L437` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L437) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L437)

```diff
-       }), (0, is.nc)("Mossy Stone Bricks Stairs", {
+       }), (0, JF.qc)("Mossy Stone Bricks Stairs", {
```

#### 50. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L444)

```diff
-       }), (0, is.nc)("Andesite Stairs", {
+       }), (0, JF.qc)("Andesite Stairs", {
```

#### 51. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L451)

```diff
-       }), (0, is.nc)("Smooth Andesite Stairs", {
+       }), (0, JF.qc)("Smooth Andesite Stairs", {
```

#### 52. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L458)

```diff
-       }), (0, is.nc)("Engraved Andesite Stairs", {
+       }), (0, JF.qc)("Engraved Andesite Stairs", {
```

#### 53. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L465)

```diff
-       }), (0, is.nc)("Andesite Bricks Stairs", {
+       }), (0, JF.qc)("Andesite Bricks Stairs", {
```

#### 54. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L472)

```diff
-       }), (0, is.nc)("Diorite Stairs", {
+       }), (0, JF.qc)("Diorite Stairs", {
```

#### 55. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L479)

```diff
-       }), (0, is.nc)("Smooth Diorite Stairs", {
+       }), (0, JF.qc)("Smooth Diorite Stairs", {
```

#### 56. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L486)

```diff
-       }), (0, is.nc)("Engraved Diorite Stairs", {
+       }), (0, JF.qc)("Engraved Diorite Stairs", {
```

#### 57. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L493` → after: `L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L493) · [Before (L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L493)

```diff
-       }), (0, is.nc)("Diorite Bricks Stairs", {
+       }), (0, JF.qc)("Diorite Bricks Stairs", {
```

#### 58. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L500)

```diff
-       }), (0, is.nc)("Granite Stairs", {
+       }), (0, JF.qc)("Granite Stairs", {
```

#### 59. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L507)

```diff
-       }), (0, is.nc)("Smooth Granite Stairs", {
+       }), (0, JF.qc)("Smooth Granite Stairs", {
```

#### 60. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L514` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L514) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L514)

```diff
-       }), (0, is.nc)("Engraved Granite Stairs", {
+       }), (0, JF.qc)("Engraved Granite Stairs", {
```

#### 61. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L521)

```diff
-       }), (0, is.nc)("Granite Bricks Stairs", {
+       }), (0, JF.qc)("Granite Bricks Stairs", {
```

#### 62. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L528` → after: `L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L528) · [Before (L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L528)

```diff
-       }), (0, is.nc)("Sandstone Stairs", {
+       }), (0, JF.qc)("Sandstone Stairs", {
```

#### 63. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L535)

```diff
-       }), (0, is.nc)("Smooth Sandstone Stairs", {
+       }), (0, JF.qc)("Smooth Sandstone Stairs", {
```

#### 64. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L542)

```diff
-       }), (0, is.nc)("Engraved Sandstone Stairs", {
+       }), (0, JF.qc)("Engraved Sandstone Stairs", {
```

#### 65. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L549)

```diff
-       }), (0, is.nc)("Marked Sandstone Stairs", {
+       }), (0, JF.qc)("Marked Sandstone Stairs", {
```

#### 66. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L556)

```diff
-       }), (0, is.nc)("Sandstone Bricks Stairs", {
+       }), (0, JF.qc)("Sandstone Bricks Stairs", {
```

#### 67. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L563` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L563) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L563)

```diff
-       }), (0, is.nc)("Red Sandstone Stairs", {
+       }), (0, JF.qc)("Red Sandstone Stairs", {
```

#### 68. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L570)

```diff
-       }), (0, is.nc)("Smooth Red Sandstone Stairs", {
+       }), (0, JF.qc)("Smooth Red Sandstone Stairs", {
```

#### 69. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L577` → after: `L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L577) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L577)

```diff
-       }), (0, is.nc)("Engraved Red Sandstone Stairs", {
+       }), (0, JF.qc)("Engraved Red Sandstone Stairs", {
```

#### 70. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L584` → after: `L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L584) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L584)

```diff
-       }), (0, is.nc)("Marked Red Sandstone Stairs", {
+       }), (0, JF.qc)("Marked Red Sandstone Stairs", {
```

#### 71. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L591)

```diff
-       }), (0, is.nc)("Red Sandstone Bricks Stairs", {
+       }), (0, JF.qc)("Red Sandstone Bricks Stairs", {
```

#### 72. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L598)

```diff
-       }), (0, is.nc)("Bricks Stairs", {
+       }), (0, JF.qc)("Bricks Stairs", {
```

#### 73. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L605)

```diff
-       }), (0, is.nc)("Ice Bricks Stairs", {
+       }), (0, JF.qc)("Ice Bricks Stairs", {
```

#### 74. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L616)

```diff
-           translationKey: `item:${(0,Ks.Re)(ss)}ConcreteStairs`
+           translationKey: `item:${(0,kF.Xe)(FF)}ConcreteStairs`
```

#### 75. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L619)

```diff
-         textureInfo: `${(0,Ks.Te)(ss)}_concrete`,
+         textureInfo: `${(0,kF.Ze)(FF)}_concrete`,
```

#### 76. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L623` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L623) · [Before (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L623)

```diff
-           colour: `$t(colour:${(0,Ks.Te)(ss)})`
+           colour: `$t(colour:${(0,kF.Ze)(FF)})`
```

#### 77. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L635)

```diff
-           textureInfo: `chalk_${(0,Ks.Te)(ss)}`,
+           textureInfo: `chalk_${(0,kF.Ze)(FF)}`,
```

#### 78. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L640` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L640) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L640)

```diff
-           colour: `$t(colour:${(0,Ks.Te)(ss)})`
+           colour: `$t(colour:${(0,kF.Ze)(FF)})`
```

#### 79. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L652` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L652) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L652)

```diff
-           textureInfo: `chalk_bricks_${(0,Ks.Te)(ss)}`,
+           textureInfo: `chalk_bricks_${(0,kF.Ze)(FF)}`,
```

#### 80. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L998` → after: `L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L998) · [Before (L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L998)

```diff
-             "Golem Pickaxe": ws.n
+             "Golem Pickaxe": QF.t
```

#### 81. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1018` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1018) · [Before (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1018)

```diff
-             "Golem Pickaxe": ws.n
+             "Golem Pickaxe": QF.t
```

#### 82. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1036` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1036) · [Before (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1036)

```diff
-             "Golem Pickaxe": ws.n
+             "Golem Pickaxe": QF.t
```

#### 83. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1040` → after: `L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1040) · [Before (L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1040)

```diff
-           AK: [4, 4, 0]
+           mY: [4, 4, 0]
```

#### 84. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1050` → after: `L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1050) · [Before (L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1050)

```diff
-           AK: [0, 0, 2]
+           mY: [0, 0, 2]
```

#### 85. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1060` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1060) · [Before (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1060)

```diff
-           AK: [1, 3, 1]
+           mY: [1, 3, 1]
```

#### 86. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1076` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1076) · [Before (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1076)

```diff
-             "Golem Pickaxe": ws.n
+             "Golem Pickaxe": QF.t
```

#### 87. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1082` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1082) · [Before (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1082)

```diff
-           AK: [2, 5, 5]
+           mY: [2, 5, 5]
```

#### 88. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1616` → after: `L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1616) · [Before (L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1616)

```diff
-           AK: [14, 10, 4]
+           mY: [14, 10, 4]
```

#### 89. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1862` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1862) · [Before (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1862)

```diff
-           AK: [14, 14, 14]
+           mY: [14, 14, 14]
```

#### 90. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L1873-L1874` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L1873-L1874) · [Before (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L1873-L1874)

```diff
-           textureInfo: (0, rs.m)(),
-           UN: !0,
+           textureInfo: (0, bF.s)(),
+           HQ: !0,
```

#### 91. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2014` → after: `L2014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2014) · [Before (L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2014)

```diff
-           AK: [5, 14, 14]
+           mY: [5, 14, 14]
```

#### 92. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2027` → after: `L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2027) · [Before (L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2027)

```diff
-           AK: [15, 15, 13]
+           mY: [15, 15, 13]
```

#### 93. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2241` → after: `L2241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2241) · [Before (L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2241)

```diff
-         ...(0, is.Ob)("Furnace", {
+         ...(0, JF.Lb)("Furnace", {
```

#### 94. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2251` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2251) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2251)

```diff
-           AK: [8, 5, 2],
+           mY: [8, 5, 2],
```

#### 95. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2254` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2254) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2254)

```diff
-         ...(0, is.Ob)("Workbench", {
+         ...(0, JF.Lb)("Workbench", {
```

#### 96. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2476` → after: `L2476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2476) · [Before (L2476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2476)

```diff
-         ...(0, is.Pb)("Chest", {
+         ...(0, JF.Ob)("Chest", {
```

#### 97. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2540` → after: `L2540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2540) · [Before (L2540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2540)

```diff
-         ...(0, is.Ob)("Maple Ladder", {
+         ...(0, JF.Lb)("Maple Ladder", {
```

#### 98. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2553` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2553) · [Before (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2553)

```diff
-         ...(0, is.Ob)("Vines", {
+         ...(0, JF.Lb)("Vines", {
```

#### 99. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L2574` → after: `L2574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR2574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L2574) · [Before (L2574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L2574)

```diff
-         ...(0, is.Ob)("Iron Ladder", {
+         ...(0, JF.Lb)("Iron Ladder", {
```

#### 100. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3191` → after: `L3191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3191) · [Before (L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3191)

```diff
-         ...(0, is.Eb)("Wheat", {
+         ...(0, JF.yb)("Wheat", {
```

#### 101. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3377` → after: `L3377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3377) · [Before (L3377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3377)

```diff
-         ...(0, is.Ob)("White Bed", {
+         ...(0, JF.Lb)("White Bed", {
```

#### 102. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3390` → after: `L3390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3390) · [Before (L3390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3390)

```diff
-         ...(0, is.Ob)("_White Bed Head", {
+         ...(0, JF.Lb)("_White Bed Head", {
```

#### 103. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3401` → after: `L3401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3401) · [Before (L3401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3401)

```diff
-         ...(0, is.Ob)("Orange Bed", {
+         ...(0, JF.Lb)("Orange Bed", {
```

#### 104. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3414` → after: `L3414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3414) · [Before (L3414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3414)

```diff
-         ...(0, is.Ob)("_Orange Bed Head", {
+         ...(0, JF.Lb)("_Orange Bed Head", {
```

#### 105. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3425` → after: `L3425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3425) · [Before (L3425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3425)

```diff
-         ...(0, is.Ob)("Magenta Bed", {
+         ...(0, JF.Lb)("Magenta Bed", {
```

#### 106. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3438` → after: `L3438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3438) · [Before (L3438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3438)

```diff
-         ...(0, is.Ob)("_Magenta Bed Head", {
+         ...(0, JF.Lb)("_Magenta Bed Head", {
```

#### 107. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3449` → after: `L3449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3449) · [Before (L3449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3449)

```diff
-         ...(0, is.Ob)("Light Blue Bed", {
+         ...(0, JF.Lb)("Light Blue Bed", {
```

#### 108. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3462` → after: `L3462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3462) · [Before (L3462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3462)

```diff
-         ...(0, is.Ob)("_Light Blue Bed Head", {
+         ...(0, JF.Lb)("_Light Blue Bed Head", {
```

#### 109. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3473` → after: `L3473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3473) · [Before (L3473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3473)

```diff
-         ...(0, is.Ob)("Yellow Bed", {
+         ...(0, JF.Lb)("Yellow Bed", {
```

#### 110. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3486` → after: `L3486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3486) · [Before (L3486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3486)

```diff
-         ...(0, is.Ob)("_Yellow Bed Head", {
+         ...(0, JF.Lb)("_Yellow Bed Head", {
```

#### 111. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3497` → after: `L3497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3497) · [Before (L3497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3497)

```diff
-         ...(0, is.Ob)("Lime Bed", {
+         ...(0, JF.Lb)("Lime Bed", {
```

#### 112. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3510` → after: `L3510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3510) · [Before (L3510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3510)

```diff
-         ...(0, is.Ob)("_Lime Bed Head", {
+         ...(0, JF.Lb)("_Lime Bed Head", {
```

#### 113. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3521` → after: `L3521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3521) · [Before (L3521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3521)

```diff
-         ...(0, is.Ob)("Pink Bed", {
+         ...(0, JF.Lb)("Pink Bed", {
```

#### 114. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3534` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3534) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3534)

```diff
-         ...(0, is.Ob)("_Pink Bed Head", {
+         ...(0, JF.Lb)("_Pink Bed Head", {
```

#### 115. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3545` → after: `L3545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3545) · [Before (L3545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3545)

```diff
-         ...(0, is.Ob)("Gray Bed", {
+         ...(0, JF.Lb)("Gray Bed", {
```

#### 116. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3558` → after: `L3558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3558) · [Before (L3558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3558)

```diff
-         ...(0, is.Ob)("_Gray Bed Head", {
+         ...(0, JF.Lb)("_Gray Bed Head", {
```

#### 117. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3569` → after: `L3569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3569) · [Before (L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3569)

```diff
-         ...(0, is.Ob)("Light Gray Bed", {
+         ...(0, JF.Lb)("Light Gray Bed", {
```

#### 118. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3582` → after: `L3582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3582) · [Before (L3582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3582)

```diff
-         ...(0, is.Ob)("_Light Gray Bed Head", {
+         ...(0, JF.Lb)("_Light Gray Bed Head", {
```

#### 119. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3593` → after: `L3593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3593) · [Before (L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3593)

```diff
-         ...(0, is.Ob)("Cyan Bed", {
+         ...(0, JF.Lb)("Cyan Bed", {
```

#### 120. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3606` → after: `L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3606) · [Before (L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3606)

```diff
-         ...(0, is.Ob)("_Cyan Bed Head", {
+         ...(0, JF.Lb)("_Cyan Bed Head", {
```

#### 121. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3617` → after: `L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3617) · [Before (L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3617)

```diff
-         ...(0, is.Ob)("Purple Bed", {
+         ...(0, JF.Lb)("Purple Bed", {
```

#### 122. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3630` → after: `L3630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3630) · [Before (L3630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3630)

```diff
-         ...(0, is.Ob)("_Purple Bed Head", {
+         ...(0, JF.Lb)("_Purple Bed Head", {
```

#### 123. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3641` → after: `L3641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3641) · [Before (L3641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3641)

```diff
-         ...(0, is.Ob)("Blue Bed", {
+         ...(0, JF.Lb)("Blue Bed", {
```

#### 124. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3654` → after: `L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3654) · [Before (L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3654)

```diff
-         ...(0, is.Ob)("_Blue Bed Head", {
+         ...(0, JF.Lb)("_Blue Bed Head", {
```

#### 125. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3665` → after: `L3665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3665) · [Before (L3665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3665)

```diff
-         ...(0, is.Ob)("Brown Bed", {
+         ...(0, JF.Lb)("Brown Bed", {
```

#### 126. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3678` → after: `L3678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3678) · [Before (L3678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3678)

```diff
-         ...(0, is.Ob)("_Brown Bed Head", {
+         ...(0, JF.Lb)("_Brown Bed Head", {
```

#### 127. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3689` → after: `L3689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3689) · [Before (L3689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3689)

```diff
-         ...(0, is.Ob)("Green Bed", {
+         ...(0, JF.Lb)("Green Bed", {
```

#### 128. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3702` → after: `L3702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3702) · [Before (L3702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3702)

```diff
-         ...(0, is.Ob)("_Green Bed Head", {
+         ...(0, JF.Lb)("_Green Bed Head", {
```

#### 129. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3713` → after: `L3713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3713) · [Before (L3713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3713)

```diff
-         ...(0, is.Ob)("Red Bed", {
+         ...(0, JF.Lb)("Red Bed", {
```

#### 130. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3726` → after: `L3726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3726) · [Before (L3726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3726)

```diff
-         ...(0, is.Ob)("_Red Bed Head", {
+         ...(0, JF.Lb)("_Red Bed Head", {
```

#### 131. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3737` → after: `L3737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3737) · [Before (L3737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3737)

```diff
-         ...(0, is.Ob)("Black Bed", {
+         ...(0, JF.Lb)("Black Bed", {
```

#### 132. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3750` → after: `L3750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3750) · [Before (L3750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3750)

```diff
-         ...(0, is.Ob)("_Black Bed Head", {
+         ...(0, JF.Lb)("_Black Bed Head", {
```

#### 133. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3784` → after: `L3784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3784) · [Before (L3784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3784)

```diff
-             "Golem Pickaxe": ws.n
+             "Golem Pickaxe": QF.t
```

#### 134. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3790` → after: `L3790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3790) · [Before (L3790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3790)

```diff
-           AK: [6, 6, 6]
+           mY: [6, 6, 6]
```

#### 135. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3792` → after: `L3792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3792) · [Before (L3792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3792)

```diff
-         ...(0, is.Pb)("Moonstone Chest", {
+         ...(0, JF.Ob)("Moonstone Chest", {
```

#### 136. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L3824` → after: `L3824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR3824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L3824) · [Before (L3824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L3824)

```diff
-           AK: [9, 3, 1]
+           mY: [9, 3, 1]
```

#### 137. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5715` → after: `L5715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L5715) · [Before (L5715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L5715)

```diff
-         ...(0, is.Ob)("Board", {
+         ...(0, JF.Lb)("Board", {
```

#### 138. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5823` → after: `L5823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L5823) · [Before (L5823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L5823)

```diff
-         ...(0, is.Ob)("Attached Watermelon Stem", {
+         ...(0, JF.Lb)("Attached Watermelon Stem", {
```

#### 139. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5867` → after: `L5867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L5867) · [Before (L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L5867)

```diff
-         ...(0, is.Ob)("Attached Pumpkin Stem", {
+         ...(0, JF.Lb)("Attached Pumpkin Stem", {
```

#### 140. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L5898` → after: `L5898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR5898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/1a7111e797c1eddcc65f9780cca23f44f5bd71f2...build/bloxd.io/tjvbl.ddc90569#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/tjvbl.ddc90569/bundles/bloxd.io/chunks/js/92.js#L5898) · [Before (L5898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/1a7111e797c1eddcc65f9780cca23f44f5bd71f2/bundles/bloxd.io/chunks/js/92.js#L5898)

```diff
-         ...(0, is.Pb)("Carved Pumpkin", {
+         ...(0, JF.Ob)("Carved Pumpkin", {
```
